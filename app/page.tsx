import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarCheck,
  Check,
  ChevronDown,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  PencilRuler,
  PenLine,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { BookingForm } from '@/components/booking-form';

const emailHref =
  'mailto:ethanhuynh365@gmail.com?subject=Free%2015-minute%20website%20call';

const services = [
  {
    icon: Rocket,
    title: 'New websites',
    copy: 'A custom site built around what your customers need to see and do — not a recycled template.',
    tag: 'Design + build',
  },
  {
    icon: Palette,
    title: 'Site redesigns',
    copy: 'A sharper structure, a better first impression, and a clear next step for an older site.',
    tag: 'Refresh',
  },
  {
    icon: PencilRuler,
    title: 'No-code editing',
    copy: 'Change your own text, photos, and hours without touching code or calling a developer.',
    tag: 'Handoff',
  },
  {
    icon: Wrench,
    title: 'Maintenance',
    copy: 'Small updates, troubleshooting, speed fixes, and general upkeep so your site keeps working.',
    tag: 'Support',
  },
  {
    icon: MapPin,
    title: 'Local essentials',
    copy: 'Booking, contact forms, maps, reviews, social links, and the search setup customers expect.',
    tag: 'Integrations',
  },
  {
    icon: PenLine,
    title: 'Content writing',
    copy: 'Clear, human copy for your homepage and services — written so people know why they should call.',
    tag: 'Words',
  },
];

const work = [
  {
    label: 'LIVE CLIENT SITE',
    industry: 'Nail salon · Palestine, TX',
    name: "Kim's Nail & Spa",
    href: 'https://kimsnailspapalestinecom.com',
    external: true,
    className: 'work-kims',
    nav: 'SERVICES · GALLERY · CONTACT',
    brand: "KIM'S NAIL & SPA",
    eyebrow: 'PALESTINE, TX',
    headline: (
      <>
        Beautifully
        <br />
        done nails.
      </>
    ),
    cta: 'CALL TO BOOK',
    mark: 'K',
  },
  {
    label: 'DESIGN CONCEPT',
    industry: 'Restaurant · Oak Cliff',
    name: 'Ember Kitchen',
    href: '/prototypes/ember-kitchen',
    external: false,
    className: 'work-ember',
    nav: 'MENU · STORY · VISIT',
    brand: 'EMBER / KITCHEN',
    eyebrow: 'OPEN DAILY / OAK CLIFF',
    headline: (
      <>
        Comfort food.
        <br />
        Done properly.
      </>
    ),
    cta: "VIEW TODAY'S MENU",
    mark: 'E',
  },
  {
    label: 'DESIGN CONCEPT',
    industry: 'Home services · DFW',
    name: 'Northstar Services',
    href: '/prototypes/northstar-services',
    external: false,
    className: 'work-northstar',
    nav: 'SERVICES · REVIEWS · CONTACT',
    brand: 'NORTHSTAR',
    eyebrow: 'DFW HOME SERVICES',
    headline: (
      <>
        Good work.
        <br />
        No runaround.
      </>
    ),
    cta: 'REQUEST A QUOTE',
    mark: 'N',
  },
];

const steps = [
  {
    number: '01',
    title: 'Listen',
    copy: 'A quick call about your business, your customers, and what the site actually needs to do.',
  },
  {
    number: '02',
    title: 'Plan',
    copy: 'You get a clear scope, a flat quote, and a direction to approve before anything gets built.',
  },
  {
    number: '03',
    title: 'Build',
    copy: 'I design and build a fast, mobile-ready site with the booking and contact tools you need.',
  },
  {
    number: '04',
    title: 'Launch',
    copy: 'Final checks, handoff, and a walkthrough so you can update it yourself. Support included.',
  },
];

const pricing = [
  {
    eyebrow: 'WEBSITE LAUNCH',
    price: '$100+',
    cadence: 'ONE TIME',
    description:
      'A focused, responsive website shaped around your business and the actions you want visitors to take.',
    features: [
      'Custom page direction',
      'Mobile + desktop build',
      'Domain connection',
      'Foundational SEO',
    ],
    featured: true,
  },
  {
    eyebrow: 'SITE CARE',
    price: '$25',
    cadence: '/ MONTH',
    description:
      'Ongoing help after the included six-month support window, for businesses that want their site looked after.',
    features: [
      'Small content changes',
      'Routine site checks',
      'Hosting + SSL oversight',
      'Email support',
    ],
  },
  {
    eyebrow: 'SEARCH GROWTH',
    price: '$75+',
    cadence: '/ MONTH',
    description:
      'A steady program for improving how your website is understood, discovered, and measured over time.',
    features: [
      'On-page SEO improvements',
      'Search opportunity review',
      'Traffic check-in',
      'Monthly priorities',
    ],
  },
  {
    eyebrow: 'CONTENT STARTER PACK',
    price: '$95',
    cadence: 'ONE TIME',
    description:
      'A concise writing pass that gives your most important page a clearer message and a stronger next step.',
    features: [
      'Homepage message review',
      'Service copy polish',
      'Call-to-action writing',
      'One revision round',
    ],
  },
];

const faqs = [
  {
    q: 'How long does a website take?',
    a: 'Most small business sites take about two weeks from approved direction to launch. If you need something sooner, tell me on the call and we will look at what is possible.',
  },
  {
    q: 'What do you need from me?',
    a: 'Your logo if you have one, a few photos, and the basics: services, hours, service area, and how you want people to contact you. If you do not have everything, I will help fill the gaps and write a first draft of the copy.',
  },
  {
    q: 'Can I update the site myself?',
    a: 'Yes. Every site is handed off with a simple editor and a short walkthrough. If you would rather not touch it, the care plan covers small changes for you.',
  },
  {
    q: 'Do you only work in Dallas–Fort Worth?',
    a: 'I am based in DFW, but most of the work happens online. I work with small businesses anywhere in the U.S. — being local just makes meetings easy.',
  },
  {
    q: 'What happens after the six months of support?',
    a: 'Nothing breaks and nothing auto-charges. You can keep managing the site yourself, or continue with the $25/month care plan if you want a hand.',
  },
  {
    q: 'Why are your prices lower than an agency?',
    a: 'Because you are working with one person, not a team with a sales department. You still get a custom-built site — just without the agency markup.',
  },
  {
    q: 'Do you offer payment plans?',
    a: 'Yes. Website projects can be split into scheduled payments. We will set something comfortable up on the free call.',
  },
];

function WorkPreview({ item }: { item: (typeof work)[number] }) {
  return (
    <div className={`work-preview ${item.className}`}>
      <div className="pv-rail" aria-hidden="true">
        {item.label}
      </div>
      <div className="pv-nav">
        <b>{item.brand}</b>
        <span>{item.nav}</span>
      </div>
      <div className="pv-body">
        <small>{item.eyebrow}</small>
        <strong>{item.headline}</strong>
        <span className="pv-cta">{item.cta}</span>
      </div>
      <div className="pv-mark" aria-hidden="true">
        {item.mark}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="shell">
          <nav className="nav" aria-label="Main navigation">
            <a className="brand" href="#top" aria-label="HDD — Huynh Digital DFW home">
              <Image src="/hdd-logo.png" alt="" width={1050} height={475} priority />
            </a>

            <div className="nav-links">
              <a href="#work">Work</a>
              <a href="#services">Services</a>
              <a href="#pricing">Pricing</a>
              <a href="#faq">FAQ</a>
            </div>

            <div className="nav-actions">
              <span className="nav-status">
                <span className="dot" /> 2 spots open this month
              </span>
              <a className="btn btn-coral" href="#book">
                <CalendarCheck aria-hidden="true" />
                Book a call<span className="long">&nbsp;— it&rsquo;s free</span>
              </a>
            </div>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="shell hero-inner">
            <div className="hero-copy">
              <span className="chip">
                <Sparkles aria-hidden="true" />
                Hey, I&rsquo;m Ethan — your DFW website guy
              </span>

              <h1 className="display">
                Websites that make <span className="hl">your phone ring.</span>
              </h1>

              <p className="hero-sub">
                Custom websites for Dallas–Fort Worth small businesses — designed
                to make you look established and make it <strong>one tap</strong> to
                call, book, or buy. Flat-rate quotes, live in about two weeks, with
                six months of support included.
              </p>

              <div className="hero-actions">
                <a className="btn btn-primary" href="#book">
                  <CalendarCheck aria-hidden="true" />
                  Book a free 15-min call
                </a>
                <a className="btn btn-ghost" href="#work">
                  See real work
                  <ArrowRight aria-hidden="true" />
                </a>
              </div>

              <ul className="hero-trust">
                <li>
                  <Check aria-hidden="true" /> Flat-rate quotes
                </li>
                <li>
                  <Check aria-hidden="true" /> Live in ~2 weeks
                </li>
                <li>
                  <Check aria-hidden="true" /> 6 months support
                </li>
              </ul>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="float-card float-inquiry">
                <span className="float-ic">
                  <CalendarCheck />
                </span>
                <div>
                  <b>New booking</b>
                  <small>Saturday · 7:00 PM</small>
                </div>
              </div>

              <div className="mock-browser">
                <div className="mock-chrome">
                  <i />
                  <i />
                  <i />
                  <span className="mock-url">rosasbakehouse.com</span>
                </div>
                <div className="mock-view">
                  <div className="mock-nav">
                    <b>ROSA&rsquo;S BAKEHOUSE</b>
                    <span>MENU · STORY · ORDER</span>
                  </div>
                  <div className="mock-stage">
                    <small>FRESHLY BAKED / OAK CLIFF</small>
                    <strong>
                      Hot bread.
                      <br />
                      Happy people.
                    </strong>
                    <span className="mock-btn">ORDER AHEAD</span>
                  </div>
                  <div className="mock-strip">
                    <span>MON–SAT · 7–2</span>
                    <span>OAK CLIFF, TX</span>
                    <span>ORDER ONLINE</span>
                  </div>
                </div>
              </div>

              <div className="float-card float-live">
                <span className="live-dot" />
                <div>
                  <b>Site is live</b>
                  <small>Launched in 12 days</small>
                </div>
              </div>

              <div className="float-sticker">
                <Star />
                Custom, not a template
              </div>
            </div>
          </div>
        </section>

        <div className="marquee-band" aria-hidden="true">
          <div className="marquee-track">
            <span>CUSTOM DESIGN</span>
            <b>+</b>
            <span>MOBILE-READY</span>
            <b>+</b>
            <span>FAST LOADING</span>
            <b>+</b>
            <span>NO-CODE EDITING</span>
            <b>+</b>
            <span>SIX MONTHS SUPPORT</span>
            <b>+</b>
            <span>FLAT-RATE QUOTES</span>
            <b>+</b>
            <span>BUILT FOR DFW SMALL BUSINESS</span>
            <b>+</b>
            <span>CUSTOM DESIGN</span>
            <b>+</b>
            <span>MOBILE-READY</span>
            <b>+</b>
            <span>FAST LOADING</span>
            <b>+</b>
            <span>NO-CODE EDITING</span>
            <b>+</b>
            <span>SIX MONTHS SUPPORT</span>
            <b>+</b>
            <span>FLAT-RATE QUOTES</span>
            <b>+</b>
            <span>BUILT FOR DFW SMALL BUSINESS</span>
            <b>+</b>
          </div>
        </div>

        <section className="section" id="services">
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="eyebrow">What I do</p>
                <h2 className="display">
                  Everything you need online.
                  <br />
                  Nothing you don&rsquo;t.
                </h2>
              </div>
              <p className="lede">
                One person handles the design, build, and launch — so there is no
                handoff between teams and nobody guessing what your business does.
              </p>
            </div>

            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <span className="icon-tile">
                    <service.icon aria-hidden="true" />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                  <span className="tag">{service.tag}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="eyebrow">Real work</p>
                <h2 className="display">
                  Real businesses.
                  <br />
                  Three different answers.
                </h2>
              </div>
              <p className="lede">
                Two are design concepts built to show direction. The third is a
                live client site. Yours gets its own direction either way.
              </p>
            </div>

            <div className="work-grid">
              {work.map((item) =>
                item.external ? (
                  <a
                    className="work-card"
                    href={item.href}
                    key={item.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WorkPreview item={item} />
                    <div className="work-body">
                      <div>
                        <small>{item.industry}</small>
                        <h3>{item.name}</h3>
                      </div>
                      <ExternalLink aria-hidden="true" />
                    </div>
                  </a>
                ) : (
                  <Link className="work-card" href={item.href} key={item.name}>
                    <WorkPreview item={item} />
                    <div className="work-body">
                      <div>
                        <small>{item.industry}</small>
                        <h3>{item.name}</h3>
                      </div>
                      <ArrowUpRight aria-hidden="true" />
                    </div>
                  </Link>
                ),
              )}
            </div>

            <p className="work-note">
              Want to see your business in this lineup?{' '}
              <a href="#book">Book the free call</a> — I&rsquo;ll show you the
              direction I would take before you commit to anything.
            </p>
          </div>
        </section>

        <section className="section" id="process">
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="eyebrow">How it works</p>
                <h2 className="display">Simple, from first call to launch.</h2>
              </div>
              <p className="lede">
                No mystery process and no disappearing developer. You always know
                what is happening and what comes next.
              </p>
            </div>

            <div className="process-grid">
              {steps.map((step) => (
                <article className="process-card" key={step.number}>
                  <span className="step-num">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="support-band">
          <div className="shell support-inner">
            <div className="support-number display">
              6<small>MONTHS INCLUDED</small>
            </div>
            <div className="support-copy">
              <h2 className="display">Support is part of the build.</h2>
              <p>
                Launch day is not the finish line. For six months after your site
                goes live, I am still here for the small stuff — because a website
                should get easier to own, not harder.
              </p>
            </div>
            <ul className="support-list">
              <li>
                <Check aria-hidden="true" /> Minor content updates
              </li>
              <li>
                <Check aria-hidden="true" /> Troubleshooting
              </li>
              <li>
                <Check aria-hidden="true" /> Editor walkthroughs
              </li>
              <li>
                <Check aria-hidden="true" /> Straight answers by email
              </li>
            </ul>
          </div>
        </section>

        <section className="section pricing-section" id="pricing">
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="eyebrow">Pricing</p>
                <h2 className="display">Clear starting points. No agency runaround.</h2>
              </div>
              <p className="lede">
                Your quote reflects the pages, features, and support your business
                actually needs — with scheduled payment options available.
              </p>
            </div>

            <div className="pricing-grid">
              {pricing.map((option) => (
                <article
                  className={`price-card${option.featured ? ' featured' : ''}`}
                  key={option.eyebrow}
                >
                  {option.featured ? (
                    <span className="badge-popular">Most popular</span>
                  ) : null}
                  <p className="price-eyebrow">{option.eyebrow}</p>
                  <div className="price-amount">
                    <strong>{option.price}</strong>
                    <span>{option.cadence}</span>
                  </div>
                  <p className="price-desc">{option.description}</p>
                  <ul>
                    {option.features.map((feature) => (
                      <li key={feature}>
                        <Check aria-hidden="true" /> {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    className={`btn ${option.featured ? 'btn-primary' : 'btn-ghost'}`}
                    href={emailHref}
                  >
                    Ask about this <ArrowRight aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>

            <p className="pricing-note">
              Final website quotes vary with scope, functionality, and
              integrations. <strong>The first call is always free.</strong>
            </p>

            <div className="guarantee">
              <div>
                <ShieldCheck aria-hidden="true" />
                <div>
                  <b>Flat quote, no surprises</b>
                  <small>You approve the scope and the price before I start.</small>
                </div>
              </div>
              <div>
                <BadgeCheck aria-hidden="true" />
                <div>
                  <b>You own everything</b>
                  <small>Domain, hosting, and content stay in your name.</small>
                </div>
              </div>
              <div>
                <MessageCircle aria-hidden="true" />
                <div>
                  <b>A real human answers</b>
                  <small>Email me directly — no ticket queue, no account manager.</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="shell faq-grid">
            <div className="faq-intro">
              <p className="eyebrow">Good questions</p>
              <h2 className="display">Before you call.</h2>
              <p>
                Still wondering something? Ask it on the call — or send a quick
                email and I&rsquo;ll answer it straight.
              </p>
              <a className="btn btn-ghost" href={emailHref}>
                <Mail aria-hidden="true" />
                Email a question
              </a>
            </div>

            <div className="faq-list">
              {faqs.map((faq) => (
                <details className="faq-item" key={faq.q}>
                  <summary>
                    {faq.q}
                    <ChevronDown aria-hidden="true" />
                  </summary>
                  <p className="faq-answer">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="book-section" id="book">
          <div className="shell book-inner">
            <div className="book-copy">
              <p className="eyebrow">Let&rsquo;s build it</p>
              <h2 className="display">
                Your next customer is already searching.
              </h2>
              <p>
                Let&rsquo;s make sure they find you — and that calling or booking
                takes one tap. The first call is free, and you&rsquo;ll leave with
                a clear next step either way.
              </p>

              <ul className="book-points">
                <li>
                  <span className="num">1</span>
                  <div>
                    <b>Send a few details</b>
                    <small>Takes about two minutes. No commitment.</small>
                  </div>
                </li>
                <li>
                  <span className="num">2</span>
                  <div>
                    <b>Free 15-minute call</b>
                    <small>We talk goals, scope, and budget. No pressure.</small>
                  </div>
                </li>
                <li>
                  <span className="num">3</span>
                  <div>
                    <b>Get a plan + flat quote</b>
                    <small>If it&rsquo;s a fit, I get to work.</small>
                  </div>
                </li>
              </ul>

              <div className="book-direct">
                <a className="btn btn-primary" href={emailHref}>
                  <Mail aria-hidden="true" />
                  Email Ethan directly
                </a>
                <a className="btn btn-ghost" href="#pricing">
                  See pricing
                  <ArrowRight aria-hidden="true" />
                </a>
              </div>

              <p className="preferred">
                <MapPin aria-hidden="true" />
                Dallas–Fort Worth based · working with small businesses everywhere
              </p>
            </div>

            <BookingForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell">
          <div className="footer-top">
            <div className="footer-brand">
              <b>Huynh Digital DFW</b>
              <p>
                Custom websites for small businesses that want more calls, more
                bookings, and a site they are proud to share.
              </p>
            </div>

            <div className="footer-cols">
              <div className="footer-col">
                <span>Explore</span>
                <a href="#work">Work</a>
                <a href="#services">Services</a>
                <a href="#pricing">Pricing</a>
                <a href="#faq">FAQ</a>
              </div>
              <div className="footer-col">
                <span>Start here</span>
                <a href="#book">Book a free call</a>
                <a href={emailHref}>ethanhuynh365@gmail.com</a>
                <a href="#top">Back to top ↑</a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 HDD / Huynh Digital DFW</span>
            <span>Dallas–Fort Worth / Remote</span>
          </div>
        </div>
      </footer>

      <div className="sticky-cta">
        <a className="btn btn-coral" href="#book">
          <CalendarCheck aria-hidden="true" />
          Book a free call
        </a>
        <a className="sticky-call" href={emailHref} aria-label="Email Ethan">
          <Mail aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
