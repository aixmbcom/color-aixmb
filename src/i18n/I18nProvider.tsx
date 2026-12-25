import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { SITE } from '@/data/site'
import { usePathname } from '@/lib/router'
import { replaceSearchParams } from '@/utils/url'
import { I18nContext } from './context'
import { detectLocale, dictionaries, HTML_LANG, isLocale, LANG_QUERY_KEY, LANG_STORAGE_KEY } from './index'
import type { Locale } from './index'

/** og:locale 使用的区域标识 */
const OG_LOCALE: Record<Locale, string> = {
  en: 'en_US',
  zh: 'zh_CN',
  ru: 'ru_RU',
  ja: 'ja_JP',
  ko: 'ko_KR',
}

function setMeta(selector: string, value: string): void {
  document.querySelector(selector)?.setAttribute('content', value)
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Locale>(detectLocale)
  const pathname = usePathname()

  const setLang = useCallback((next: Locale) => {
    if (!isLocale(next)) return
    setLangState(next)
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next)
    } catch {
      // localStorage 不可用时仅切换当前会话的语言
    }
    // 写入 URL 但不产生历史记录，保证语言页可分享、可索引
    replaceSearchParams({ [LANG_QUERY_KEY]: next })
  }, [])

  // SEO：切换语言/路由时同步 <html lang>、meta 描述与 self-canonical。
  // document.title 由 Pages 的 useDocumentTitle 按路由设置，这里不写以免覆盖。
  useEffect(() => {
    const dict = dictionaries[lang]
    document.documentElement.lang = HTML_LANG[lang]
    setMeta('meta[name="description"]', dict.meta.descriptions[pathname as keyof typeof dict.meta.descriptions] ?? dict.meta.description)
    setMeta('meta[property="og:title"]', dict.titles[pathname as keyof typeof dict.titles] ?? dict.meta.title)
    setMeta('meta[property="og:description"]', dict.meta.descriptions[pathname as keyof typeof dict.meta.descriptions] ?? dict.meta.description)
    setMeta('meta[property="og:locale"]', OG_LOCALE[lang])
    setMeta('meta[name="twitter:title"]', dict.titles[pathname as keyof typeof dict.titles] ?? dict.meta.title)
    setMeta('meta[name="twitter:description"]', dict.meta.descriptions[pathname as keyof typeof dict.meta.descriptions] ?? dict.meta.description)
    // 每个语言变体各自 self-canonical：非默认语言带 ?lang=xx，与 hreflang 交替链接一一对应
    const pageUrl = `${SITE.url}${pathname}${lang === 'en' ? '' : `?${LANG_QUERY_KEY}=${lang}`}`
    setMeta('meta[property="og:url"]', pageUrl)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', pageUrl)
  }, [lang, pathname])

  const value = useMemo(() => ({ lang, setLang, t: dictionaries[lang] }), [lang, setLang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
