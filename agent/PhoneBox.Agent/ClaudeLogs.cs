using System.Globalization;
using System.Text.Json;

namespace PhoneBox.Agent;

public sealed record ClaudeLogModel(string Model, long Tokens);
public sealed record ClaudeLogProject(string Project, long Tokens);

/// <param name="HitPercent">Share of the prompt tokens read from the cache (cheap) instead of sent again.</param>
/// <param name="MissTokens">Context written to the cache again in the middle of a chat: the cache had expired or the prompt's start changed.</param>
/// <param name="WasteByProject">The projects (folder names) where those re-sent tokens went, most first.</param>
public sealed record ClaudeLogStats(long From, long To, long TotalTokens, double HitPercent, long MissTokens, int Misses,
    long SubagentTokens, IReadOnlyList<ClaudeLogModel> Models, IReadOnlyList<ClaudeLogProject> WasteByProject);

/// <summary>
/// Token use from Claude Code's own logs, &lt;projects&gt;/**/*.jsonl: of each reply only its usage numbers, model, time
/// and project folder name; never any text. Each file is read on from where the last pass stopped, and only files and
/// replies of the last <see cref="MaxAgeMs"/> are kept.
/// </summary>
public sealed class ClaudeLogs(string projectsDir)
{
    internal readonly record struct Usage(long At, string Context, string Model, string Project, bool Subagent,
        long Input, long CacheCreate, long CacheRead, long Output);

    private sealed class FileState
    {
        public long Offset;
        public bool Skipping; // inside a line longer than MaxLineBytes (a big tool result): no usage there
        public readonly Dictionary<string, Usage> Rows = []; // by message id: a reply is logged once per content block
    }

    internal const long MaxAgeMs = 8L * 86_400_000;
    internal const long MissMinTokens = 10_000;
    private const int MaxLineBytes = 32 << 20;
    private readonly Dictionary<string, FileState> _files = [];
    private readonly object _gate = new();
    private (long At, long From, ClaudeLogStats? Stats) _last;

    /// <summary>The summary of replies from <paramref name="from"/> to <paramref name="now"/>; recomputed at most once a minute.</summary>
    public ClaudeLogStats? Stats(long from, long now)
    {
        lock (_gate)
        {
            if (_last.At > 0 && _last.From == from && now - _last.At < 60_000) return _last.Stats;
            Scan(now);
            var stats = Summarize(_files.Values.SelectMany(f => f.Rows.Values).Where(r => r.At >= from && r.At < now), from, now);
            _last = (now, from, stats);
            return stats;
        }
    }

    private void Scan(long now)
    {
        var seen = new HashSet<string>();
        try
        {
            if (Directory.Exists(projectsDir))
            {
                var options = new EnumerationOptions { RecurseSubdirectories = true, IgnoreInaccessible = true,
                    AttributesToSkip = FileAttributes.ReparsePoint }; // a linked folder could lead anywhere
                foreach (var path in Directory.EnumerateFiles(projectsDir, "*.jsonl", options))
                {
                    try
                    {
                        var info = new FileInfo(path);
                        if (now - new DateTimeOffset(info.LastWriteTimeUtc).ToUnixTimeMilliseconds() > MaxAgeMs) continue;
                        seen.Add(path);
                        if (!_files.TryGetValue(path, out var st) || info.Length < st.Offset) _files[path] = st = new FileState();
                        if (info.Length > st.Offset)
                            Read(path, st, path.Contains($"{Path.DirectorySeparatorChar}subagents{Path.DirectorySeparatorChar}"));
                        foreach (var old in st.Rows.Where(kv => now - kv.Value.At > MaxAgeMs).Select(kv => kv.Key).ToList()) st.Rows.Remove(old);
                    }
                    catch (Exception ex) when (ex is IOException or UnauthorizedAccessException) { }
                }
            }
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException) { }
        foreach (var gone in _files.Keys.Where(k => !seen.Contains(k)).ToList()) _files.Remove(gone);
    }

    /// <summary>Reads the complete lines after the file's offset; a line still being written is read on the next pass.</summary>
    private static void Read(string path, FileState st, bool subagent)
    {
        using var fs = new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete);
        fs.Seek(st.Offset, SeekOrigin.Begin);
        var buf = new byte[1 << 20];
        var len = 0;
        while (true)
        {
            if (len == buf.Length)
            {
                if (buf.Length < MaxLineBytes) Array.Resize(ref buf, buf.Length * 2);
                else { st.Offset += len; len = 0; st.Skipping = true; }
            }
            var n = fs.Read(buf, len, buf.Length - len);
            if (n == 0) return;
            len += n;
            var start = 0;
            for (int nl; (nl = Array.IndexOf(buf, (byte)'\n', start, len - start)) >= 0; start = nl + 1)
            {
                if (st.Skipping) st.Skipping = false;
                else Parse(buf.AsSpan(start, nl - start), st, path, subagent);
            }
            st.Offset += start;
            len -= start;
            Buffer.BlockCopy(buf, start, buf, 0, len);
        }
    }

    private static void Parse(ReadOnlySpan<byte> line, FileState st, string path, bool subagent)
    {
        if (line.IndexOf("\"usage\""u8) < 0) return;
        try
        {
            using var doc = JsonDocument.Parse(line.ToArray());
            var root = doc.RootElement;
            if (Str(root, "type") != "assistant" || !root.TryGetProperty("message", out var m) || m.ValueKind != JsonValueKind.Object
                || !m.TryGetProperty("usage", out var u) || u.ValueKind != JsonValueKind.Object) return;
            var model = Str(m, "model") ?? "?";
            if (model == "<synthetic>") return; // written by Claude Code itself, not a request
            if (!DateTimeOffset.TryParse(Str(root, "timestamp"), CultureInfo.InvariantCulture, DateTimeStyles.AssumeUniversal, out var at)) return;
            var cwd = Str(root, "cwd")?.TrimEnd('/', '\\');
            var project = string.IsNullOrEmpty(cwd) ? "?" : cwd[(cwd.LastIndexOfAny(['/', '\\']) + 1)..];
            var id = Str(m, "id") ?? Str(root, "requestId") ?? "#" + st.Rows.Count;
            // the last copy of a reply carries its final output count
            st.Rows[id] = new Usage(at.ToUnixTimeMilliseconds(), path, model, project,
                subagent || root.TryGetProperty("isSidechain", out var sc) && sc.ValueKind == JsonValueKind.True,
                N(u, "input_tokens"), N(u, "cache_creation_input_tokens"), N(u, "cache_read_input_tokens"), N(u, "output_tokens"));
        }
        catch (JsonException) { }
    }

    internal static ClaudeLogStats? Summarize(IEnumerable<Usage> rows, long from, long to)
    {
        long input = 0, create = 0, read = 0, output = 0, miss = 0, sub = 0;
        var misses = 0;
        var models = new Dictionary<string, long>();
        var waste = new Dictionary<string, long>();
        var started = new HashSet<string>();
        var any = false;
        foreach (var r in rows.OrderBy(r => r.At))
        {
            any = true;
            var tokens = r.Input + r.CacheCreate + r.CacheRead + r.Output;
            input += r.Input; create += r.CacheCreate; read += r.CacheRead; output += r.Output;
            if (r.Subagent) sub += tokens;
            models[r.Model] = models.GetValueOrDefault(r.Model) + tokens;
            // The first reply of a chat writes its context to the cache; later ones should mostly read it. A later reply
            // that writes more than it reads sent the whole context again: a pause past the cache's lifetime, or a change
            // at the start of the prompt (model, tools, CLAUDE.md, a compaction).
            if (!started.Add(r.Context) && r.CacheCreate > r.CacheRead && r.CacheCreate >= MissMinTokens)
            {
                miss += r.CacheCreate;
                misses++;
                waste[r.Project] = waste.GetValueOrDefault(r.Project) + r.CacheCreate;
            }
        }
        if (!any) return null;
        var prompt = input + create + read;
        return new ClaudeLogStats(from, to, prompt + output, prompt > 0 ? Math.Round(100.0 * read / prompt, 1) : 0, miss, misses, sub,
            models.OrderByDescending(kv => kv.Value).Select(kv => new ClaudeLogModel(kv.Key, kv.Value)).ToList(),
            waste.OrderByDescending(kv => kv.Value).Take(3).Select(kv => new ClaudeLogProject(kv.Key, kv.Value)).ToList());
    }

    private static string? Str(JsonElement e, string p) =>
        e.TryGetProperty(p, out var v) && v.ValueKind == JsonValueKind.String ? v.GetString() : null;

    private static long N(JsonElement e, string p) =>
        e.TryGetProperty(p, out var v) && v.ValueKind == JsonValueKind.Number && v.TryGetInt64(out var n) && n > 0 ? n : 0;
}
