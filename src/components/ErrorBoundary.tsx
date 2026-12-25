import { Component } from 'react'
import type { ReactNode } from 'react'
import { dictionaries } from '@/i18n'
import type { Dict } from '@/i18n'
import { I18nContext } from '@/i18n/context'
import { Button } from './Button'

interface State {
  failed: boolean
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false }

  static contextType = I18nContext
  declare context: React.ContextType<typeof I18nContext>

  static getDerivedStateFromError(): State {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    const t: Dict = this.context?.t ?? dictionaries.en
    return (
      <div role="alert" className="rounded-md border bg-panel p-6">
        <h1 className="text-base font-semibold">{t.error.title}</h1>
        <p className="mt-1 text-[13px] text-muted-foreground">{t.error.description}</p>
        <Button className="mt-4" variant="primary" onClick={() => window.location.reload()}>
          {t.error.reload}
        </Button>
      </div>
    )
  }
}
