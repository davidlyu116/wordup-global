import { useState } from 'react'

export function useLevel(lang) {
  const KEY = `wug_${lang}_level`
  const [level, setLevelState] = useState(() => localStorage.getItem(KEY) || null)

  function setLevel(l) {
    localStorage.setItem(KEY, l)
    setLevelState(l)
  }

  function clearLevel() {
    localStorage.removeItem(KEY)
    setLevelState(null)
  }

  return { level, setLevel, clearLevel }
}
