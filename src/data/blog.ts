import type { Locale } from '@/i18n'

export interface BlogPost {
  slug: string
  /** 发布日期 YYYY-MM-DD，必须与静态页 datePublished 一致；列表按此倒序，最新在最上面。 */
  date: string
  title: Record<Locale, string>
  description: Record<Locale, string>
  /** 有静态文章页的语言；缺省为五语全有。无译文的语言列表不展示该篇，绝不拿英文版冒充。 */
  langs?: readonly Locale[]
}

/**
 * 博客文章元数据。文章本体是 public/blog/{lang}/{slug}.html 的静态页
 * （构建时原样部署，便于各搜索引擎直接抓取正文）。
 * 展示时按 date 倒序（最新在最上面），同日保持此处顺序；只展示当前语言有译文的文章。
 */
export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: 'hex-to-rgba-transparency',
    date: '2026-12-28',
    langs: ['zh', 'en'],
    title: {
      en: 'HEX to RGBA: Add Transparency to Any Color (With Alpha Table)',
      zh: 'HEX 怎么加透明度？转 RGBA 和 8 位色值一次说清',
      ru: 'HEX to RGBA: Add Transparency to Any Color (With Alpha Table)',
      ja: 'HEX to RGBA: Add Transparency to Any Color (With Alpha Table)',
      ko: 'HEX to RGBA: Add Transparency to Any Color (With Alpha Table)',
    },
    description: {
      en: 'Turn #2563EB into rgba(37, 99, 235, 0.5) or #2563EB80 for overlays, badges and shadows. Alpha table, opacity trap, and contrast warning included.',
      zh: '红色 #E63946 做浅底角标、黑色遮罩、卡片阴影都要加透明度。RGBA 写法、透明度对照表、opacity 坑和安卓顺序提醒，一篇说清。',
      ru: 'Turn #2563EB into rgba(37, 99, 235, 0.5) or #2563EB80 for overlays, badges and shadows. Alpha table, opacity trap, and contrast warning included.',
      ja: 'Turn #2563EB into rgba(37, 99, 235, 0.5) or #2563EB80 for overlays, badges and shadows. Alpha table, opacity trap, and contrast warning included.',
      ko: 'Turn #2563EB into rgba(37, 99, 235, 0.5) or #2563EB80 for overlays, badges and shadows. Alpha table, opacity trap, and contrast warning included.',
    },
  },
  {
    slug: 'ppt-color-scheme-60-30-10',
    date: '2026-12-25',
    langs: ['zh', 'en'],
    title: {
      en: 'Why Your Slides Look Cheap: The 60-30-10 Color Rule in Practice',
      zh: 'PPT配色为什么显廉价？主色60、辅助30、点缀10实操',
      ru: 'Why Your Slides Look Cheap: The 60-30-10 Color Rule in Practice',
      ja: 'Why Your Slides Look Cheap: The 60-30-10 Color Rule in Practice',
      ko: 'Why Your Slides Look Cheap: The 60-30-10 Color Rule in Practice',
    },
    description: {
      en: 'Slides look cheap when every color fights for attention. Apply the 60-30-10 rule, generate a palette, and check text contrast before you present.',
      zh: 'PPT配色花哨显廉价，多半是颜色平均用力。用主色60%、辅助30%、点缀10%分配面积，投影前一步步改好。',
      ru: 'Slides look cheap when every color fights for attention. Apply the 60-30-10 rule, generate a palette, and check text contrast before you present.',
      ja: 'Slides look cheap when every color fights for attention. Apply the 60-30-10 rule, generate a palette, and check text contrast before you present.',
      ko: 'Slides look cheap when every color fights for attention. Apply the 60-30-10 rule, generate a palette, and check text contrast before you present.',
    },
  },
  {
    slug: 'css-gradient-text-button',
    date: '2026-12-25',
    langs: ['zh', 'en'],
    title: {
      en: 'CSS Gradient Text and Gradient Buttons: Copy-Paste Code',
      zh: 'CSS渐变文字和渐变按钮怎么做？代码复制就能用',
      ru: 'CSS Gradient Text and Gradient Buttons: Copy-Paste Code',
      ja: 'CSS Gradient Text and Gradient Buttons: Copy-Paste Code',
      ko: 'CSS Gradient Text and Gradient Buttons: Copy-Paste Code',
    },
    description: {
      en: 'Gradient text needs three declarations, gradient border buttons need a mask trick. Full copy-paste CSS with fallbacks, plus a generator to pick colors.',
      zh: 'CSS渐变文字三件套、渐变边框按钮、-webkit前缀与@supports兜底，一次讲清，代码复制就能用。',
      ru: 'Gradient text needs three declarations, gradient border buttons need a mask trick. Full copy-paste CSS with fallbacks, plus a generator to pick colors.',
      ja: 'Gradient text needs three declarations, gradient border buttons need a mask trick. Full copy-paste CSS with fallbacks, plus a generator to pick colors.',
      ko: 'Gradient text needs three declarations, gradient border buttons need a mask trick. Full copy-paste CSS with fallbacks, plus a generator to pick colors.',
    },
  },
  {
    slug: 'fix-text-contrast-4-5',
    date: '2026-12-25',
    langs: ['zh', 'en'],
    title: {
      en: 'Text Hard to Read? Fix Contrast to 4.5:1 Step by Step',
      zh: '网页文字看不清？对比度4.5:1一步步调到合格',
      ru: 'Text Hard to Read? Fix Contrast to 4.5:1 Step by Step',
      ja: 'Text Hard to Read? Fix Contrast to 4.5:1 Step by Step',
      ko: 'Text Hard to Read? Fix Contrast to 4.5:1 Step by Step',
    },
    description: {
      en: 'Light gray text, white text on bright buttons, and text over gradients fail contrast most often. Measure, adjust lightness only, and recheck to 4.5:1.',
      zh: '浅灰字、彩色按钮白字、渐变背景压字最容易看不清。实测翻车组合，只调明度一步步调到4.5:1合格。',
      ru: 'Light gray text, white text on bright buttons, and text over gradients fail contrast most often. Measure, adjust lightness only, and recheck to 4.5:1.',
      ja: 'Light gray text, white text on bright buttons, and text over gradients fail contrast most often. Measure, adjust lightness only, and recheck to 4.5:1.',
      ko: 'Light gray text, white text on bright buttons, and text over gradients fail contrast most often. Measure, adjust lightness only, and recheck to 4.5:1.',
    },
  },
  {
    slug: 'online-color-picker',
    date: '2026-10-11',
    title: {
      en: 'Free Online Color Picker — Get HEX, RGB & HSL Codes Instantly',
      zh: '在线取色器 — 免费拾取颜色并获取 HEX/RGB/HSL 色值',
      ru: 'Онлайн пипетка цвета — бесплатно подберите HEX, RGB и HSL',
      ja: '無料カラーピッカー — HEX・RGB・HSL をオンラインで即取得',
      ko: '무료 온라인 색상 선택기 — HEX·RGB·HSL 코드 즉시 추출',
    },
    description: {
      en: 'Pick any color from a picker wheel or your screen and instantly copy its HEX, RGB, and HSL codes — no signup needed.',
      zh: '取色盘选色或屏幕取色，一键复制 HEX、RGB、HSL 色值。无需注册、无需下载。',
      ru: 'Выбирайте цвет колесом или прямо с экрана и мгновенно копируйте коды HEX, RGB и HSL. Без регистрации.',
      ja: 'カラーホイールや画面からのスポイトで色を選び、HEX・RGB・HSL コードをワンクリックコピー。登録不要。',
      ko: '컬러 휠이나 화면 스포이드로 색을 고르고 HEX·RGB·HSL 코드를 원클릭 복사. 가입 없이 사용 가능.',
    },
  },
  {
    slug: 'color-palette-generator',
    date: '2026-10-11',
    title: {
      en: 'Color Palette Generator — Build Beautiful Color Schemes Online',
      zh: '配色方案生成器 — 一键生成好看的搭配色板',
      ru: 'Генератор цветовых палитр — красивые сочетания онлайн',
      ja: 'カラーパレット生成 — 美しい配色をオンラインで無料作成',
      ko: '색상 팔레트 생성기 — 예쁜 색 조합 온라인 무료 제작',
    },
    description: {
      en: 'Generate matching color palettes online: complementary, analogous, triadic, monochromatic and more — copy HEX codes in one click.',
      zh: '互补色、类似色、三角配色、单色系等八种配色类型，实时预览，一键复制 HEX 色值。',
      ru: 'Комплементарные, аналоговые, триадные и монохромные схемы с живым предпросмотром и копированием HEX.',
      ja: '補色・類似色・トライアド・モノクロームなど多彩な配色タイプをライブプレビュー、HEX をワンクリックコピー。',
      ko: '보색, 유사색, 트라이어드, 모노크로매틱 등 다양한 배색 유형을 라이브 미리보기로 만들고 HEX를 원클릭 복사.',
    },
  },
  {
    slug: 'css-gradient-generator',
    date: '2026-10-11',
    title: {
      en: 'CSS Gradient Generator — Linear, Radial & Conic Gradients Online',
      zh: 'CSS 渐变生成器 — 在线制作线性/径向/锥形渐变代码',
      ru: 'Генератор CSS градиентов — линейные, радиальные и конические',
      ja: 'CSS グラデーション生成 — リニア・放射状・円錐をオンラインで',
      ko: 'CSS 그라데이션 생성기 — 선형·원형·원추형 온라인 제작',
    },
    description: {
      en: 'Create CSS gradients online in seconds: linear, radial, and conic gradients with live preview and one-click copy of production-ready CSS.',
      zh: '在线调试线性、径向、锥形渐变，实时预览，一键复制可直接使用的 CSS 代码。',
      ru: 'Линейные, радиальные и конические градиенты с живым предпросмотром и копированием готового CSS.',
      ja: 'リニア・radial・conic をライブプレビューで調整し、本番レベルの CSS コードをワンクリックコピー。',
      ko: '선형, 원형(radial), 원추형(conic)을 라이브 미리보기로 조정하고 프로덕션급 CSS 코드를 원클릭 복사.',
    },
  },
  {
    slug: 'contrast-checker-wcag',
    date: '2026-10-11',
    title: {
      en: 'WCAG Contrast Checker — Test Color Accessibility (AA & AAA)',
      zh: '对比度检测 — WCAG 无障碍配色检查工具（AA/AAA）',
      ru: 'Проверка контраста WCAG — цветовая доступность AA и AAA',
      ja: 'コントラストチェッカー — WCAG アクセシビリティ(AA/AAA)をオンライン検証',
      ko: 'WCAG 대비 검사기 — 색상 접근성 AA·AAA 온라인 확인',
    },
    description: {
      en: 'Check text and background color contrast against WCAG 2.1 AA and AAA rules online, with instant suggestions for accessible alternatives.',
      zh: '在线检验文字与背景颜色是否满足 AA、AAA 无障碍标准，并给出最近的可达标替代色。',
      ru: 'Тест пары «текст/фон» на соответствие AA и AAA, расчёт коэффициента и подсказки доступных альтернатив.',
      ja: '文字と背景色が AA・AAA 基準を満たすかオンライン判定し、最寄りの合格色を提案します。',
      ko: '텍스트와 배경색이 AA·AAA 기준을 충족하는지 온라인 판정하고 가장 가까운 합격색을 제안.',
    },
  },
  {
    slug: 'hex-rgb-hsl-converter',
    date: '2026-10-11',
    title: {
      en: 'HEX to RGB & HSL Converter — Convert Any Color Code Online',
      zh: 'HEX/RGB/HSL 颜色转换 — 在线颜色代码互转工具',
      ru: 'Конвертер HEX, RGB и HSL — перевод цветов онлайн',
      ja: 'HEX・RGB・HSL 変換 — カラーコード変換ツール（無料オンライン）',
      ko: 'HEX RGB HSL 변환기 — 색상 코드 온라인 변환',
    },
    description: {
      en: 'Convert HEX to RGB, RGB to HSL, and every color code combination online — instantly, accurately, free.',
      zh: 'HEX 转 RGB、RGB 转 HSL 等任意格式互转，即时精确，支持 CSS 透明度语法和实时预览。',
      ru: 'HEX в RGB, RGB в HSL и любые комбинации — мгновенно, точно, бесплатно. CSS-синтаксис прозрачности.',
      ja: 'HEX から RGB、RGB から HSL など全組み合わせを即座に正確に変換。CSS アルファ記法対応。',
      ko: 'HEX·RGB·HSL 색상 코드 상호 즉시 변환, 모든 형식 동시 표시, CSS 코드 원클릭 복사.',
    },
  },
  {
    slug: 'website-color-schemes',
    date: '2026-10-11',
    title: {
      en: 'How to Choose Color Schemes for Websites (With Free Tools)',
      zh: '网页配色怎么选 — 网站配色方案实用指南',
      ru: 'Цветовые схемы для сайта — как выбрать палитру',
      ja: 'Web サイトの配色の決め方 — カラースキーム実践ガイド',
      ko: '웹사이트 배색 가이드 — 사이트 컬러 스킴 선택법',
    },
    description: {
      en: 'A practical guide to choosing website color schemes: pick a primary color, apply the 60-30-10 rule, build scales in HSL, and pass WCAG contrast.',
      zh: '从主色选择、60-30-10 法则、HSL 色阶搭建到 WCAG 对比度检验的完整流程。',
      ru: 'Базовый цвет, правило 60-30-10, шкалы в HSL и проверка WCAG контраста — с бесплатными инструментами.',
      ja: 'プライマリーカラー選定、60-30-10 ルール、HSL スケール構築、WCAG コントラスト検証まで。',
      ko: '60-30-10 법칙, 배색 스킴 선택 기준, 접근성 체크, 다크 모드까지 완벽 가이드.',
    },
  },
  {
    slug: 'brand-color-palette',
    date: '2026-10-11',
    title: {
      en: 'How to Build a Brand Color Palette That Sticks',
      zh: '品牌配色怎么定 — 打造让人记住的品牌色板',
      ru: 'Фирменные цвета бренда — как построить палитру',
      ja: 'ブランドカラーの決め方 — 記憶に残るブランドパレット',
      ko: '브랜드 컬러 팔레트 만들기 — 색상 시스템 구축 가이드',
    },
    description: {
      en: 'Build a memorable brand color palette: choose a primary, define functional colors, create 50-950 scales in HSL, and document everything.',
      zh: '品牌配色指南：如何确定品牌主色、定义功能色、用 HSL 搭建 50-950 色阶并沉淀文档。',
      ru: 'Выбрать основной цвет, определить функциональные цвета, построить шкалы 50-950 в HSL и задокументировать.',
      ja: 'プライマリー選定、ファンクショナルカラー定義、HSL での 50-950 スケール構築、ドキュメント化まで。',
      ko: '앵커 색 선택, 팔레트 확장, 실사용 규칙, 가이드라인 문서화까지 브랜드 팔레트 구축 가이드.',
    },
  },
  {
    slug: 'complementary-colors',
    date: '2026-10-11',
    title: {
      en: 'Complementary Colors Explained — Color Theory for Beginners',
      zh: '互补色是什么 — 零基础色彩理论入门',
      ru: 'Комплементарные цвета — теория цвета для новичков',
      ja: '補色とは — 初心者向け色彩理論の基礎',
      ko: '보색이란? — 색환의 반대색 찾기와 활용법',
    },
    description: {
      en: 'Learn what complementary colors are, why opposite hues create vibrancy, and how to use complementary schemes without clashing.',
      zh: '互补色是什么意思？为什么相对的色相会产生活力？如何把互补配色用在设计中而不显得刺眼？',
      ru: 'Что такое комплементарные цвета и как использовать их в дизайне без «вибрации».',
      ja: '補色とは何か、なぜ反対の色相が鮮やかさを生むのか、デザインで使う方法。',
      ko: '색환에서 반대색 찾는 법, 보색 조합 활용, 대비 조절 기술.',
    },
  },
  {
    slug: 'color-blind-friendly-design',
    date: '2026-10-11',
    title: {
      en: 'Color Blind Friendly Design — Accessible Color Choices That Work',
      zh: '色盲友好设计 — 让 8% 的用户也能看清你的界面',
      ru: 'Дизайн для дальтоников — доступные цвета, которые работают',
      ja: '色覚バリアフリーなデザイン — 8% のユーザーにも伝わる色選び',
      ko: '색약·색맹 친화적 디자인 — 접근성 배색 가이드',
    },
    description: {
      en: 'How to design for color vision deficiency: never rely on hue alone, keep luminance contrast, and pick colorblind-safe palettes.',
      zh: '色盲友好设计指南：不要只用色相传递信息、保持亮度对比、选择色盲安全配色。',
      ru: 'Не передавайте смысл только цветом, сохраняйте контраст яркости, выбирайте безопасные палитры.',
      ja: '色だけで情報を伝えない、明度コントラストを保つ、色覚安全なパレットを選ぶ。',
      ko: '색에만 의존하지 않는 UI, 명도 대비 유지, 색각 이상 사용자를 위한 배색 가이드.',
    },
  },
  {
    slug: 'color-trends-2026',
    date: '2026-10-11',
    title: {
      en: 'Color Trends 2026 — Palettes and Ideas for Your Next Project',
      zh: '2026 流行配色趋势 — 直接可用的色板与搭配思路',
      ru: 'Тренды цвета 2026 — палитры и идеи для вашего проекта',
      ja: '2026 カラートレンド — すぐ使えるパレットと配色アイデア',
      ko: '2026 컬러 트렌드 — 올해 주목할 배색과 색상 조합',
    },
    description: {
      en: 'Color trends for 2026: warm neutrals, deep digital violets, restorative greens, and gradient craft — with ready-to-use HEX palettes.',
      zh: '2026 年配色趋势：暖调中性色、深紫罗兰、疗愈系绿色、进阶渐变，附可直接使用的 HEX 色板。',
      ru: 'Тёплые нейтральные, глубокий цифровой фиолетовый, зелёный и крафт градиентов. Готовые HEX-палитры.',
      ja: 'ウォームニュートラル、深いデジタルバイオレット、リストラティブグリーン、進化したグラデーション。',
      ko: '디지털 라벤더와 웜 뉴트럴, 저채도 파스텔, 접근성 중심 배색, 그래디언트 회귀.',
    },
  },
] as const
