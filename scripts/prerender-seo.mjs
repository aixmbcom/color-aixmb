// Post-build SEO prerender: writes a static HTML shell per tool route with its
// own title/description/canonical and readable body copy inside #root.
// React replaces #root on mount, so users see the app; crawlers that do not
// run JavaScript still get real text instead of an empty shell.
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const SITE = 'https://color.aixmb.cn'
const UPDATED = '2026-12-29'

const nav = `<nav aria-label="Color tools"><a href="/">Color picker</a> · <a href="/gradients">Gradient generator</a> · <a href="/palettes">Palette generator</a> · <a href="/contrast">Contrast checker</a> · <a href="/blog">Color blog</a> · <a href="/about">About</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/contact">Contact</a> · <a href="/cookies">Cookies</a></nav>`

const routes = [
  {
    path: '/',
    title: 'Free Color Picker, Palette & Gradient Generator | Color Pallet',
    description:
      'Pick any color and copy HEX, RGB, HSL or Tailwind values in one click. Save swatches in your browser, build palettes and gradients, and check contrast — free, no account.',
    h1: 'Free online color picker and color tools',
    body: `
<p>Color Pallet is a free online color picker that runs entirely in your browser. Drag the saturation and lightness panel, move the hue slider, or type a value such as <code>#2563EB</code> and every format updates at once: HEX, RGB, HSL and alpha. That makes it a quick HEX to RGB converter, RGB to HEX converter and HSL converter in one place, with one-click copy for CSS, Tailwind and design tools.</p>
<p>On supported desktop browsers the eyedropper button samples any color on your screen, which is the fastest way to match a brand color from a screenshot or another website. The explorer also shows tints, shades and harmonious combinations for the current color, so you can move from a single picked color to a usable scheme without leaving the page.</p>
<h2>How to use the color picker</h2>
<ol><li>Pick a color on the panel or paste a HEX, RGB or HSL value.</li><li>Read the converted values and copy the format you need.</li><li>Open the <a href="/palettes">palette generator</a> to build a full scheme, the <a href="/gradients">gradient generator</a> for CSS gradients, or the <a href="/contrast">contrast checker</a> to test text readability.</li></ol>
<p>Example: <code>#2563EB</code> is <code>rgb(37, 99, 235)</code> and <code>hsl(221, 83%, 53%)</code>. HEX is the compact six-digit notation used in CSS, RGB lists red, green and blue channels from 0 to 255, and HSL describes hue, saturation and lightness, which is easier to adjust by hand when you need a lighter or darker variant.</p>
<h2 lang="zh-CN">在线颜色选择器与取色器</h2>
<p lang="zh-CN">这是一个免费的在线颜色选择器和取色器工具，打开网页就能用，不用注册。拖动色板或输入色值，HEX、RGB、HSL 三种格式会同步转换，点一下就能复制到 CSS 或设计软件里。支持吸管的浏览器还能直接从屏幕任意位置取色。选好颜色后，可以继续生成<a href="/palettes">配色方案</a>、<a href="/gradients">渐变色</a>，或检查<a href="/contrast">文字与背景的对比度</a>够不够清楚。所有计算都在浏览器本地完成，不上传你的数据。</p>`,
    faq: [
      ['How do I convert HEX to RGB?', 'Type or paste a HEX value such as #2563EB into the picker. The RGB value rgb(37, 99, 235) and the HSL value appear immediately and can be copied in one click.'],
      ['Is this color picker free?', 'Yes. Every tool on this site is free, needs no account, and runs locally in your browser.'],
      ['Can I pick a color from my screen?', 'On browsers that support the EyeDropper API, usually desktop Chrome and Edge, the eyedropper button samples any pixel on screen. Otherwise paste a HEX, RGB or HSL value.'],
      ['颜色选择器怎么把 HEX 转成 RGB？', '在取色器里输入 #2563EB 这样的十六进制色值，页面会立刻显示对应的 rgb(37, 99, 235) 和 HSL 值，点击即可复制。'],
    ],
  },
  {
    path: '/gradients',
    title: 'CSS Gradient Generator — Linear, Radial & Conic | Color Pallet',
    description:
      'Drag color stops, set the angle, and copy production-ready CSS for linear, radial or conic gradients. Live preview, free in your browser, no account or upload.',
    h1: 'CSS gradient generator',
    body: `
<p>Build a CSS gradient visually instead of guessing stop positions in code. Add, remove and drag color stops, switch between linear, radial and conic gradients, set the angle, and watch the preview update in real time. When it looks right, copy the generated <code>background</code> declaration and paste it straight into your stylesheet.</p>
<p>Example output: <code>background: linear-gradient(135deg, #2563EB 0%, #7C3AED 100%);</code> A two-stop linear gradient suits buttons and hero sections; adding a middle stop softens the transition, while radial gradients work well for glows and spotlight backgrounds and conic gradients for color wheels and pie-style charts.</p>
<h2>How to make a gradient</h2>
<ol><li>Choose linear, radial or conic.</li><li>Set each stop color with the picker or a HEX value, then drag stops to position them.</li><li>Adjust the angle for linear gradients and copy the CSS.</li></ol>
<p>Tip: gradients between colors of similar lightness look smooth, while a jump from a very dark to a very light color can show banding on large screens. Adding one intermediate stop usually fixes it. Pair the result with the <a href="/contrast">contrast checker</a> before putting text on top of a gradient background.</p>
<h2 lang="zh-CN">CSS 渐变色生成器</h2>
<p lang="zh-CN">免费的在线渐变色生成器：添加、删除、拖动色标，切换线性、径向和锥形渐变，调整角度并实时预览，最后复制生成的 CSS 代码粘贴到样式表即可。例如 <code>background: linear-gradient(135deg, #2563EB 0%, #7C3AED 100%);</code>。两色线性渐变适合按钮和横幅背景，径向渐变适合光晕效果，锥形渐变适合色轮和饼图。文字压在渐变背景上之前，建议先用<a href="/contrast">对比度检测</a>确认看得清。</p>`,
    faq: [
      ['How do I create a CSS gradient?', 'Pick two or more stop colors, choose linear, radial or conic, set the angle, then copy the generated background declaration into your CSS.'],
      ['What is the difference between linear and radial gradients?', 'A linear gradient transitions along a straight line at an angle you choose. A radial gradient spreads outward from a center point, which suits glows and spotlight effects.'],
      ['渐变色代码怎么复制到网站？', '调好色标和角度后点击复制，得到完整的 background 声明，粘贴到 CSS 里即可使用，不需要改格式。'],
    ],
  },
  {
    path: '/palettes',
    title: 'Color Palette Generator — Free Color Scheme Maker | Color Pallet',
    description:
      'Turn one brand color into complementary, analogous, triadic or monochromatic schemes. Copy every HEX value and save the palette locally — free, no account.',
    h1: 'Color palette generator',
    body: `
<p>Start from one base color and generate a harmonious color palette in seconds. The generator applies classic color-wheel rules: complementary colors sit 180 degrees apart for strong contrast, analogous colors sit side by side for calm interfaces, triadic schemes space three colors 120 degrees apart, and monochromatic schemes vary lightness within a single hue for layered UI surfaces.</p>
<p>Click any swatch to copy its HEX value, or copy the whole palette for your design tool or stylesheet. A practical workflow is to pick a brand color in the <a href="/">color picker</a>, generate a scheme here, then verify text colors with the <a href="/contrast">contrast checker</a> before shipping.</p>
<h2>Choosing a scheme</h2>
<ul><li><strong>Complementary</strong> — one accent that pops against the base, good for call-to-action buttons.</li><li><strong>Analogous</strong> — neighboring hues, calm and cohesive for backgrounds and sections.</li><li><strong>Triadic</strong> — three balanced hues for playful, colorful designs.</li><li><strong>Monochromatic</strong> — one hue in several lightness steps for cards, borders and states.</li></ul>
<p>Most interfaces work best with one dominant color, one supporting color and a small accent. Use the palette as a starting point, then adjust lightness so body text still passes contrast requirements.</p>
<h2 lang="zh-CN">配色方案生成器</h2>
<p lang="zh-CN">免费的在线配色方案生成器：选一个主色，按互补色、类似色、三角色、单色等经典配色规则一键生成整套色彩搭配，点击色块复制 HEX 色值。互补色对比强，适合突出按钮；类似色柔和，适合背景和分区；单色只变明度，适合卡片、边框和状态层级。生成后建议用<a href="/contrast">对比度检测</a>确认文字颜色看得清，再用到网站或海报里。</p>`,
    faq: [
      ['How do I generate a color palette?', 'Choose a base color and a scheme type such as complementary or analogous. The palette updates instantly and every swatch can be copied as a HEX value.'],
      ['Which color scheme should I use for a website?', 'Analogous or monochromatic schemes are safest for backgrounds and UI surfaces. Add one complementary accent for buttons and links, then check contrast.'],
      ['配色方案生成后怎么用？', '点击任意色块复制 HEX 色值，或整套复制到设计软件和 CSS 里。建议主色、辅助色、点缀色分工使用，不要五种颜色平均用力。'],
    ],
  },
  {
    path: '/contrast',
    title: 'Color Contrast Checker — WCAG AA/AAA Test | Color Pallet',
    description:
      'Paste text and background colors to see the exact WCAG ratio and AA/AAA verdicts for normal and large text, with practical fixes when a pair fails.',
    h1: 'Color contrast checker',
    body: `
<p>Check whether text is readable on its background before you ship a design. Enter a foreground (text) color and a background color and the checker computes the WCAG contrast ratio, from 1:1 for identical colors to 21:1 for black on white, using the standard relative-luminance formula.</p>
<p>WCAG AA requires at least <strong>4.5:1</strong> for normal body text and <strong>3:1</strong> for large text (about 18pt, or 14pt bold). The stricter AAA level requires <strong>7:1</strong> for normal text and <strong>4.5:1</strong> for large text. Example: white text on <code>#2563EB</code> gives roughly 5.2:1, which passes AA for normal text but not AAA.</p>
<h2>How to fix a failing pair</h2>
<ol><li>Darken the text color or lighten the background until the ratio reaches 4.5:1.</li><li>Keep your brand hue and change only lightness in the <a href="/">color picker</a> so the design stays on-brand.</li><li>Recheck hover, disabled and placeholder states, which often fail first.</li></ol>
<p>Passing contrast does not guarantee a beautiful palette, but failing contrast guarantees some visitors cannot read your text. Treat 4.5:1 as the floor for body copy, not a target to barely meet.</p>
<h2 lang="zh-CN">颜色对比度检测器</h2>
<p lang="zh-CN">免费的在线颜色对比度检测工具：输入文字颜色和背景颜色，立刻算出 WCAG 对比度比值，并判定普通文字和大号文字是否达到 AA、AAA 无障碍标准。普通正文至少需要 4.5:1，大号文字至少 3:1，AAA 要求更高。不达标时不用换色相，在<a href="/">取色器</a>里只调明度，把文字加深或背景变浅，再回来复查即可。</p>`,
    faq: [
      ['What contrast ratio do I need for body text?', 'WCAG AA requires at least 4.5:1 for normal text and 3:1 for large text. AAA requires 7:1 for normal text and 4.5:1 for large text.'],
      ['How is the contrast ratio calculated?', 'It uses the WCAG relative-luminance formula: each color is converted to a luminance value between 0 and 1, and the ratio is (lighter + 0.05) divided by (darker + 0.05).'],
      ['对比度不达标怎么改？', '保持色相不变，只把文字颜色加深或背景变浅，调到 4.5:1 以上再复查，品牌色通常不用换。'],
    ],
  },
  {
    path: '/blog',
    title: 'Color Blog — Palette Ideas, Gradients & Color Theory | Color Pallet',
    description:
      'Practical color guides in five languages: picking colors, HEX/RGB/HSL conversion, palettes, CSS gradients and WCAG contrast, each linked to a free tool to try.',
    h1: 'Color blog: guides and tutorials',
    body: `
<p>Short, practical guides that pair with the free tools on this site, newest first: add <a href="/blog/en/hex-to-rgba-transparency.html">transparency with HEX to RGBA</a> for overlays, badges and shadows, fix slides that look cheap with the <a href="/blog/en/ppt-color-scheme-60-30-10.html">60-30-10 color rule</a>, copy <a href="/blog/en/css-gradient-text-button.html">CSS gradient text and buttons</a>, and <a href="/blog/en/fix-text-contrast-4-5.html">fix text contrast to 4.5:1</a>. Then learn how to use an <a href="/blog/en/online-color-picker.html">online color picker</a>, convert between <a href="/blog/en/hex-rgb-hsl-converter.html">HEX, RGB and HSL</a>, generate a <a href="/blog/en/color-palette-generator.html">color palette</a>, write <a href="/blog/en/css-gradient-generator.html">CSS gradients</a>, and check <a href="/blog/en/contrast-checker-wcag.html">WCAG contrast</a> before publishing a design.</p>
<p>There are also guides on complementary colors, brand color palettes, website color schemes, color-blind friendly design and color trends. New guides are published in English and Chinese first; the earlier guides are also available in Russian, Japanese and Korean. Each article links back to the matching tool so you can try each technique immediately.</p>
<h2 lang="zh-CN">配色知识博客</h2>
<p lang="zh-CN">这里有配合本站工具使用的配色教程，最新在最前面：<a href="/blog/zh/hex-to-rgba-transparency.html">HEX 怎么加透明度转 RGBA</a>、<a href="/blog/zh/ppt-color-scheme-60-30-10.html">PPT配色60-30-10实操</a>、<a href="/blog/zh/css-gradient-text-button.html">CSS渐变文字和渐变按钮代码</a>、<a href="/blog/zh/fix-text-contrast-4-5.html">网页文字对比度4.5:1调合格</a>，还有<a href="/blog/zh/online-color-picker.html">在线取色器怎么用</a>、<a href="/blog/zh/hex-rgb-hsl-converter.html">HEX、RGB、HSL 怎么互转</a>、<a href="/blog/zh/color-palette-generator.html">配色方案怎么生成</a>、<a href="/blog/zh/css-gradient-generator.html">CSS 渐变怎么写</a>、<a href="/blog/zh/contrast-checker-wcag.html">对比度怎么达标</a>，以及互补色、品牌配色、网站配色和色盲友好设计。新文章先发中文和英文版，较早的文章另有俄文、日文和韩文版；没有译文的语言不会拿英文版冒充。读完可以直接打开对应工具上手试。</p>`,
    faq: [
      ['What topics does the color blog cover?', 'Color picking, HEX/RGB/HSL conversion, palette generation, CSS gradients, WCAG contrast, complementary colors, brand palettes and color-blind friendly design.'],
      ['配色博客有哪些文章？', '有取色器、色值转换、配色方案、渐变色、对比度、互补色、品牌配色和色盲友好设计等教程，新文章先发中文和英文版，较早的文章另有俄文、日文和韩文版。'],
    ],
  },
  {
    path: '/saved',
    noindex: true,
    title: 'Saved Colors — Color Pallet',
    description:
      'Colors and palettes you saved in this browser. Stored locally on your device, no account needed.',
    h1: 'Saved colors',
    body: `
<p>Colors you save in the <a href="/">color picker</a> are stored in this browser only and listed here. Nothing is uploaded and no account is needed; clearing your browser site data removes them.</p>
<p lang="zh-CN">你在<a href="/">取色器</a>里保存的颜色只存在当前浏览器中，会显示在这里。不会上传，也无需注册；清除浏览器站点数据后会被删除。</p>`,
    faq: [
      ['Where are my saved colors stored?', 'In your browser local storage on this device only. They are not uploaded to a server.'],
    ],
  },
]

const shell = readFileSync(join(dist, 'index.html'), 'utf8')

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
}

for (const r of routes) {
  const url = SITE + r.path
  let html = shell
  html = html.replace(/<title>.*?<\/title>/s, `<title>${esc(r.title)}</title>`)
  html = html.replace(
    /<meta\s+name="description"[^>]*>/s,
    `<meta name="description" content="${esc(r.description)}" />`,
  )
  html = html.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
  html = html.replace(
    /(<link rel="alternate" hreflang="en" href=")[^"]*(")/,
    `$1${url}$2`,
  )
  for (const lang of ['zh', 'ru', 'ja', 'ko']) {
    const hreflang = lang === 'zh' ? 'zh-CN' : lang
    html = html.replace(
      new RegExp(`(<link rel="alternate" hreflang="${hreflang}" href=")[^"]*(")`),
      `$1${url}?lang=${lang}$2`,
    )
  }
  html = html.replace(
    /(<link rel="alternate" hreflang="x-default" href=")[^"]*(")/,
    `$1${url}$2`,
  )
  html = html.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
  html = html.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(r.title)}$2`)
  html = html.replace(
    /<meta\s+property="og:description"[^>]*>/s,
    `<meta property="og:description" content="${esc(r.description)}" />`,
  )
  html = html.replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(r.title)}$2`)
  html = html.replace(
    /<meta\s+name="twitter:description"[^>]*>/s,
    `<meta name="twitter:description" content="${esc(r.description)}" />`,
  )

  if (r.noindex) html = html.replace('</head>', '<meta name="robots" content="noindex" /></head>')
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: r.faq.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
  const faqHtml =
    '<h2>Frequently asked questions</h2>' +
    r.faq.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join('\n')
  const staticMain = `<main style="max-width:760px;margin:0 auto;padding:24px 16px;font-family:system-ui,sans-serif;line-height:1.7"><h1>${r.h1}</h1>${nav}${r.body}${faqHtml}</main>`
  html = html.replace('<div id="root"></div>', `<div id="root">${staticMain}</div>`)
  html = html.replace(
    '</head>',
    `<script type="application/ld+json">${JSON.stringify(faqLd)}</script></head>`,
  )

  const out =
    r.path === '/' ? join(dist, 'index.html') : join(dist, r.path.slice(1), 'index.html')
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
  console.log('prerendered', r.path)
}

// Refresh lastmod for the five tool routes and expose /sitemap.xml as a copy
// of sitemap-0.xml (the URL search engines try first).
let sitemap = readFileSync(join(dist, 'sitemap-0.xml'), 'utf8')
for (const r of routes) {
  const loc = SITE + r.path
  const re = new RegExp(
    `(<loc>${loc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</loc>\\s*<lastmod>)[^<]*(</lastmod>)`,
  )
  sitemap = sitemap.replace(re, `$1${UPDATED}$2`)
}
writeFileSync(join(dist, 'sitemap-0.xml'), sitemap)
writeFileSync(join(dist, 'sitemap.xml'), sitemap)
console.log('sitemap updated')
