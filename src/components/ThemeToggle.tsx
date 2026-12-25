import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'
import type { ThemeMode } from '@/hooks/useTheme'
import { useI18n } from '@/i18n/context'
import { cn } from '@/utils/cn'

const OPTIONS = [
  { mode: 'light', Icon: Sun },
  { mode: 'dark', Icon: Moon },
  { mode: 'system', Icon: Monitor },
] as const satisfies ReadonlyArray<{ mode: ThemeMode; Icon: unknown }>

export function ThemeToggle() {
  const { mode, setMode } = useTheme()
  const { t } = useI18n()
  return (
    <div role="group" aria-label={t.theme.group} className="inline-flex rounded-md border bg-muted p-0.5">
      {OPTIONS.map(({ mode: option, Icon }) => {
        const label = t.theme[option]
        return (
          <button
            key={option}
            type="button"
            aria-pressed={mode === option}
            aria-label={label}
            title={label}
            onClick={() => setMode(option)}
            className={cn(
              'inline-flex size-6 items-center justify-center rounded border transition-colors',
              mode === option
                ? 'border-border-strong bg-panel text-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground',
            )}
          >
            <Icon className="size-3.5" aria-hidden />
          </button>
        )
      })}
    </div>
  )
}
