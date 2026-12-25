import { useI18n } from '@/i18n/context'
import { LOCALES } from '@/i18n'
import type { Locale } from '@/i18n'

/** 各语言的母语名称（始终以该语言本身显示，方便用户识别） */
const LANG_NAMES: Record<Locale, string> = {
  en: 'English',
  zh: '简体中文',
  ru: 'Русский',
  ja: '日本語',
  ko: '한국어',
}

export function LanguageToggle() {
  const { lang, setLang, t } = useI18n()
  return (
    <select
      aria-label={t.lang.group}
      value={lang}
      onChange={(event) => setLang(event.target.value as Locale)}
      className="h-7 rounded-md border border-border-strong bg-background px-1.5 text-xs font-medium text-foreground"
    >
      {LOCALES.map((locale) => (
        <option key={locale} value={locale}>
          {LANG_NAMES[locale]}
        </option>
      ))}
    </select>
  )
}
