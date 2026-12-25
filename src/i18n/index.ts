import { en } from './en'
import { ja } from './ja'
import { ko } from './ko'
import { ru } from './ru'
import { zh } from './zh'

export type Locale = 'en' | 'zh' | 'ru' | 'ja' | 'ko'

export const LOCALES: readonly Locale[] = ['en', 'zh', 'ru', 'ja', 'ko']

export const LANG_STORAGE_KEY = 'color-pallet:lang'
export const LANG_QUERY_KEY = 'lang'

export type Dict = typeof en

export const dictionaries: Record<Locale, Dict> = { en, zh, ru, ja, ko }

/** 每种语言对应的 <html lang> 值（与 index.html 内联脚本保持一致） */
export const HTML_LANG: Record<Locale, string> = {
  en: 'en',
  zh: 'zh-CN',
  ru: 'ru',
  ja: 'ja',
  ko: 'ko',
}

export function isLocale(value: unknown): value is Locale {
  return value === 'en' || value === 'zh' || value === 'ru' || value === 'ja' || value === 'ko'
}

/**
 * 语言判定优先级：URL ?lang= > localStorage > 浏览器语言 > en
 * URL 参数优先，保证分享出去的链接语言与实际一致。
 */
export function detectLocale(): Locale {
  if (typeof window === 'undefined') return 'en'
  const fromUrl = new URLSearchParams(window.location.search).get(LANG_QUERY_KEY)
  if (isLocale(fromUrl)) return fromUrl
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY)
    if (isLocale(stored)) return stored
  } catch {
    // localStorage 不可用时忽略
  }
  // 依次匹配浏览器语言偏好列表，命中第一个支持的语种
  const candidates = navigator.languages ?? [navigator.language ?? 'en']
  for (const candidate of candidates) {
    const lower = candidate.toLowerCase()
    if (lower.startsWith('zh')) return 'zh'
    if (lower.startsWith('ja')) return 'ja'
    if (lower.startsWith('ko')) return 'ko'
    if (lower.startsWith('ru')) return 'ru'
    if (lower.startsWith('en')) return 'en'
  }
  return 'en'
}
