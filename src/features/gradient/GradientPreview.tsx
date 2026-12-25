import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/Button'
import { CopyButton } from '@/components/CopyButton'
import type { Dict } from '@/i18n/en'
import { useI18n } from '@/i18n/context'
import { buildGradientCss, buildGradientValue } from '@/lib/gradient'
import type { GradientState } from '@/lib/gradient'
import { cn } from '@/utils/cn'

interface GradientPreviewProps {
  gradient: GradientState
  onReset: () => void
}

function describe(gradient: GradientState, t: Dict): string {
  const stops = gradient.stops.length
  if (gradient.type === 'linear') return t.gradient.summaryLinear(stops, Math.round(gradient.angle))
  if (gradient.type === 'radial') {
    return t.gradient.summaryRadial(
      stops,
      gradient.shape === 'circle' ? t.gradient.circle : t.gradient.ellipse,
      Math.round(gradient.x),
      Math.round(gradient.y),
    )
  }
  return t.gradient.summaryConic(stops, Math.round(gradient.angle), Math.round(gradient.x), Math.round(gradient.y))
}

export function GradientPreview({ gradient, onReset }: GradientPreviewProps) {
  const { t } = useI18n()
  const typeName = t.gradient.types[gradient.type]
  return (
    <section aria-label={t.gradient.preview} className="rounded-md border bg-panel p-2 lg:p-3">
      <div className={cn('swatch h-24 rounded sm:h-28 lg:h-72')}>
        <div
          role="img"
          aria-label={t.gradient.previewOf(typeName)}
          className="absolute inset-0"
          style={{ backgroundImage: buildGradientValue(gradient) }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <p className="min-w-0 truncate text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{typeName}</span>
          {t.gradient.captionSuffix(describe(gradient, t))}
        </p>
        <div className="flex shrink-0 gap-1.5">
          <Button size="sm" onClick={onReset}>
            <RotateCcw className="size-3.5" aria-hidden />
            {t.common.reset}
          </Button>
          <CopyButton variant="text" value={buildGradientCss(gradient)} label="CSS">
            {t.gradient.copyCss}
          </CopyButton>
        </div>
      </div>
    </section>
  )
}
