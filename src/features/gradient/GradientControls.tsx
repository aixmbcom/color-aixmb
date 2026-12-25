import {
  ArrowDown,
  ArrowDownLeft,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpLeft,
  ArrowUpRight,
} from 'lucide-react'
import type { CSSProperties } from 'react'
import { useId } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { Button } from '@/components/Button'
import { NumberField } from '@/components/NumberField'
import { SegmentedControl } from '@/components/SegmentedControl'
import { useI18n } from '@/i18n/context'
import { RADIAL_EXTENTS } from '@/lib/gradient'
import type { GradientState, RadialExtent, RadialShape } from '@/lib/gradient'
import { cn } from '@/utils/cn'

type SetGradient = Dispatch<SetStateAction<GradientState>>

const NEUTRAL_TRACK = { '--range-bg': 'var(--border-strong)' } as CSSProperties

const DIRECTIONS = [
  { angle: 0, Icon: ArrowUp },
  { angle: 45, Icon: ArrowUpRight },
  { angle: 90, Icon: ArrowRight },
  { angle: 135, Icon: ArrowDownRight },
  { angle: 180, Icon: ArrowDown },
  { angle: 225, Icon: ArrowDownLeft },
  { angle: 270, Icon: ArrowLeft },
  { angle: 315, Icon: ArrowUpLeft },
] as const

export function GradientControls({ gradient, setGradient }: { gradient: GradientState; setGradient: SetGradient }) {
  const extentId = useId()
  const { t } = useI18n()

  const shapes: ReadonlyArray<{ value: RadialShape; label: string }> = [
    { value: 'circle', label: t.gradient.circle },
    { value: 'ellipse', label: t.gradient.ellipse },
  ]

  if (gradient.type === 'linear') {
    return (
      <div className="space-y-3">
        <AngleControl
          label={t.gradient.angle}
          value={gradient.angle}
          onChange={(angle) => setGradient((prev) => ({ ...prev, angle }))}
        />
        <div role="group" aria-label={t.gradient.directionPresets} className="flex flex-wrap gap-1">
          {DIRECTIONS.map(({ angle, Icon }) => {
            const label = t.gradient.directions[angle]
            return (
              <Button
                key={angle}
                size="icon-sm"
                aria-label={label}
                title={label}
                aria-pressed={Math.round(gradient.angle) === angle}
                className={cn(Math.round(gradient.angle) === angle && 'border-foreground')}
                onClick={() => setGradient((prev) => ({ ...prev, angle }))}
              >
                <Icon className="size-3.5" aria-hidden />
              </Button>
            )
          })}
        </div>
      </div>
    )
  }

  if (gradient.type === 'radial') {
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <p className="mb-1 text-xs text-muted-foreground">{t.gradient.shape}</p>
            <SegmentedControl
              label={t.gradient.shape}
              options={shapes}
              value={gradient.shape}
              onChange={(shape) => setGradient((prev) => ({ ...prev, shape }))}
            />
          </div>
          <div className="min-w-0 flex-1">
            <label htmlFor={extentId} className="mb-1 block text-xs text-muted-foreground">
              {t.gradient.size}
            </label>
            <select
              id={extentId}
              value={gradient.extent}
              onChange={(event) => setGradient((prev) => ({ ...prev, extent: event.target.value as RadialExtent }))}
              className="h-8 w-full rounded-md border border-border-strong bg-background px-2 text-[13px]"
            >
              {RADIAL_EXTENTS.map((extent) => (
                <option key={extent} value={extent}>
                  {extent}
                </option>
              ))}
            </select>
          </div>
        </div>
        <PositionControl gradient={gradient} setGradient={setGradient} />
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <AngleControl
        label={t.gradient.startAngle}
        value={gradient.angle}
        onChange={(angle) => setGradient((prev) => ({ ...prev, angle }))}
      />
      <PositionControl gradient={gradient} setGradient={setGradient} />
    </div>
  )
}

function AngleControl({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  const { t } = useI18n()
  return (
    <div className="flex items-end gap-3">
      <NumberField label={`${label} (°)`} value={value} min={0} max={360} onChange={onChange} className="w-20 shrink-0" />
      <div className="min-w-0 flex-1 pb-2">
        <input
          type="range"
          min={0}
          max={360}
          step={1}
          value={Math.round(value)}
          aria-label={t.gradient.sliderOf(label)}
          aria-valuetext={t.gradient.degrees(Math.round(value))}
          onChange={(event) => onChange(Number(event.target.value))}
          className="range"
          style={NEUTRAL_TRACK}
        />
      </div>
    </div>
  )
}

const ANCHORS = [0, 50, 100] as const

function PositionControl({ gradient, setGradient }: { gradient: GradientState; setGradient: SetGradient }) {
  const { t } = useI18n()
  return (
    <div className="flex items-end gap-3">
      <div role="group" aria-label={t.gradient.centerPresets} className="grid shrink-0 grid-cols-3 gap-1 rounded-md border p-1">
        {ANCHORS.map((y) =>
          ANCHORS.map((x) => {
            const active = gradient.x === x && gradient.y === y
            return (
              <button
                key={`${x}-${y}`}
                type="button"
                aria-label={t.gradient.centerAt(x, y)}
                title={t.gradient.centerAt(x, y)}
                aria-pressed={active}
                onClick={() => setGradient((prev) => ({ ...prev, x, y }))}
                className={cn(
                  'size-5 rounded-sm border transition-colors',
                  active ? 'border-foreground bg-foreground' : 'border-border-strong bg-muted hover:bg-border-strong',
                )}
              />
            )
          }),
        )}
      </div>
      <NumberField
        label={t.gradient.centerX}
        value={gradient.x}
        min={0}
        max={100}
        onChange={(x) => setGradient((prev) => ({ ...prev, x }))}
        className="w-20"
      />
      <NumberField
        label={t.gradient.centerY}
        value={gradient.y}
        min={0}
        max={100}
        onChange={(y) => setGradient((prev) => ({ ...prev, y }))}
        className="w-20"
      />
    </div>
  )
}
