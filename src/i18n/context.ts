import { createContext, useContext } from 'react'
import type { Dict, Locale } from './index'

export interface I18nContextValue {
  lang: Locale
  setLang: (lang: Locale) => void
  t: Dict
}

// 独立文件导出 context 与 hook，保证 I18nProvider.tsx 只导出组件（react-refresh 要求）
export const I18nContext = createContext<I18nContextValue | null>(null)

export function useI18n(): I18nContextValue {
  const value = useContext(I18nContext)
  if (!value) throw new Error('useI18n must be used inside <I18nProvider>')
  return value
}
