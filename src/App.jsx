import { useState } from 'react'
import japanese from './data/japanese'
import korean   from './data/korean'
import { LANG_CONFIG } from './config/langs'
import TabBar      from './components/TabBar'
import HomeTab     from './components/HomeTab'
import FlashTab    from './components/FlashTab'
import QuizTab     from './components/QuizTab'
import ProgressTab from './components/ProgressTab'
import SettingsTab from './components/SettingsTab'
import { useLang }      from './hooks/useLang'
import { useLevel }     from './hooks/useLevel'
import { useProgress }  from './hooks/useProgress'
import { useTheme }     from './hooks/useTheme'
import { useBookmarks } from './hooks/useBookmarks'

const ALL_WORDS = {
  ja: { n5: japanese.filter(w => w.level === 'N5'), n4: japanese.filter(w => w.level === 'N4'), n3: japanese.filter(w => w.level === 'N3') },
  ko: { t1: korean.filter(w => w.level === 'T1'), t2: korean.filter(w => w.level === 'T2'), t3: korean.filter(w => w.level === 'T3'), t4: korean.filter(w => w.level === 'T4') },
}

// ── Language Selector ─────────────────────────────────────────
function LangSelector({ onSelect }) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center px-6 gap-8">
      <div className="text-center">
        <h1 className="text-4xl font-black text-slate-800 dark:text-white tracking-tight">WordUp Global</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">選擇你要學習的語言</p>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-sm">
        {Object.entries(LANG_CONFIG).map(([id, cfg]) => (
          <button key={id} onClick={() => !cfg.comingSoon && onSelect(id)}
            className={[
              'w-full bg-white dark:bg-slate-800 rounded-3xl shadow border p-6 flex items-center gap-5 text-left transition-transform',
              cfg.comingSoon
                ? 'border-slate-200 dark:border-slate-700 opacity-60 cursor-default'
                : 'border-slate-100 dark:border-slate-700 active:scale-[0.98]',
            ].join(' ')}>
            <span className="text-5xl">{cfg.flag}</span>
            <div className="flex-1">
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{cfg.label}</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm">{cfg.name}</p>
            </div>
            {cfg.comingSoon && (
              <span className="text-xs font-semibold bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 px-2 py-1 rounded-full">
                即將推出
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Level Selector ────────────────────────────────────────────
function LevelSelector({ lang, onSelect }) {
  const cfg = LANG_CONFIG[lang]
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center px-6 gap-8">
      <div className="text-center">
        <p className="text-3xl mb-2">{cfg.flag}</p>
        <h1 className="text-3xl font-black text-slate-800 dark:text-white">{cfg.label} {cfg.name}</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">選擇程度</p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">選好後可以在設定中隨時更改</p>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-sm">
        {Object.entries(cfg.levels).map(([id, info]) => (
          <button key={id} onClick={() => onSelect(id)}
            className="w-full bg-white dark:bg-slate-800 rounded-3xl shadow border border-slate-100 dark:border-slate-700
              p-6 flex items-center gap-5 text-left active:scale-[0.98] transition-transform">
            <span className="text-5xl">{info.emoji}</span>
            <div>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{info.label}</p>
              <p className="text-slate-500 dark:text-slate-400">{info.sub}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Main App ──────────────────────────────────────────────────
export default function App() {
  const { dark, toggle: toggleDark }    = useTheme()
  const { lang, setLang }               = useLang()
  const { level, setLevel, clearLevel } = useLevel(lang || 'ja')
  const { progress, record, resetWord, resetLevel, getStats, getRecentWrong } = useProgress(lang || 'ja')
  const { toggleBookmark, isBookmarked, getBookmarkedWords } = useBookmarks(lang || 'ja')
  const [tab, setTab] = useState('home')

  if (!lang) return <LangSelector onSelect={l => { setLang(l); setTab('home') }} />

  if (!level) return <LevelSelector lang={lang} onSelect={setLevel} />

  const words           = ALL_WORDS[lang]?.[level] || []
  const stats           = getStats(level, words)
  const recentWrong     = getRecentWrong(level, words, 5)
  const bookmarkedWords = getBookmarkedWords(level, words)

  function handleTabChange(t) {
    setTab(t)
    window.scrollTo(0, 0)
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-slate-50 dark:bg-slate-900">
      <header className="shrink-0 z-10 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-sm mx-auto flex items-center justify-between px-4 py-3">
          <button onClick={() => { setLang(null); clearLevel() }}
            className="text-base font-black text-brand-500 tracking-tight active:opacity-70">
            WordUp Global
          </button>
          <button onClick={toggleDark}
            className="w-9 h-9 rounded-full flex items-center justify-center text-lg
              hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition-all">
            {dark ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-sm mx-auto pb-4">
          {tab === 'home' && (
            <HomeTab level={level} stats={stats} onNavigate={handleTabChange} />
          )}
          {tab === 'flash' && (
            <FlashTab
              words={words}
              level={level}
              lang={lang}
              isBookmarked={(word) => isBookmarked(level, word)}
              onToggleBookmark={(word) => toggleBookmark(level, word)}
              bookmarkedWords={bookmarkedWords}
            />
          )}
          {tab === 'quiz' && (
            <QuizTab
              words={words}
              level={level}
              record={record}
              progress={progress}
              bookmarkedWords={bookmarkedWords}
            />
          )}
          {tab === 'progress' && (
            <ProgressTab
              level={level}
              stats={stats}
              recentWrong={recentWrong}
              onResetWord={(word) => resetWord(level, word)}
            />
          )}
          {tab === 'settings' && (
            <SettingsTab
              lang={lang}
              level={level}
              setLevel={setLevel}
              dark={dark}
              toggleDark={toggleDark}
              resetLevel={resetLevel}
              onChangeLang={() => { setLang(null); clearLevel() }}
            />
          )}
        </div>
      </main>

      <TabBar active={tab} onChange={handleTabChange} />
    </div>
  )
}
