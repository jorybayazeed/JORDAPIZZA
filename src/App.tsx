import { useEffect, useState } from 'react'

type Text = readonly [string, string]
type Locale = 0 | 1
const pair = (en: string, ar: string): Text => [en, ar]
const email = 'jordapizza@outlook.com'
const contacts = [
  { icon: 'instagram', name: pair('Instagram', 'إنستغرام'), detail: pair('Photos & updates', 'صور وآخر الأخبار'), href: 'https://www.instagram.com/jorda_pizza318612518714?knvt=MTR1ZHN2Nnhod3Yzdw%3D%3D&utm_source=qr' },
  { icon: 'tiktok', name: pair('TikTok', 'تيك توك'), detail: pair('Short videos', 'مقاطع قصيرة'), href: 'https://www.tiktok.com/@jorda.pizza318612518714?_r=1&_t=ZS-9CfpQ8EwucG' },
  { icon: 'email', name: pair('Email us', 'راسلنا عبر البريد'), detail: pair(email, email), href: `mailto:${email}` },
] as const

const dough = pair('Gluten-free pizza dough (Schär Mix B)', 'عجينة بيتزا خالية من الغلوتين')
const mozzarella = pair('Mozzarella cheese', 'جبنة موزاريلا')
const tomatoes = pair('Cherry tomatoes', 'طماطم كرزية')
const milk = pair('Milk (from mozzarella).', 'الحليب (من جبنة الموزاريلا).')
const labels = pair('Other allergens must be verified from the ingredient labels.', 'يجب التحقق من الملصقات للتأكد من مسببات الحساسية الأخرى.')
const pizzas = [
  {
    id: 'pesto', number: '01', short: pair('Pesto', 'البيستو'), name: pair('Jorda Pesto', 'بيتزا البيستو'),
    description: pair('A delicious combination of aromatic pesto sauce, creamy mozzarella, and fresh cherry tomatoes on our gluten-free pizza base.', 'مزيج شهي من صلصة البيستو العطرية، وجبنة الموزاريلا الكريمية، والطماطم الكرزية الطازجة، على عجينتنا الخالية من الغلوتين.'),
    ingredients: [dough, pair('Pesto sauce', 'صلصة البيستو'), mozzarella, tomatoes],
    allergens: [milk, pair('Nuts may be present in pesto, depending on the product ingredients.', 'قد تحتوي صلصة البيستو على المكسرات، حسب مكوناتها.'), labels],
    aspect: '1069 / 640', surface: 'bg-[#eae8dc]',
  },
  {
    id: 'margherita', number: '02', short: pair('Margherita', 'المارغريتا'), name: pair('Jorda Margherita', 'بيتزا المارغريتا'),
    description: pair('A classic-inspired pizza with rich tomato sauce, creamy mozzarella, fresh cherry tomatoes, and fragrant fresh basil leaves.', 'نكهة كلاسيكية تجمع بين صلصة الطماطم الغنية، وجبنة الموزاريلا الكريمية، والطماطم الكرزية الطازجة، وأوراق الريحان العطري.'),
    ingredients: [dough, pair('Tomato sauce', 'صلصة الطماطم'), mozzarella, tomatoes, pair('Fresh basil leaves', 'أوراق ريحان طازجة')],
    allergens: [milk, labels], aspect: '784 / 639', surface: 'bg-[#f1e6db]',
  },
] as const
type Pizza = typeof pizzas[number]

const fulfillment = [
  {
    title: pair('Pickup in Jeddah', 'الاستلام من موقعنا في جدة'),
    status: pair('Available now', 'متاح الآن'),
    description: pair('Pick up your pizza directly from our location. Pizzas are made fresh to order, so please arrange pickup at least two hours in advance.', 'يمكنك استلام البيتزا مباشرةً من موقعنا. نحضّر كل بيتزا طازجة عند الطلب، لذا يرجى تنسيق الاستلام قبل ساعتين على الأقل.'),
  },
  {
    title: pair('Delivery via Jahez', 'التوصيل عبر تطبيق جاهز'),
    status: pair('Coming soon', 'قريباً'),
    description: pair('Delivery is not available yet. Look for JORDA PIZZA on the Jahez app when we launch.', 'التوصيل غير متاح حالياً. ستجدون جوردَا بيتزا على تطبيق جاهز عند إطلاق الخدمة.'),
  },
]
const sauces = [
  pair('Heinz Ketchup', 'كاتشب هاينز'),
  pair('Garlic Mayonnaise', 'مايونيز بالثوم'),
]
const nav = [
  ['story', pair('Our Story', 'قصة جوردَا')],
  ['menu', pair('Our Pizzas', 'قائمة البيتزا')],
  ['allergens', pair('Allergens', 'مسببات الحساسية')],
  ['order', pair('Pickup & Delivery', 'الاستلام والتوصيل')],
] as const

const wrap = 'mx-auto w-full max-w-[1440px] px-5 sm:px-9 lg:px-[5.55%]'
const eyebrow = 'text-sm font-semibold uppercase tracking-[.17em] text-tomato'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 px-5 py-3 text-sm font-semibold transition-colors'

function Copy({ text, locale, className }: { text: Text; locale: Locale; className?: string }) {
  return <span className={className} lang={locale ? 'ar' : 'en'} dir={locale ? 'rtl' : 'ltr'}>{text[locale]}</span>
}

function languageHref(locale: Locale) {
  const url = new URL(window.location.href)
  if (locale) url.searchParams.set('lang', 'ar')
  else url.searchParams.delete('lang')
  return `${url.pathname}${url.search}${url.hash}`
}

function Arrow({ className = '', down = false }: { className?: string; down?: boolean }) {
  return <svg aria-hidden="true" className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {down ? <path d="M12 4v15m-5-5 5 5 5-5" /> : <path d="M4 12h15m-5-5 5 5-5 5" />}
  </svg>
}

function ContactIcon({ icon }: { icon: typeof contacts[number]['icon'] }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
    {icon === 'instagram' ? <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.4" cy="6.7" r=".85" fill="currentColor" stroke="none" /></> :
      icon === 'tiktok' ? <path fill="currentColor" stroke="none" d="M15.1 2.8h2.75a5.27 5.27 0 0 0 4.1 4.08v2.82a8 8 0 0 1-4.1-1.55v6.87a5.66 5.66 0 1 1-5.67-5.66c.29 0 .57.02.85.06v2.88a2.82 2.82 0 1 0 2.07 2.72V2.8Z" /> :
        <><rect x="2.75" y="5" width="18.5" height="14" rx="2" /><path d="m3.5 6.5 7.25 6.02a2 2 0 0 0 2.5 0L20.5 6.5" /></>}
  </svg>
}

function Footer({ locale }: { locale: Locale }) {
  return <footer id="contact" aria-labelledby="contact-title" className="scroll-mt-6 bg-[#292921] text-paper">
    <div className={`${wrap} grid gap-7 py-11 sm:py-14 xl:grid-cols-[.85fr_2.15fr] xl:items-center xl:gap-12`}>
      <div>
        <div className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[.16em] text-[#e9af96]">
          <span aria-hidden="true" className="h-px w-6 bg-current" />
          <Copy text={pair('Contact', 'التواصل')} locale={locale} />
        </div>
        <h2 id="contact-title" className="mt-2 text-5xl leading-[1.05] font-semibold sm:text-6xl [&_[lang=ar]]:text-[.68em] [&_[lang=en]]:font-editorial"><Copy text={pair('Get in touch.', 'تواصل معنا.')} locale={locale} /></h2>
        <p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-[#dad5c7]"><Copy text={pair('Questions about pickup? Write to us or find Jorda on social.', 'لديك سؤال عن الاستلام؟ راسلنا أو تابع جوردَا على منصات التواصل.')} locale={locale} /></p>
      </div>
      <ul className="grid min-w-0 gap-2.5 md:grid-cols-3 md:gap-3">
        {contacts.map(({ icon, name, detail, href }) => <li key={icon} className="min-w-0">
          <a href={href} className="group grid h-full min-h-18 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 border border-[#686455] bg-[#333229] p-3.5 transition-colors hover:border-[#e9af96] hover:bg-[#3e3a2e] focus-visible:outline-paper sm:p-4 md:grid-cols-[minmax(0,1fr)_auto] md:gap-y-4">
            <span className="grid size-10 place-items-center rounded-full border border-[#8e7b67] text-[#edb79e] transition-colors group-hover:border-[#edb79e] md:col-start-1 md:row-start-1"><ContactIcon icon={icon} /></span>
            <span className="min-w-0 md:col-span-2 md:col-start-1 md:row-start-2">
              <Copy text={name} locale={locale} className="block text-base font-semibold" />
              {icon === 'email' ? <bdi className="mt-0.5 block text-sm text-[#e0dbcf] [overflow-wrap:anywhere]">{detail[locale]}</bdi> :
                <Copy text={detail} locale={locale} className="mt-0.5 block text-sm text-[#e0dbcf]" />}
            </span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 text-[#edb79e] md:col-start-2 md:row-start-1 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M9 6h9v9" /></svg>
          </a>
        </li>)}
      </ul>
    </div>
    <div className="border-t border-[#565347]">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 py-4`}>
        <div className="flex flex-wrap items-center gap-x-4">
          <a href="#top" className="inline-flex min-h-11 items-center text-2xl font-semibold [&_[lang=en]]:font-editorial [&_[lang=en]]:tracking-wide"><Copy text={pair('JORDA PIZZA', 'جوردَا بيتزا')} locale={locale} /></a>
          <Copy text={pair('Jeddah, Saudi Arabia', 'جدة، المملكة العربية السعودية')} locale={locale} className="text-sm text-[#dad5c7]" />
        </div>
        <a href="#top" className="inline-flex min-h-11 items-center gap-2 text-sm underline-offset-4 hover:underline"><Copy text={pair('Back to top', 'العودة للأعلى')} locale={locale} /><Arrow down className="rotate-180" /></a>
      </div>
    </div>
  </footer>
}

function Emblem() {
  return <svg aria-hidden="true" width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="32" cy="32" r="30" /><circle cx="32" cy="32" r="25" opacity=".6" />
    <path d="M24 46c7-10 12-19 14-31M30 38c-7-1-10-6-10-11 6 1 10 5 10 11Zm5-9c-6-2-8-6-7-11 5 2 8 6 7 11Zm-2 7c7 0 11-4 12-9-6 0-10 3-12 9Zm-5 8c7 0 11-3 13-8" />
  </svg>
}

function Photo({ pizza, locale, className = '', hero = false }: { pizza: Pizza; locale: Locale; className?: string; hero?: boolean }) {
  const [failed, setFailed] = useState(false)
  return <div className={className} style={{ aspectRatio: pizza.aspect }}>
    {failed ? <div className="grid h-full place-items-center border border-line bg-paper p-3 text-center text-sm text-muted">
      <Copy text={pair(`${pizza.name[0]} photo unavailable`, `صورة ${pizza.name[1]} غير متوفرة`)} locale={locale} />
    </div> : <img src={`${import.meta.env.BASE_URL}images/${pizza.id}.webp`} alt={pizza.name[locale]} loading={hero ? 'eager' : 'lazy'} fetchPriority={hero && pizza.id === 'pesto' ? 'high' : undefined} decoding={hero ? 'auto' : 'async'} onError={() => setFailed(true)} className="block h-full w-full object-contain" />}
  </div>
}

function SectionHeading({ number, label, title, locale }: { number: string; label: Text; title: Text; locale: Locale }) {
  return <div>
    <div className={`${eyebrow} flex items-center gap-3`}><span dir="ltr">{number} /</span><Copy text={label} locale={locale} /></div>
    <h2 className="mt-4 text-[clamp(2.55rem,5.65vw,5.5rem)] leading-[.94] font-semibold [&_[lang=en]]:font-editorial [&_[lang=ar]]:text-[.69em] [&_[lang=ar]]:leading-[1.22]"><Copy text={title} locale={locale} /></h2>
  </div>
}

function ProductCard({ pizza, locale }: { pizza: Pizza; locale: Locale }) {
  return <article className="group min-w-0">
    <div className={`relative grid aspect-[1.48] place-items-center overflow-hidden ${pizza.surface}`}>
      <span dir="ltr" className="absolute start-5 top-5 text-sm font-semibold tracking-[.15em] text-olive">/ {pizza.number}</span>
      <Photo pizza={pizza} locale={locale} className={`${pizza.id === 'pesto' ? 'w-[75%]' : 'w-[62%]'} drop-shadow-[0_13px_13px_rgba(61,38,15,.2)] transition-transform duration-500 group-hover:scale-[1.035]`} />
    </div>
    <div className="border-b border-line pb-6 pt-5">
      <h3 className="text-4xl font-semibold leading-none sm:text-5xl [&_[lang=en]]:font-editorial [&_[lang=ar]]:text-[.72em]"><Copy text={pizza.name} locale={locale} /></h3>
      <p className="mt-4 max-w-xl leading-relaxed"><Copy text={pizza.description} locale={locale} /></p>
    </div>
    <details className="border-b border-line">
      <summary className="group/detail flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-2 font-medium text-olive [&::-webkit-details-marker]:hidden">
        <Copy text={pair('Ingredients & potential allergens', 'المكونات ومسببات الحساسية المحتملة')} locale={locale} className="text-sm" />
        <span aria-hidden="true" className="text-xl transition-transform group-open/detail:rotate-45">+</span>
      </summary>
      <div className="grid gap-5 pb-6 text-sm leading-relaxed">
        {[[pair('Ingredients', 'المكونات'), pizza.ingredients], [pair('Potential allergens', 'مسببات الحساسية المحتملة'), pizza.allergens]].map(([title, items], i) => (
          <div key={i}>
            <Copy text={title as Text} locale={locale} className="font-semibold" />
            <ul className="mt-2 list-disc space-y-2 ps-5">{(items as readonly Text[]).map((item) => <li key={item[0]}><Copy text={item} locale={locale} /></li>)}</ul>
          </div>
        ))}
      </div>
    </details>
  </article>
}

export default function App() {
  const [locale] = useState<Locale>(() => new URLSearchParams(window.location.search).get('lang') === 'ar' ? 1 : 0)
  const [mobileNav, setMobileNav] = useState(false)
  useEffect(() => {
    document.documentElement.lang = locale ? 'ar' : 'en'
    document.documentElement.dir = locale ? 'rtl' : 'ltr'
    document.title = locale ? 'جوردَا بيتزا — بيتزا خالية من الغلوتين في جدة' : 'JORDA PIZZA — Artisan Gluten-Free Pizza in Jeddah'
  }, [locale])

  return <>
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-3 focus:top-3 focus:z-30 focus:bg-paper focus:p-3"><Copy text={pair('Skip to content', 'تخطّ إلى المحتوى')} locale={locale} /></a>
    <header id="top" className="border-b border-line">
      <div className={`${wrap} flex min-h-[83px] items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr]`}>
        <a href="#top" className="flex min-h-11 w-fit items-center" aria-label={locale ? 'جوردَا بيتزا — الرئيسية' : 'Jorda Pizza home'}>
          <img src={`${import.meta.env.BASE_URL}images/jorda-wordmark.webp`} alt="" width="106" height="40" onError={(event) => { event.currentTarget.hidden = true; event.currentTarget.nextElementSibling?.removeAttribute('hidden') }} />
          <span hidden className="font-editorial text-2xl font-bold text-tomato">JORDA PIZZA</span>
        </a>
        <nav aria-label={locale ? 'القائمة الرئيسية' : 'Main navigation'} className="hidden items-center gap-7 lg:flex xl:gap-9">
          {nav.map(([id, title]) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center text-sm font-medium hover:text-tomato"><Copy text={title} locale={locale} /></a>)}
        </nav>
        <div className="flex items-center justify-end gap-2.5 sm:gap-5">
          <a href={languageHref(locale ? 0 : 1)} hrefLang={locale ? 'en' : 'ar'} lang={locale ? 'en' : 'ar'} className="inline-flex min-h-11 items-center justify-center border border-line px-3 text-sm font-semibold text-olive transition-colors hover:border-olive hover:bg-olive hover:text-paper">
            {locale ? 'English' : 'العربية'}
          </a>
          <button type="button" onClick={() => setMobileNav(!mobileNav)} aria-label={mobileNav ? (locale ? 'إغلاق القائمة' : 'Close menu') : (locale ? 'فتح القائمة' : 'Open menu')} aria-expanded={mobileNav} aria-controls="mobile-nav" className="grid size-11 cursor-pointer place-items-center border border-line text-olive lg:hidden">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.5">{mobileNav ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>
          </button>
        </div>
      </div>
      <nav id="mobile-nav" hidden={!mobileNav} aria-label={locale ? 'قائمة التنقل' : 'Mobile navigation'} className={`${wrap} border-t border-line py-2 lg:hidden`}>
        {nav.map(([id, title]) => <a key={id} href={`#${id}`} onClick={() => setMobileNav(false)} className="flex min-h-11 items-center border-b border-line hover:text-tomato"><Copy text={title} locale={locale} /></a>)}
      </nav>
    </header>

    <main id="main">
      <section aria-labelledby="hero-title" className={`${wrap} grid items-center gap-5 pb-6 pt-11 md:min-h-[605px] md:grid-cols-[1fr_1.02fr] md:gap-0 md:py-10 lg:gap-4`}>
        <div className="relative z-10">
          <div className={`${eyebrow} flex items-center gap-3`}><span aria-hidden="true" className="h-px w-8 bg-tomato" /><Copy text={pair('Artisan Pizza · Jeddah, Saudi Arabia', 'بيتزا حرفية · جدة، المملكة العربية السعودية')} locale={locale} /></div>
          <h1 id="hero-title" className="mt-6 font-semibold">
            {locale === 0 ? <span lang="en" className="block font-editorial text-[clamp(3.55rem,6.1vw,6.15rem)] leading-[.85] tracking-[-.053em]">A Different Kind<br className="hidden min-[400px]:block" /> of Pizza.<em className="mt-2 block text-[.76em] leading-[.98] font-medium tracking-[-.043em] text-olive">Naturally Gluten-Free.</em></span> :
              <span lang="ar" className="block text-[clamp(2.6rem,5vw,5rem)] leading-[1.13]">بيتزا مختلفة... <span className="block text-olive">بطعم يستحق التجربة.</span></span>}
          </h1>
          <p className="mt-6 max-w-[25rem] text-base leading-relaxed"><Copy text={pair('Artisan gluten-free pizza, freshly prepared with carefully selected ingredients.', 'بيتزا محضّرة بعناية، بمكونات مختارة وعجينة خالية من الغلوتين.')} locale={locale} /></p>
          <a href="#menu" className={`${button} mt-7 w-fit flex-wrap gap-x-2.5 gap-y-1 bg-olive text-paper hover:bg-ink sm:px-5`}>
            <Copy text={pair('Explore Our Pizzas', 'اكتشف البيتزا')} locale={locale} />
            <Arrow down className="ms-1" />
          </a>
        </div>
        <div dir="ltr" className="relative isolate mx-auto aspect-[1.14] w-full max-w-[620px] select-none">
          <div aria-hidden="true" className="absolute left-[12%] top-[4%] aspect-square w-[78%] rounded-full border border-[#ded4c2]" />
          <div aria-hidden="true" className="absolute left-[16%] top-[8.5%] aspect-square w-[70%] rounded-full border border-dashed border-[#ddd3c0]" />
          <span aria-hidden="true" className="absolute left-[15%] top-[30%] text-xl leading-none text-tomato">+</span>
          <span aria-hidden="true" className="absolute bottom-[15%] right-[19%] text-lg leading-none text-tomato">+</span>
          <Photo pizza={pizzas[0]} locale={locale} hero className="absolute right-0 top-[15%] w-[77%] drop-shadow-[0_16px_13px_rgba(56,32,15,.21)]" />
          <Photo pizza={pizzas[1]} locale={locale} hero className="absolute bottom-[5%] left-[2%] w-[57%] drop-shadow-[0_16px_13px_rgba(56,32,15,.24)]" />
          <div className="absolute right-[1%] top-[7%] flex items-center gap-2 text-sm font-semibold text-olive"><span aria-hidden="true" className="h-px w-6 bg-olive/50" /><span>01 / <Copy text={pizzas[0].short} locale={locale} /></span></div>
          <div className="absolute bottom-[5%] right-[2%] flex items-center gap-2 text-sm font-semibold text-tomato"><span aria-hidden="true" className="h-px w-6 bg-tomato/50" /><span>02 / <Copy text={pizzas[1].short} locale={locale} /></span></div>
        </div>
      </section>

      <div className="border-y border-line bg-[#f0eadf]">
        <div className={`${wrap} grid grid-cols-3 items-center divide-x divide-line py-3.5 text-center rtl:divide-x-reverse sm:py-4`}>
          {[pair('Gluten-Free Dough', 'عجينة خالية من الغلوتين'), pair('Made Fresh to Order', 'تُحضّر طازجة عند الطلب'), pair('Made in Jeddah', 'صُنعت في جدة')].map(text => (
            <div key={text[0]} className="px-1 text-sm font-semibold text-olive sm:flex sm:items-center sm:justify-center sm:gap-3 lg:px-3">
              <span aria-hidden="true" className="mx-auto mb-1 block size-1.5 rotate-45 bg-tomato sm:m-0" />
              <Copy text={text} locale={locale} />
            </div>
          ))}
        </div>
      </div>

      <section id="story" className={`${wrap} grid scroll-mt-6 gap-7 py-16 sm:py-22 md:grid-cols-[1fr_1fr] md:items-center lg:grid-cols-[1fr_1.1fr_auto] lg:gap-12`}>
        <SectionHeading number="01" label={nav[0][1]} title={pair('Simply, Jorda.', 'جوردَا، بكل بساطة.')} locale={locale} />
        <p className="max-w-lg text-base leading-relaxed"><Copy text={pair('JORDA began with a simple idea: gluten-free pizza should be worth looking forward to. From our kitchen in Jeddah, we keep the menu small, choose our ingredients carefully, and make every pizza fresh to order.', 'بدأت جوردَا بفكرة بسيطة: أن تكون البيتزا الخالية من الغلوتين جديرة بالانتظار. من مطبخنا في جدة، نُبقي قائمتنا صغيرة، ونختار مكوناتنا بعناية، ونحضّر كل بيتزا طازجة عند الطلب.')} locale={locale} /></p>
        <div className="hidden text-tomato lg:block"><Emblem /></div>
      </section>

      <section id="menu" className={`${wrap} scroll-mt-6 pb-16 sm:pb-22`}>
        <div className="border-t border-line pt-12">
          <SectionHeading number="02" label={nav[1][1]} title={pair('The Pizza Menu', 'قائمة البيتزا')} locale={locale} />
          <div className="mt-8 grid gap-10 md:grid-cols-2 lg:gap-10">
            {pizzas.map(pizza => <ProductCard key={pizza.id} pizza={pizza} locale={locale} />)}
          </div>
        </div>
        <aside id="allergens" aria-labelledby="allergens-title" className="mt-9 grid scroll-mt-6 gap-3 border-s-2 border-tomato bg-[#efe9dc] p-5 sm:p-7 lg:grid-cols-[.7fr_1.3fr] lg:gap-7">
          <h2 id="allergens-title"><Copy text={pair('Ingredients & Allergens', 'المكونات ومسببات الحساسية')} locale={locale} className="text-lg font-semibold text-tomato" /></h2>
          <p className="leading-relaxed"><Copy text={pair('Please inform us of any food allergies before placing your order. While our pizza dough is made with a gluten-free flour mix, we cannot guarantee the absence of cross-contact unless verified.', 'يرجى إبلاغنا بأي حساسية غذائية قبل تقديم الطلب. نستخدم خليط دقيق مخصصاً للعجين الخالي من الغلوتين، ولكن لا يمكن ضمان عدم حدوث تلامس تبادلي إلا بعد التحقق من إجراءات التحضير.')} locale={locale} /></p>
        </aside>
      </section>

      <section id="order" className="scroll-mt-6 bg-[#e9e8dc] py-14 sm:py-20">
        <div className={`${wrap} grid gap-x-16 gap-y-8 md:grid-cols-[.9fr_1.1fr]`}>
          <SectionHeading number="03" label={nav[3][1]} title={pair('From Our Kitchen', 'من مطبخنا')} locale={locale} />
          <ul className="border-t border-line">
            {fulfillment.map(({ title, status, description }, index) => (
              <li key={title[0]} className="border-b border-line py-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-lg font-semibold"><Copy text={title} locale={locale} /></h3>
                  <Copy text={status} locale={locale} className={`border px-2 py-0.5 text-xs font-semibold ${index ? 'border-tomato/50 text-tomato' : 'border-olive/50 text-olive'}`} />
                </div>
                <p className="mt-2 leading-relaxed text-muted"><Copy text={description} locale={locale} /></p>
                {index === 0 && <a href="#contact" className="inline-flex min-h-11 items-center text-sm font-semibold text-olive underline underline-offset-4"><Copy text={pair('Contact us for pickup details', 'تواصل معنا لتفاصيل الاستلام')} locale={locale} /></a>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="sauces" className={`${wrap} grid gap-x-16 gap-y-7 py-14 sm:py-20 md:grid-cols-[.9fr_1.1fr]`}>
        <div>
          <SectionHeading number="04" label={pair('Optional Sauces', 'الإضافات الاختيارية')} title={pair('A Little Extra', 'لمسة إضافية')} locale={locale} />
          <p className="mt-4 max-w-sm leading-relaxed"><Copy text={pair('Sauces are available as optional extras.', 'الصوصات إضافات اختيارية.')} locale={locale} /></p>
        </div>
        <ul className="self-center border-t border-line">{sauces.map(sauce => (
          <li key={sauce[0]} className="border-b border-line py-4">
            <Copy text={sauce} locale={locale} className="text-lg font-semibold" />
          </li>
        ))}</ul>
      </section>
    </main>

    <Footer locale={locale} />
  </>
}
