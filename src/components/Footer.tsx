import { ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { CREATORS, SITE } from '@/data/site'
import type { Creator } from '@/data/site'
import { useI18n } from '@/i18n/context'
import { ROUTES } from '@/lib/router'
import { BrandLogo } from './BrandLogo'
import { Link } from './Link'

const linkClass = 'text-[13px] text-muted-foreground transition-colors hover:text-foreground'

export function Footer() {
  const { t } = useI18n()
  const projectLinks = [
    { label: 'Kix Image Tools', href: 'https://image.kixtools.com/' },
    { label: 'KixPS online photo editor', href: 'https://kixps.com/' },
    { label: 'KixTools Photo', href: 'https://photo.kixtools.com/' },
    { label: t.footer.sourceCode, href: SITE.repoUrl },
    { label: 'AI星码博客', href: SITE.blogUrl },
  ]

  return (
    <footer className="border-t bg-panel pb-20 md:pb-0">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-8 lg:grid-cols-[1.2fr_0.7fr_0.9fr_1.6fr]">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 font-semibold tracking-tight">
              <BrandLogo size={28} />
              {SITE.name}
            </div>
            <p className="mt-2 max-w-xs text-[13px] text-muted-foreground">{SITE.tagline}</p>
            <p className="mt-2 max-w-xs text-xs text-muted-foreground">{t.footer.runsInBrowser}</p>
          </div>

          <nav aria-labelledby="footer-tools">
            <h2 id="footer-tools" className="mb-3 text-xs font-medium">
              {t.footer.tools}
            </h2>
            <ul className="space-y-2">
              {ROUTES.map((route) => (
                <li key={route.path}>
                  <Link to={route.path} className={linkClass}>
                    {t.nav[route.path]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-project">
            <h2 id="footer-project" className="mb-3 text-xs font-medium">
              {t.footer.project}
            </h2>
            <ul className="space-y-2">
              {projectLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={`${linkClass} inline-flex items-center gap-1`}>
                    {link.label}
                    <ExternalLink className="size-3" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <section id="creators" aria-labelledby="footer-creators" className="col-span-2 lg:col-span-1">
            <h2 id="footer-creators" className="mb-3 text-xs font-medium">
              {t.footer.creators}
            </h2>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {CREATORS.map((creator) => (
                <li key={creator.name}>
                  <CreatorCard creator={creator} />
                </li>
              ))}
            </ul>
          </section>
        </div>

        <nav aria-label="About and legal" className="flex flex-wrap gap-x-4 gap-y-1 border-t py-3">
          {[
            { label: t.footer.about, href: '/about' },
            { label: t.footer.privacy, href: '/privacy' },
            { label: t.footer.terms, href: '/terms' },
            { label: t.footer.contact, href: '/contact' },
            { label: t.footer.cookies, href: '/cookies' },
          ].map((link) => (
            <a key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-1 border-t py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.copyright(new Date().getFullYear(), SITE.name)}</p>
          <p>
            {t.footer.builtBy}{' '}
            {CREATORS.map((creator, index) => (
              <span key={creator.name}>
                {index > 0 && (index === CREATORS.length - 1 ? t.footer.and : t.footer.comma)}
                <a
                  href={creator.url}
                  className="font-medium text-foreground underline-offset-2 hover:underline"
                >
                  {creator.name}
                </a>
              </span>
            ))}
            {t.footer.builtBySuffix}
          </p>
        </div>
      </div>
    </footer>
  )
}

function CreatorCard({ creator }: { creator: Creator }) {
  const { t } = useI18n()
  return (
    <a
      href={creator.url}
      className="flex items-center gap-3 rounded-md border p-2 transition-colors hover:bg-muted"
    >
      <Avatar name={creator.name} src={creator.imageUrl} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-medium">{creator.name}</span>
        <span className="block truncate text-xs text-muted-foreground">{t.footer.creatorTagline}</span>
      </span>
      <ExternalLink className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
    </a>
  )
}

function Avatar({ name, src }: { name: string; src: string }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <span
        aria-hidden="true"
        className="flex size-10 shrink-0 items-center justify-center rounded-md border bg-muted text-sm font-semibold"
      >
        {name.charAt(0)}
      </span>
    )
  }

  return (
    <img
      src={src}
      alt=""
      width={40}
      height={40}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="size-10 shrink-0 rounded-md border bg-muted object-cover"
    />
  )
}
