import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarCheck,
  Check,
  ChevronDown,
  ExternalLink,
  House,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  PencilRuler,
  PenLine,
  Rocket,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import Link from 'next/link';
import { BookingForm } from '@/components/booking-form';
import { HddMark } from '@/components/hdd-logo';
import { NavReveal } from '@/components/nav-reveal';
import { PhoneCarousel } from '@/components/phone-carousel';

const showcase = [
  {
    name: 'Ember Kitchen',
    tag: 'Restaurant concept',
    href: '/prototypes/ember-kitchen',
    image: '/work/ember.jpg',
  },
  {
    name: 'Northstar Services',
    tag: 'Home services concept',
    href: '/prototypes/northstar-services',
    image: '/work/northstar.jpg',
  },
  {
    name: "Kim's Nail & Spa",
    tag: 'Live client site',
    href: 'https://kimsnailspapalestinecom.com',
    external: true,
    image: '/work/kims.jpg',
  },
  {
    name: 'Juniper Studio',
    tag: 'Wellness concept',
    href: '/prototypes/juniper-studio',
    image: '/work/juniper.jpg',
  },
  {
    name: 'Your business',
    tag: 'Next spot open',
    href: '#book',
  },
];

const emailHref =
  'mailto:ethan@huynhdigitaldfw.com?subject=Free%2015-minute%20website%20call';

const bookingHref = 'https://calendar.app.google/TNwu7TYF88mhythV8';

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

type PricingOption = {
  eyebrow: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  featured?: boolean;
  learnMore?: boolean;
};

const pricing: PricingOption[] = [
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
  },
  {
    eyebrow: 'SITE CARE',
    price: '$35',
    cadence: '/ MONTH',
    description:
      'Maintenance only: small edits, routine checks, and email support after your free first month.',
    features: [
      'Up to 30 minutes of edits',
      'Routine site checks',
      'Email support',
      'Hosting billed separately',
    ],
  },
  {
    eyebrow: 'HOSTING + CARE',
    price: '$50',
    cadence: '/ MONTH',
    description:
      'Managed hosting and maintenance in one plan — the default for most small businesses.',
    features: [
      'Managed hosting + SSL',
      'Backups + uptime checks',
      'Standard domain renewal',
      'Up to 30 minutes of edits',
    ],
    featured: true,
  },
  {
    eyebrow: 'SCALE INFRASTRUCTURE',
    price: '$75',
    cadence: '/ MONTH',
    description:
      'Ongoing management of your no-code cloud backend. Setup is quoted separately after a discovery call.',
    features: [
      'Database + auth upkeep',
      'Automation changes',
      'Monitoring + backups',
      'Monthly support',
    ],
    learnMore: true,
  },
  {
    eyebrow: 'DOMAIN MANAGEMENT',
    price: '$25',
    cadence: '/ YEAR',
    description:
      'We register or renew your domain, manage DNS, and keep SSL working. Final cost depends on the domain.',
    features: [
      'Standard domain registration',
      'DNS management',
      'Renewal reminders',
      'SSL included',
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
    q: 'What happens after the free month of support?',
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
  {
    q: 'What does the $50 hosting plan include?',
    a: 'Managed hosting, SSL, backups, uptime checks, a standard domain renewal, and up to 30 minutes of small edits each month. It bundles Hosting with Site Care. Larger changes and new features are quoted separately.',
  },
  {
    q: 'Do you build backends, automations, or customer portals?',
    a: 'Yes. I build no-code cloud infrastructure — databases, secure logins, automations, payments, and dashboards — and connect it to your website. It is designed to scale with your business, so you can add customers, staff, and tools without rebuilding later.',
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
      <NavReveal />
      <header className="site-header">
        <div className="shell">
          <nav className="nav" aria-label="Main navigation">
            <a className="brand" href="#top" aria-label="HDD — Huynh Digital DFW home">
              <HddMark className="brand-logo" id="nav" />
              <span className="brand-name">
                <b>Huynh</b>
                <span>Digital DFW</span>
              </span>
            </a>

            <span className="nav-divider" aria-hidden="true" />

            <div className="nav-links">
              <a className="is-active" href="#top" aria-current="page">
                <House aria-hidden="true" />
                Home
              </a>
              <a href="#services">Services</a>
              <a href="#work">Work</a>
              <Link href="/blog">Blog</Link>
            </div>

            <div className="nav-actions">
              <a
                className="nav-quote"
                href={bookingHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get a Quote
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      </header>

      <main id="top">
        <h1 className="sr-only">
          Huynh Digital DFW — custom websites for Dallas–Fort Worth small
          businesses
        </h1>
        <section className="hero-dark">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-smoke" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>

          <PhoneCarousel items={showcase} />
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
            <span>ONE MONTH FREE SUPPORT</span>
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
            <span>ONE MONTH FREE SUPPORT</span>
            <b>+</b>
            <span>FLAT-RATE QUOTES</span>
            <b>+</b>
            <span>BUILT FOR DFW SMALL BUSINESS</span>
            <b>+</b>
          </div>
        </div>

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
                    className={`btn ${
                      option.featured
                        ? 'btn-primary'
                        : option.learnMore
                          ? 'btn-coral'
                          : 'btn-ghost'
                    }`}
                    href={
                      option.featured
                        ? bookingHref
                        : option.learnMore
                          ? '#infrastructure'
                          : emailHref
                    }
                    target={option.featured ? '_blank' : undefined}
                    rel={option.featured ? 'noopener noreferrer' : undefined}
                  >
                    {option.featured
                      ? 'Book a call'
                      : option.learnMore
                        ? 'Learn More'
                        : 'Ask about this'}{' '}
                    {option.learnMore ? (
                      <ArrowDown aria-hidden="true" />
                    ) : (
                      <ArrowRight aria-hidden="true" />
                    )}
                  </a>
                </article>
              ))}
            </div>

            <p className="pricing-note">
              Final website quotes vary with scope, functionality, and
              integrations. <strong>The first call is always free.</strong> Domains
              are billed annually at $15–$25 depending on the domain.
            </p>

            <div className="infra" id="infrastructure">
              <div className="infra-intro">
                <p className="eyebrow">Scale infrastructure</p>
                <h3 className="display">
                  Scalable infrastructure, without the dev team.
                </h3>
                <p>
                  The next level usually isn&rsquo;t another website — it&rsquo;s the
                  system behind it. I design and build a cloud backend without code:
                  databases, secure logins, automations, payments, and dashboards,
                  connected to your site and the way your business already works.
                </p>
                <ul className="infra-points">
                  <li>
                    <Check aria-hidden="true" /> Take on more customers without more
                    admin
                  </li>
                  <li>
                    <Check aria-hidden="true" /> Keep your data in one place, not
                    across five apps
                  </li>
                  <li>
                    <Check aria-hidden="true" /> Add tools, people, and locations
                    without a rebuild
                  </li>
                </ul>
              </div>

              <article className="infra-card">
                <span className="infra-badge">For businesses ready to scale</span>
                <p className="price-eyebrow">SCALE INFRASTRUCTURE</p>
                <div className="infra-amount">
                  <strong>$75</strong>
                  <span>/ MONTH</span>
                </div>
                <p className="infra-desc">
                  Ongoing management of a scalable, no-code cloud foundation.
                  Setup is quoted separately, then the system is monitored and
                  maintained month to month.
                </p>
                <ul>
                  <li>
                    <Check aria-hidden="true" /> Cloud database + secure sign-in
                  </li>
                  <li>
                    <Check aria-hidden="true" /> Automations between your tools
                  </li>
                  <li>
                    <Check aria-hidden="true" /> Payments, bookings, and CRM
                    connections
                  </li>
                  <li>
                    <Check aria-hidden="true" /> Admin dashboards + reporting
                  </li>
                  <li>
                    <Check aria-hidden="true" /> Backups + monitoring
                  </li>
                  <li>
                    <Check aria-hidden="true" /> Changes and support each month
                  </li>
                </ul>
                <a
                  className="btn btn-primary"
                  href={bookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <CalendarCheck aria-hidden="true" />
                  Scope my infrastructure
                </a>
                <p className="infra-note">
                  Setup quoted separately · managed monthly · built to scale
                </p>
              </article>
            </div>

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
              <a href={bookingHref} target="_blank" rel="noopener noreferrer">
                Book the free call
              </a>{' '}
              — I&rsquo;ll show you the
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
              1<small>MONTH FREE</small>
            </div>
            <div className="support-copy">
              <h2 className="display">Support is part of the build.</h2>
              <p>
                Launch day is not the finish line. For your first month after the
                site goes live, I am still here for the small stuff — because a
                website should get easier to own, not harder.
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
                <a
                  className="btn btn-primary"
                  href={bookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <CalendarCheck aria-hidden="true" />
                  Book a time on my calendar
                </a>
                <a className="btn btn-ghost" href={emailHref}>
                  <Mail aria-hidden="true" />
                  Email directly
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
              <div className="footer-lockup">
                <HddMark className="footer-logo" id="footer" />
                <span className="footer-name">
                  <b>Huynh</b>
                  <span>Digital DFW</span>
                </span>
              </div>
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
                <a href={bookingHref} target="_blank" rel="noopener noreferrer">
                  Book a free call
                </a>
                <a href={emailHref}>ethan@huynhdigitaldfw.com</a>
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
        <a
          className="btn btn-coral"
          href={bookingHref}
          target="_blank"
          rel="noopener noreferrer"
        >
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
