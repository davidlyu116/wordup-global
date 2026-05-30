import { useState } from 'react'

const KEY = 'wug_lang'

export function useLang() {
  const [lang, setLangState] = useState(() => localStorage.getItem(KEY) || null)

  function setLang(l) {
    localStorage.setItem(KEY, l)
    setLangState(l)
  }

  return { lang, setLang }
}
