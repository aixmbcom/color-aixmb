import { ArrowRight } from 'lucide-react'
import { PageHeader } from '@/components/Panel'
import { BLOG_POSTS } from '@/data/blog'
import { useI18n } from '@/i18n/context'

export default function BlogPage() {
  const { lang, t } = useI18n()
  // Newest first by date; only posts that really exist in the current language
  // (no English stand-in for untranslated posts).
  const posts = [...BLOG_POSTS]
    .filter((post) => !post.langs || post.langs.includes(lang))
    .sort((a, b) => b.date.localeCompare(a.date))
  return (
    <>
      <PageHeader title={t.blog.title} description={t.blog.description} />
      <ul className="grid gap-3 sm:grid-cols-2">
        {posts.map((post) => (
          <li key={post.slug} className="flex">
            {/* 文章本体是 public/blog/ 下的静态 HTML，需要整页跳转，因此不用 SPA Link */}
            <a
              href={`/blog/${lang}/${post.slug}.html`}
              className="group flex flex-1 flex-col gap-1.5 rounded-lg border bg-background p-4 transition-colors hover:bg-muted/50"
            >
              <span className="font-medium leading-snug underline-offset-2 group-hover:underline">
                {post.title[lang]}
              </span>
              <span className="text-[13px] text-muted-foreground">{post.description[lang]}</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-2 text-[13px] font-medium">
                {t.blog.read}
                <ArrowRight
                  className="size-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}
