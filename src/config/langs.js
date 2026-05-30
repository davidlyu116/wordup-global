export const LANG_CONFIG = {
  ja: {
    label: '日文',
    flag: '🇯🇵',
    name: 'JLPT',
    ttsLang: 'ja-JP',
    source: 'JLPT 官方字彙表',
    levels: {
      n5: { label: 'JLPT N5', sub: '入門級 — 約 718 字', emoji: '🟢' },
      n4: { label: 'JLPT N4', sub: '初級 — 約 667 字',  emoji: '🔵' },
      n3: { label: 'JLPT N3', sub: '中級 — 約 2,140 字', emoji: '🟣' },
    },
  },
  ko: {
    label: '韓文',
    flag: '🇰🇷',
    name: 'TOPIK',
    ttsLang: 'ko-KR',
    source: 'TOPIK 官方字彙表',
    levels: {
      t1: { label: 'TOPIK T1', sub: '入門級 — 約 1,000 字', emoji: '🟢' },
      t2: { label: 'TOPIK T2', sub: '初級 — 約 1,000 字',  emoji: '🔵' },
      t3: { label: 'TOPIK T3', sub: '中級 — 約 2,000 字',  emoji: '🟠' },
      t4: { label: 'TOPIK T4', sub: '中高級 — 約 1,721 字', emoji: '🔴' },
    },
  },
  en: {
    label: '英文',
    flag: '🇺🇸',
    name: 'TOEIC',
    ttsLang: 'en-US',
    source: 'TOEIC 官方字彙表',
    levels: {},
    comingSoon: true,
  },
}
