import { Suspense, lazy, useState } from 'react'
import { AppShell } from '@/components/AppShell'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { useI18n } from '@/i18n/context'
import { I18nProvider } from '@/i18n/I18nProvider'
import { ColorProvider } from '@/features/color/ColorProvider'
import { LibraryProvider } from '@/features/library/LibraryProvider'
import { RecentTracker } from '@/features/library/RecentTracker'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { createDefaultGradient, parseGradientParams } from '@/lib/gradient'
import type { GradientState } from '@/lib/gradient'
import { usePathname } from '@/lib/router'
import ExplorerPage from '@/pages/ExplorerPage'
import NotFoundPage from '@/pages/NotFoundPage'
import { readSearchParams } from '@/utils/url'

const GradientPage = lazy(() => import('@/pages/GradientPage'))
const PalettePage = lazy(() => import('@/pages/PalettePage'))
const ContrastPage = lazy(() => import('@/pages/ContrastPage'))
const SavedPage = lazy(() => import('@/pages/SavedPage'))
const BlogPage = lazy(() => import('@/pages/BlogPage'))

function Pages() {
  const pathname = usePathname()
  const { t } = useI18n()
  const [gradient, setGradient] = useState<GradientState>(
    () => parseGradientParams(readSearchParams()) ?? createDefaultGradient(),
  )

  useDocumentTitle(t.titles[pathname] ?? t.titles.notFound)

  let page
  switch (pathname) {
    case '/':
      page = <ExplorerPage />
      break
    case '/gradients':
      page = <GradientPage gradient={gradient} setGradient={setGradient} />
      break
    case '/palettes':
      page = <PalettePage />
      break
    case '/contrast':
      page = <ContrastPage />
      break
    case '/saved':
      page = <SavedPage />
      break
    case '/blog':
      page = <BlogPage />
      break
    default:
      page = <NotFoundPage />
  }

  return (
    <AppShell pathname={pathname}>
      <ErrorBoundary key={pathname}>
        <Suspense
          fallback={
            <p role="status" className="py-16 text-center text-[13px] text-muted-foreground">
              {t.common.loading}
            </p>
          }
        >
          {page}
        </Suspense>
      </ErrorBoundary>
    </AppShell>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <ColorProvider>
        <LibraryProvider>
          <RecentTracker />
          <Pages />
        </LibraryProvider>
      </ColorProvider>
    </I18nProvider>
  )
}
