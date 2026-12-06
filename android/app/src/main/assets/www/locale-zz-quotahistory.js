'use strict';
// PhoneBox interface translations for the Claude quota history in the AI Quotas widget. See docs/DEVELOPMENT.md for the locale checks.
// Loads after locale-zz-night.js and uses its deep merge (check-release.py parses the literal below).
window.PhoneBoxLocaleData = Object.assign(pbNightMerge(window.PhoneBoxLocaleData || {}, {
  "tr": {
    "panel": {
      "History": "Geçmiş",
      "Burned": "Tüketildi",
      "Saved": "Tasarruf",
      "Underused": "Az kullanıldı",
      "Claude Code logs": "Claude Code kayıtları",
      "Cache hit {pct}%": "Önbellek isabeti %{pct}",
      "Context re-sent {count}× · {n}": "Bağlam yeniden gönderildi {count}× · {n}",
      "Wasted in": "Boşa gittiği yer",
      "Subagents {pct}%": "Alt ajanlar %{pct}"
    }
  },
  "de": {
    "panel": {
      "History": "Verlauf",
      "Burned": "Verbrannt",
      "Saved": "Gespart",
      "Underused": "Kaum genutzt",
      "Claude Code logs": "Claude-Code-Protokolle",
      "Cache hit {pct}%": "Cache-Treffer {pct} %",
      "Context re-sent {count}× · {n}": "Kontext neu gesendet {count}× · {n}",
      "Wasted in": "Verschwendet in",
      "Subagents {pct}%": "Subagenten {pct} %"
    }
  },
  "fr": {
    "panel": {
      "History": "Historique",
      "Burned": "Brûlé",
      "Saved": "Économisé",
      "Underused": "Sous-utilisé",
      "Claude Code logs": "Journaux Claude Code",
      "Cache hit {pct}%": "Cache réutilisé {pct} %",
      "Context re-sent {count}× · {n}": "Contexte renvoyé {count}× · {n}",
      "Wasted in": "Gaspillé dans",
      "Subagents {pct}%": "Sous-agents {pct} %"
    }
  },
  "es": {
    "panel": {
      "History": "Historial",
      "Burned": "Quemado",
      "Saved": "Ahorrado",
      "Underused": "Infrautilizado",
      "Claude Code logs": "Registros de Claude Code",
      "Cache hit {pct}%": "Acierto de caché {pct} %",
      "Context re-sent {count}× · {n}": "Contexto reenviado {count}× · {n}",
      "Wasted in": "Desperdiciado en",
      "Subagents {pct}%": "Subagentes {pct} %"
    }
  },
  "it": {
    "panel": {
      "History": "Cronologia",
      "Burned": "Bruciato",
      "Saved": "Risparmiato",
      "Underused": "Sottoutilizzato",
      "Claude Code logs": "Log di Claude Code",
      "Cache hit {pct}%": "Cache riutilizzata {pct}%",
      "Context re-sent {count}× · {n}": "Contesto reinviato {count}× · {n}",
      "Wasted in": "Sprecato in",
      "Subagents {pct}%": "Subagenti {pct}%"
    }
  },
  "pt": {
    "panel": {
      "History": "Histórico",
      "Burned": "Queimado",
      "Saved": "Poupado",
      "Underused": "Subutilizado",
      "Claude Code logs": "Registos do Claude Code",
      "Cache hit {pct}%": "Acerto de cache {pct}%",
      "Context re-sent {count}× · {n}": "Contexto reenviado {count}× · {n}",
      "Wasted in": "Desperdiçado em",
      "Subagents {pct}%": "Subagentes {pct}%"
    }
  },
  "pt-BR": {
    "panel": {
      "History": "Histórico",
      "Burned": "Queimado",
      "Saved": "Economizado",
      "Underused": "Subutilizado",
      "Claude Code logs": "Logs do Claude Code",
      "Cache hit {pct}%": "Acerto de cache {pct}%",
      "Context re-sent {count}× · {n}": "Contexto reenviado {count}× · {n}",
      "Wasted in": "Desperdiçado em",
      "Subagents {pct}%": "Subagentes {pct}%"
    }
  },
  "ro": {
    "panel": {
      "History": "Istoric",
      "Burned": "Consumat",
      "Saved": "Economisit",
      "Underused": "Subutilizat",
      "Claude Code logs": "Jurnale Claude Code",
      "Cache hit {pct}%": "Cache reutilizat {pct}%",
      "Context re-sent {count}× · {n}": "Context retrimis {count}× · {n}",
      "Wasted in": "Irosit în",
      "Subagents {pct}%": "Subagenți {pct}%"
    }
  },
  "nl": {
    "panel": {
      "History": "Geschiedenis",
      "Burned": "Opgebrand",
      "Saved": "Bespaard",
      "Underused": "Onderbenut",
      "Claude Code logs": "Claude Code-logboeken",
      "Cache hit {pct}%": "Cachetreffers {pct}%",
      "Context re-sent {count}× · {n}": "Context opnieuw verstuurd {count}× · {n}",
      "Wasted in": "Verspild in",
      "Subagents {pct}%": "Subagents {pct}%"
    }
  },
  "pl": {
    "panel": {
      "History": "Historia",
      "Burned": "Spalone",
      "Saved": "Zaoszczędzone",
      "Underused": "Niewykorzystane",
      "Claude Code logs": "Logi Claude Code",
      "Cache hit {pct}%": "Trafienia w cache {pct}%",
      "Context re-sent {count}× · {n}": "Kontekst wysłany ponownie {count}× · {n}",
      "Wasted in": "Zmarnowane w",
      "Subagents {pct}%": "Podagenci {pct}%"
    }
  },
  "ru": {
    "panel": {
      "History": "История",
      "Burned": "Сожжено",
      "Saved": "Сэкономлено",
      "Underused": "Недоиспользовано",
      "Claude Code logs": "Журналы Claude Code",
      "Cache hit {pct}%": "Попадания в кэш {pct}%",
      "Context re-sent {count}× · {n}": "Контекст отправлен заново {count}× · {n}",
      "Wasted in": "Потрачено впустую в",
      "Subagents {pct}%": "Субагенты {pct}%"
    }
  },
  "el": {
    "panel": {
      "History": "Ιστορικό",
      "Burned": "Καταναλώθηκε",
      "Saved": "Εξοικονομήθηκε",
      "Underused": "Υποχρησιμοποιήθηκε",
      "Claude Code logs": "Αρχεία Claude Code",
      "Cache hit {pct}%": "Επιτυχία cache {pct}%",
      "Context re-sent {count}× · {n}": "Το πλαίσιο στάλθηκε ξανά {count}× · {n}",
      "Wasted in": "Σπατάλη σε",
      "Subagents {pct}%": "Υποπράκτορες {pct}%"
    }
  },
  "vi": {
    "panel": {
      "History": "Lịch sử",
      "Burned": "Đốt hết",
      "Saved": "Tiết kiệm",
      "Underused": "Dùng chưa hết",
      "Claude Code logs": "Nhật ký Claude Code",
      "Cache hit {pct}%": "Dùng lại bộ nhớ đệm {pct}%",
      "Context re-sent {count}× · {n}": "Gửi lại ngữ cảnh {count}× · {n}",
      "Wasted in": "Lãng phí ở",
      "Subagents {pct}%": "Tác tử phụ {pct}%"
    }
  },
  "zh": {
    "panel": {
      "History": "历史",
      "Burned": "已耗尽",
      "Saved": "已节省",
      "Underused": "未充分使用",
      "Claude Code logs": "Claude Code 日志",
      "Cache hit {pct}%": "缓存命中 {pct}%",
      "Context re-sent {count}× · {n}": "上下文重发 {count}× · {n}",
      "Wasted in": "浪费于",
      "Subagents {pct}%": "子代理 {pct}%"
    }
  },
  "ja": {
    "panel": {
      "History": "履歴",
      "Burned": "使い切り",
      "Saved": "節約",
      "Underused": "使い残し",
      "Claude Code logs": "Claude Code のログ",
      "Cache hit {pct}%": "キャッシュヒット {pct}%",
      "Context re-sent {count}× · {n}": "コンテキスト再送 {count}× · {n}",
      "Wasted in": "無駄が出た場所",
      "Subagents {pct}%": "サブエージェント {pct}%"
    }
  },
  "ko": {
    "panel": {
      "History": "기록",
      "Burned": "소진",
      "Saved": "절약",
      "Underused": "덜 사용",
      "Claude Code logs": "Claude Code 로그",
      "Cache hit {pct}%": "캐시 적중 {pct}%",
      "Context re-sent {count}× · {n}": "컨텍스트 재전송 {count}× · {n}",
      "Wasted in": "낭비된 곳",
      "Subagents {pct}%": "하위 에이전트 {pct}%"
    }
  },
  "id": {
    "panel": {
      "History": "Riwayat",
      "Burned": "Terbakar",
      "Saved": "Hemat",
      "Underused": "Kurang dipakai",
      "Claude Code logs": "Log Claude Code",
      "Cache hit {pct}%": "Cache terpakai {pct}%",
      "Context re-sent {count}× · {n}": "Konteks dikirim ulang {count}× · {n}",
      "Wasted in": "Terbuang di",
      "Subagents {pct}%": "Subagen {pct}%"
    }
  },
  "th": {
    "panel": {
      "History": "ประวัติ",
      "Burned": "ใช้หมด",
      "Saved": "ประหยัด",
      "Underused": "ใช้น้อย",
      "Claude Code logs": "บันทึก Claude Code",
      "Cache hit {pct}%": "ใช้แคชซ้ำ {pct}%",
      "Context re-sent {count}× · {n}": "ส่งบริบทซ้ำ {count}× · {n}",
      "Wasted in": "สูญเปล่าที่",
      "Subagents {pct}%": "เอเจนต์ย่อย {pct}%"
    }
  },
  "uk": {
    "panel": {
      "History": "Історія",
      "Burned": "Спалено",
      "Saved": "Заощаджено",
      "Underused": "Недовикористано",
      "Claude Code logs": "Журнали Claude Code",
      "Cache hit {pct}%": "Влучання в кеш {pct}%",
      "Context re-sent {count}× · {n}": "Контекст надіслано знову {count}× · {n}",
      "Wasted in": "Змарновано в",
      "Subagents {pct}%": "Субагенти {pct}%"
    }
  },
  "hi": {
    "panel": {
      "History": "इतिहास",
      "Burned": "ख़र्च हो गया",
      "Saved": "बचत",
      "Underused": "कम उपयोग",
      "Claude Code logs": "Claude Code लॉग",
      "Cache hit {pct}%": "कैश हिट {pct}%",
      "Context re-sent {count}× · {n}": "संदर्भ दोबारा भेजा {count}× · {n}",
      "Wasted in": "यहाँ बर्बाद",
      "Subagents {pct}%": "सब-एजेंट {pct}%"
    }
  },
  "cs": {
    "panel": {
      "History": "Historie",
      "Burned": "Spáleno",
      "Saved": "Ušetřeno",
      "Underused": "Nevyužito",
      "Claude Code logs": "Protokoly Claude Code",
      "Cache hit {pct}%": "Zásahy cache {pct} %",
      "Context re-sent {count}× · {n}": "Kontext odeslán znovu {count}× · {n}",
      "Wasted in": "Promrháno v",
      "Subagents {pct}%": "Podagenti {pct} %"
    }
  },
  "ar": {
    "panel": {
      "History": "السجل",
      "Burned": "مستنفد",
      "Saved": "موفَّر",
      "Underused": "استخدام ناقص",
      "Claude Code logs": "سجلات Claude Code",
      "Cache hit {pct}%": "إصابة ذاكرة التخزين المؤقت {pct}%",
      "Context re-sent {count}× · {n}": "أُعيد إرسال السياق {count}× · {n}",
      "Wasted in": "هُدر في",
      "Subagents {pct}%": "وكلاء فرعيون {pct}%"
    }
  },
  "zh-Hant": {
    "panel": {
      "History": "歷史",
      "Burned": "已耗盡",
      "Saved": "已節省",
      "Underused": "未充分使用",
      "Claude Code logs": "Claude Code 記錄",
      "Cache hit {pct}%": "快取命中 {pct}%",
      "Context re-sent {count}× · {n}": "上下文重送 {count}× · {n}",
      "Wasted in": "浪費於",
      "Subagents {pct}%": "子代理 {pct}%"
    }
  }
}));
