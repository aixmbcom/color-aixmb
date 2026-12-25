import { Link } from '@/components/Link'
import { useI18n } from '@/i18n/context'

export default function NotFoundPage() {
  const { t } = useI18n()
  return (
    <div className="py-16 text-center">
      <h1 className="text-lg font-semibold tracking-tight">{t.notFound.title}</h1>
      <p className="mt-1 text-[13px] text-muted-foreground">
        <Link to="/" className="underline underline-offset-2 hover:text-foreground">
          {t.notFound.back}
        </Link>
      </p>
    </div>
  )
}
