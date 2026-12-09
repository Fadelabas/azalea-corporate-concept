import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'ar'
export const LANGS: Lang[] = ['en', 'ar']

/**
 * Bilingual content container. Declare `const en = {...}` then `const ar: typeof en = {...}`
 * so TypeScript guarantees the Arabic content mirrors the English shape exactly.
 */
export type Bilingual<T> = { en: T; ar: T }

const STORAGE_KEY = 'azalea.lang'

function initialLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  const fromQuery = new URLSearchParams(window.location.search).get('lang')
  if (fromQuery === 'ar' || fromQuery === 'en') return fromQuery
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'ar' || stored === 'en') return stored
  } catch {
    /* storage unavailable (private mode) — fall through */
  }
  return 'en'
}

type I18nValue = {
  lang: Lang
  dir: 'ltr' | 'rtl'
  isRtl: boolean
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

const I18nContext = createContext<I18nValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      isRtl: lang === 'ar',
      setLang,
      toggleLang: () => setLang(lang === 'ar' ? 'en' : 'ar'),
    }),
    [lang, setLang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <LanguageProvider>')
  return ctx
}

/** Pick the active-language side of a bilingual content object. */
export function useContent<T>(content: Bilingual<T>): T {
  const { lang } = useI18n()
  return content[lang]
}
