using PhoneBox.Agent;
using Xunit;

public sealed class ClaudeLogsTests
{
    private static string Reply(string id, DateTimeOffset at, string cwd, long create, long read, long output = 100, string model = "claude-opus-5-5") =>
        $$"""{"type":"assistant","timestamp":"{{at:O}}","cwd":"{{cwd}}","message":{"id":"{{id}}","model":"{{model}}","usage":{"input_tokens":5,"cache_creation_input_tokens":{{create}},"cache_read_input_tokens":{{read}},"output_tokens":{{output}}""" + "}}}\n"; // a raw string can't end an interpolation with closing braces

    [Fact]
    public void FindsResentContextSubagentsAndModelsAndReadsOnIncrementally()
    {
        var dir = Directory.CreateTempSubdirectory("phonebox-claude-logs-").FullName;
        try
        {
            var t = DateTimeOffset.UtcNow.AddHours(-2);
            var proj = Path.Combine(dir, "-home-me-app");
            Directory.CreateDirectory(Path.Combine(proj, "s1", "subagents"));
            var main = Path.Combine(proj, "s1.jsonl");
            File.WriteAllText(main,
                Reply("a", t, "/home/me/app", 40_000, 0, output: 10)        // first reply: writing the cache is expected
                + Reply("a", t, "/home/me/app", 40_000, 0, output: 300)     // same reply logged again: counted once, last copy
                + """{"type":"user","message":{"content":"hello"}}""" + "\n"
                + Reply("b", t.AddMinutes(1), "/home/me/app", 2_000, 40_000) // normal: reads the cache
                + Reply("c", t.AddMinutes(90), "/home/me/app", 45_000, 0)    // the cache expired: all sent again
                + Reply("d", t.AddMinutes(91), "/home/me/app", 50_000, 0, model: "<synthetic>")
                + """{"type":"assistant","timestamp":""");                    // being written
            File.WriteAllText(Path.Combine(proj, "s1", "subagents", "agent-x.jsonl"),
                Reply("e", t.AddMinutes(5), "/home/me/app", 20_000, 0, model: "claude-haiku-5-5"));

            var logs = new ClaudeLogs(dir);
            var now = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
            var s = logs.Stats(now - 86_400_000, now)!;
            Assert.Equal(45_000, s.MissTokens);
            Assert.Equal(1, s.Misses);
            Assert.Equal("app", Assert.Single(s.WasteByProject).Project);
            Assert.Equal(20_105, s.SubagentTokens);
            Assert.Equal(new[] { "claude-opus-5-5", "claude-haiku-5-5" }, s.Models.Select(m => m.Model));
            Assert.Equal(40_005 + 300 + 42_005 + 100 + 45_005 + 100 + 20_105, s.TotalTokens);

            // the line being written is completed: it is read on the next pass (after the one-minute cache)
            File.AppendAllText(main, "\"x\"}\n" + Reply("f", t.AddMinutes(95), "/home/me/app", 30_000, 1_000));
            var later = logs.Stats(now - 86_400_000, now + 61_000)!;
            Assert.Equal(75_000, later.MissTokens);
            Assert.Equal(2, later.Misses);
        }
        finally { Directory.Delete(dir, true); }
    }

    [Fact]
    public void NoLogsGiveNoStats() =>
        Assert.Null(new ClaudeLogs(Path.Combine(Path.GetTempPath(), "phonebox-no-such-folder-" + Guid.NewGuid())).Stats(0, 1));
}
