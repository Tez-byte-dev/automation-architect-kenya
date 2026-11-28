import { useEffect, useState } from 'react'
import SideMenu from './SideMenu.jsx'

/* ---------------------------------------------------------------------------
   Kenya landing page. Separate from hire.automationarchitecthq.com on purpose:
   this one prices in KSh and leads with problems a Nyeri business owner
   recognises, not with Docker and idempotency.

   This page is also the portfolio. Every prospect on the no-website list will
   judge what I'd build for them by looking at this — so it has to be the
   standard, not a brochure about the standard.

   SALES-KIT.md: never show USD and KES pricing to the same person.
--------------------------------------------------------------------------- */

import { submitOrHandOff, fetchOrNull, waLink, WHATSAPP, CONTACT_EMAIL } from './leadFallback'

const WEBHOOK_URL = 'https://n8n.automationarchitecthq.com/webhook/kenya-lead'
const AVAILABILITY_URL = 'https://n8n.automationarchitecthq.com/webhook/availability'

/* -------------------------------------------------------------------------- */

function Availability() {
  const [avail, setAvail] = useState(null)

  useEffect(() => {
    let alive = true
    // fetchOrNull gives up after a few seconds. If the server is unreachable
    // this resolves to null and the strip simply never appears.
    fetchOrNull(AVAILABILITY_URL).then((d) => alive && d && setAvail(d))
    return () => {
      alive = false
    }
  }, [])

  // Never assert a number we could not confirm. No data, no strip.
  if (!avail) return null

  const bits = []
  if (Number(avail.slots) > 0) bits.push(`${avail.slots} project slots open`)
  if (avail.nextStart) bits.push(`starting ${avail.nextStart}`)
  if (Number(avail.replyHours) > 0) bits.push(`replies within ${avail.replyHours} hours`)
  if (!bits.length) return null

  return (
    <div className="border-b border-cx-border bg-cx-surface/50 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-6 py-3">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cx-accent opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-cx-accent" />
        </span>
        <p className="text-center text-sm text-cx-muted">{bits.join('  ·  ')}</p>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */

const PROBLEMS = [
  {
    n: '01',
    t: 'The enquiry that came in at 11pm',
    d: 'Somebody asked about a room, a table, an appointment. Nobody saw it until 8am. By then they had messaged three other places.',
  },
  {
    n: '02',
    t: 'The follow-up nobody made',
    d: 'They asked for a price. You sent it. Then everyone got busy. Most enquiries are not lost to competitors — they are lost to silence.',
  },
  {
    n: '03',
    t: 'The same message, forty times a day',
    d: '"Are you open?" "Where are you?" "How much?" Someone answers these all day instead of doing work only a person can do.',
  },
  {
    n: '04',
    t: 'Nothing to find when they search',
    d: 'Somebody hears about you and looks you up. If there is nothing there, they go to the business they can actually see.',
  },
]

const PACKAGES = [
  {
    name: 'Website',
    price: '45,000',
    deposit: '22,500',
    time: 'About a week',
    who: 'Anyone with no website, or one that no longer works',
    bullets: [
      'One page, on a domain that belongs to you',
      'Your photos, prices, hours and location',
      'A WhatsApp button so people message you directly',
      'Works properly on a phone — most of your visitors',
      'Hosting and domain handled for the first year',
    ],
    featured: false,
  },
  {
    name: 'Website + SEO',
    price: '58,000',
    deposit: '29,000',
    time: 'About a week',
    who: 'If you want people to actually find it',
    bullets: [
      'Everything in the Website package',
      'Set up so Google can read and list your page',
      'Your Google Maps listing claimed and completed',
      'Submitted to Google properly, not left to chance',
      'A written record of everything done',
    ],
    featured: false,
  },
  {
    name: 'Enquiry System',
    price: '35,000',
    deposit: '17,500',
    time: '2–3 days',
    who: 'Restaurants, hotels, clinics, schools',
    bullets: [
      'Instant reply to every enquiry, day or night',
      'Common questions answered automatically',
      'Anything needing a person goes straight to your phone',
      'Every enquiry logged — nothing lost in somebody’s phone',
      'Alerts when something breaks, before a customer notices',
    ],
    featured: true,
  },
  {
    name: 'Full Pipeline',
    price: '75,000',
    deposit: '37,500',
    time: '5 days',
    who: 'Real estate, car dealers, tour operators, hotels',
    bullets: [
      'Everything in the Enquiry System',
      'Automatic follow-up if nobody replied in two days',
      'A pipeline you can see — who is waiting on what',
      'Weekly summary of what came in and what closed',
    ],
    featured: false,
  },
]

const EXTRAS = [
  ['SEO setup on a site you already have', '20,000'],
  ['Google Business Profile — claimed and set up properly', '15,000'],
  ['Content engine — one video becomes a week of posts', '90,000'],
  ['Monthly support for automation systems', '40,000 – 80,000 / month'],
  ['One-off automation (single job, single tool)', 'from 20,000'],
]

/* Schools are a different sale from a hotel or a garage: a parent chooses a
   school once, on a phone, in November. So the fees page and the admissions
   form matter more than anything else, and the three pieces — site, search,
   Google listing — are worthless apart. Priced as one thing, at a genuine
   discount against buying them separately from the table above. */
const SCHOOL_PACKAGES = [
  {
    name: 'Starter',
    price: '30,000',
    deposit: '15,000',
    time: 'About 4 days',
    who: 'A school that wants to be findable this term',
    bullets: [
      'Three pages — who you are, what you offer, how to reach you',
      'WhatsApp button straight to the school office',
      'Google Business Profile claimed and filled in',
      'Works on a parent’s phone on one bar of signal',
    ],
    featured: false,
  },
  {
    name: 'School Package',
    price: '65,000',
    deposit: '25,000',
    time: 'About a week',
    who: 'Private primaries, academies, junior secondaries',
    bullets: [
      'Six pages — Home, About, Academics, Admissions, Fees, Contact',
      'Admissions enquiry form that lands on the school’s WhatsApp',
      'Your fee structure published — almost no school does this',
      'Term dates that update themselves and never show a stale term',
      'Google Business Profile claimed, verified and photographed',
      'SEO setup, sitemap submitted, Search Console connected',
      'Domain and hosting for the first year',
    ],
    featured: true,
    note: 'Website 45,000 + SEO 13,000 + Business Profile 15,000 = 73,000. This is 65,000.',
  },
  {
    name: 'School + Automation',
    price: '95,000',
    deposit: '40,000',
    time: 'About 10 days',
    who: 'Schools losing enquiries to a busy office',
    bullets: [
      'Everything in the School Package',
      'Every enquiry logged automatically — nothing lost',
      'The parent gets an instant reply with your fee structure',
      'The office phone alerted within ten seconds',
      'Weekly list of who enquired and who was never answered',
    ],
    featured: false,
    note: 'Components separately: 108,000. Bundled at 95,000.',
  },
]

/* The site had no recurring offer at all, which was the biggest gap on it.
   One-off builds mean hunting for the next client forever. */
const MONTHLY = [
  {
    name: 'Website Care',
    price: '5,000',
    who: 'Keep the site current',
    bullets: [
      'Hosting, backups and security',
      'Term dates and results kept up to date',
      'Photo refreshes when you send them',
      'One hour of changes a month',
    ],
    featured: false,
  },
  {
    name: 'Social — Growth',
    price: '18,000',
    who: 'Facebook and Instagram, properly run',
    bullets: [
      'Twelve posts a month — three a week',
      'Written, designed and scheduled for you',
      'Comments and messages answered the same day',
      'Admissions push every November to January',
      'A short report each month, in plain language',
    ],
    featured: true,
  },
  {
    name: 'Growth + Care',
    price: '22,000',
    who: 'Both, at less than the two together',
    bullets: [
      'Everything in Social — Growth',
      'Everything in Website Care',
      'One person responsible for all of it',
      'Saves 1,000 a month against buying both',
    ],
    featured: false,
  },
]

const SOCIAL_LIGHT = ['Social — Presence · six posts a month, one platform', '9,000 / month']

/* The gap between SEO as sold and SEO as delivered is where this industry
   earned its reputation. The scope goes on the page. */
const SEO_SCOPE = {
  does: [
    'Fixes whatever is technically stopping Google reading your site',
    'Adds the code that lets your prices, hours and questions show in results',
    'Sitemap submitted, Search Console verified, indexing checked',
    'Your Google Maps listing claimed and filled in properly',
    'A written record of every change, so you can check it yourself',
  ],
  doesNot: [
    'Promise you position one. Nobody can, and anyone who does is guessing',
    'Work in days — local results take a few weeks, competitive words take months',
    'Include writing articles or buying links every month',
    'Replace reviews, which matter more than anything technical for local search',
  ],
}

/* These are the questions I actually get asked. They are on the page because
   people want them answered — the FAQ schema in index.html mirrors them word
   for word, which is the only honest way to use it. */
export const FAQS = [
  {
    q: 'How much does a website cost in Kenya?',
    a: 'KSh 45,000 for a one-page website on your own domain, including hosting and the domain for the first year. With SEO setup so people can find it, KSh 58,000. The Enquiry System that answers messages automatically is KSh 35,000. The full pipeline with automatic follow-up is KSh 75,000. Fixed price, agreed before I start.',
  },
  {
    q: 'Do I need SEO as well?',
    a: 'If nobody can find the site, it cannot do its job. SEO setup is KSh 20,000 on its own, or KSh 13,000 more when bought with a website, because the technical work overlaps and you should not pay for it twice. What it will not do is promise you position one — nobody can promise that honestly.',
  },
  {
    q: 'What does a school website cost in Kenya?',
    a: 'KSh 65,000 for the School Package — six pages including a published fee structure, an admissions form that lands on the school WhatsApp, your Google Business Profile claimed and verified, SEO setup, and the domain and hosting for the first year. Bought separately those three pieces come to KSh 73,000, so the package saves you KSh 8,000. A three-page Starter is KSh 30,000, and KSh 95,000 adds the automation that replies to every parent instantly and alerts the office in ten seconds.',
  },
  {
    q: 'Do you handle social media as well?',
    a: 'Yes, monthly. KSh 9,000 a month for six posts on one platform, or KSh 18,000 for twelve posts a month across Facebook and Instagram with comments and messages answered the same day and an admissions push every November to January. Website care — hosting, backups, term dates, results, photo changes — is KSh 5,000 a month, or KSh 22,000 for both together. Three months minimum, then month to month.',
  },
  {
    q: 'How long does it take?',
    a: 'About a week for a website. Two to three days for the Enquiry System. Five days for the full pipeline. I start the day the deposit lands.',
  },
  {
    q: 'How do I pay?',
    a: '50% to start and 50% once it is working, by M-Pesa or bank transfer. The second half is due only after I have shown you the finished thing running with your own details in it.',
  },
  {
    q: 'Do you work outside Nyeri?',
    a: 'Yes. I am based in Nyeri and work with businesses across Kenya — Nairobi, Mombasa and the coast included. Almost all of it is done remotely, so where you are makes no difference to the price.',
  },
  {
    q: 'What if my business already has a website?',
    a: 'Then the question is whether it works. I check whether it loads on a phone, whether search engines can actually see it, and whether enquiries reach you. Plenty of sites are quietly blocking Google or sending emails to an address nobody reads.',
  },
  {
    q: 'What can actually be automated?',
    a: 'Anything repetitive. Answering opening hours and directions, taking booking or appointment requests day and night, chasing people who asked for a price and never heard back, and alerting you the moment something breaks.',
  },
]

const STEPS = [
  { n: '1', t: 'We talk', d: 'Fifteen minutes on WhatsApp or the phone. You tell me what eats the most time. No meeting, no slides.' },
  { n: '2', t: 'I quote a fixed price', d: 'One number for an agreed scope, before anything starts. It does not move.' },
  { n: '3', t: 'Half to begin', d: 'You pay 50%. I start the same day it lands.' },
  { n: '4', t: 'You see it working', d: 'I show you the finished thing running with your own details in it.' },
  { n: '5', t: 'Half on delivery', d: 'The other 50% only once it works. If it never works, you never pay it.' },
]

/* -------------------------------------------------------------------------- */


/* Website packages sit behind one button (Nov 2026): the studio now leads with
   its content and automation services; websites are still offered. */
function PackagesDrawer({ label, note, children }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div id="packages" className="mx-auto max-w-[1100px] scroll-mt-6 px-6 py-12 sm:px-8">
        <div className="flex flex-col items-start gap-4 rounded-2xl border border-cx-border bg-cx-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-[22px] sm:text-[28px]">Need a website?</h2>
            <p className="mt-1 text-[16px] text-cx-muted">{note}</p>
          </div>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg border border-cx-accent px-6 py-3 text-[16px] font-semibold text-cx-accent transition hover:bg-cx-accent hover:text-cx-bg"
          >
            {open ? 'Hide packages' : label}
          </button>
        </div>
      </div>
      {open && children}
    </>
  )
}

const HUB_URL = 'https://automationarchitecthq.com'
function StudioServices({ heading, intro, items }) {
  return (
    <section id="build" className="mx-auto max-w-[1100px] scroll-mt-6 px-6 py-20 sm:px-8" aria-label="Services">
      <h2 className="text-[clamp(28px,4.4vw,44px)]">{heading}</h2>
      <p className="mt-3 max-w-[60ch] text-[17px] text-cx-muted">{intro}</p>
      <ul className="mt-8 grid gap-x-12 border-t border-cx-border sm:grid-cols-2">
        {items.map(([name, line, price]) => (
          <li key={name} className="border-b border-cx-border py-5">
            <span className="block text-[17px] font-semibold text-cx-text">{name}</span>
            <span className="mt-1 block text-[16px] leading-relaxed text-cx-muted">{line}</span>
            <span className="mt-2 block font-semibold text-cx-text">{price}</span>
            <a href={waLink(`Hi John, I'd like a quote for: ${name}. My business is: `)} target="_blank" rel="noreferrer" className="mt-1 block w-fit font-semibold text-cx-accent hover:underline">Ask for a quote</a>
          </li>
        ))}
      </ul>
      <a href={HUB_URL + '#services'} className="mt-6 inline-block font-semibold text-cx-accent hover:underline">All services at automationarchitecthq.com</a>
    </section>
  )
}

const KE_SERVICES = [
  ["Enquiry and follow-up automation", "Answers WhatsApp and web enquiries at night, books, reminds and chases payments.", "From KSh 25,000"],
  ["Owner dashboard app", "Fees, sales, stock and staff tasks in one private app on your phone.", "From KSh 115,000"],
  ["Videos for your business", "Short explainer and promo videos with subtitles, ready for WhatsApp, TikTok and Facebook.", "From KSh 39,000"],
  ["AI spokesperson", "Your photo and your own voice become a presenter for adverts and updates.", "From KSh 12,000 per video"],
  ["Social media content", "One video a week turned into posts for every platform you use.", "From KSh 23,000/month"],
  ["Free guide and sign-up page", "A page that collects customer contacts and sends them a free guide automatically.", "From KSh 35,000"],
]

export default function App() {
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  // Set when the webhook could not be reached. Holds the visitor's own words,
  // already composed into a WhatsApp message they only have to tap to send.
  const [handOff, setHandOff] = useState(null)

  async function submit(e) {
    e.preventDefault()
    setError('')
    const form = new FormData(e.currentTarget)
    const payload = {
      name: String(form.get('name') || '').trim(),
      business: String(form.get('business') || '').trim(),
      contact: String(form.get('contact') || '').trim(),
      problem: String(form.get('problem') || '').trim(),
      source: 'kenya-landing',
    }
    if (!payload.contact) {
      setError('Please leave a phone number or email so I can reply.')
      return
    }
    setBusy(true)
    const result = await submitOrHandOff({
      url: WEBHOOK_URL,
      payload,
      subject: 'Enquiry from kenya.automationarchitecthq.com',
      opener: 'Hi John — I filled in the form on your site.',
      fields: [
        ['Name', payload.name],
        ['Business', payload.business],
        ['Phone or email', payload.contact],
        ['What takes the most time', payload.problem],
      ],
    })
    setBusy(false)
    if (result.ok) setSent(true)
    else setHandOff(result)
  }

  return (
    <div className="min-h-screen bg-cx-bg text-cx-text">
      <SideMenu here={[["What I build","#build"],["Website packages","#packages"],["How payment works","#pay"],["Free look at your business","#look"]]} />
      <Availability />

      {/* ---------------- hero ---------------- */}
      <header className="relative overflow-hidden border-b border-cx-border">
        <div className="cx-grid absolute inset-0 opacity-60" />
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F4B000 0%, #FF8A3D 40%, transparent 70%)' }}
        />
        <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-cx-border bg-cx-surface/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cx-muted">
            Nyeri · working across Kenya
          </p>

          <h1 className="max-w-4xl text-[2.6rem] leading-[1.05] sm:text-7xl">
            Your enquiries arrive at night.
            <br />
            <span className="bg-gradient-to-r from-cx-accent to-cx-accent-end bg-clip-text text-transparent">
              Nobody answers until morning.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-cx-muted sm:text-xl">
            That is the whole problem. Somebody wants to book, buy or ask a question,
            and the reply comes eleven hours later — after they have already messaged
            somebody else.
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cx-muted">
            I build the websites and systems that answer immediately, chase the
            follow-ups nobody remembers, and make sure no enquiry is ever lost.
            Fixed price in shillings, agreed before I start.
          </p>

          <div className="mt-11 flex flex-wrap items-center gap-4">
            <a
              href={waLink("Hi John, I saw your site. I'd like to know what you could build for my business.")}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-gradient-to-r from-cx-accent to-cx-accent-end px-8 py-4 text-[19px] font-bold text-cx-bg shadow-lg shadow-cx-accent/20 transition hover:opacity-90"
            >
              WhatsApp me
            </a>
            <a
              href="#look"
              className="rounded-xl border border-cx-border bg-cx-surface/50 px-8 py-4 text-[19px] font-semibold transition hover:bg-cx-surface"
            >
              Get a free look first
            </a>
          </div>

          <p className="mt-8 max-w-xl text-sm text-cx-muted">
            <span className="font-semibold text-cx-text">50% to start, 50% when it works.</span>{' '}
            No monthly fee unless you want one.
          </p>
        </div>
      </header>

      {/* ---------------- problems ---------------- */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-cx-accent">
          The reason you are losing work
        </p>
        <h2 className="max-w-3xl text-3xl sm:text-5xl">Which of these is happening to you?</h2>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {PROBLEMS.map((p) => (
            <div
              key={p.t}
              className="group rounded-2xl border border-cx-border bg-cx-surface/60 p-7 transition hover:border-cx-accent/40 hover:bg-cx-surface"
            >
              <span className="font-display text-sm font-bold text-cx-accent">{p.n}</span>
              <h3 className="mt-3 font-display text-xl font-bold">{p.t}</h3>
              <p className="mt-3 leading-relaxed text-cx-muted">{p.d}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 max-w-2xl text-lg text-cx-muted">
          None of these need a bigger team. They need something that does the
          repetitive part, so your people can do the part that actually needs a person.
        </p>
      </section>

      <StudioServices heading="What I can build for your business" intro="Fixed price in shillings, agreed before I start. Every job begins with a free look at how you work now." items={KE_SERVICES} />

      <PackagesDrawer label="See website packages" note="Websites on your own domain for schools, clinics and shops, with the enquiry system built in.">
      {/* ---------------- packages ---------------- */}
      <section className="border-y border-cx-border bg-cx-surface/30">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-cx-accent">
            Fixed price, agreed first
          </p>
          <h2 className="text-3xl sm:text-5xl">What it costs</h2>
          <p className="mt-5 max-w-2xl text-lg text-cx-muted">
            One number for an agreed scope, before anything starts. No hourly billing,
            no scope creep, no surprise invoice at the end.
          </p>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {PACKAGES.map((p) => (
              <div
                key={p.name}
                className={
                  'relative flex flex-col rounded-2xl border p-7 transition ' +
                  (p.featured
                    ? 'border-cx-accent bg-cx-surface shadow-xl shadow-cx-accent/10'
                    : 'border-cx-border bg-cx-bg hover:border-cx-accent/40')
                }
              >
                {p.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-cx-accent to-cx-accent-end px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cx-bg">
                    Most asked for
                  </span>
                )}
                <h3 className="font-display text-xl font-bold">{p.name}</h3>
                <p className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-sm font-semibold text-cx-muted">KSh</span>
                  <span className="font-display text-4xl font-extrabold tracking-tight">{p.price}</span>
                </p>
                <p className="mt-2 text-sm text-cx-muted">
                  {p.time} · {p.who}
                </p>

                <ul className="mt-7 flex-1 space-y-3 text-sm leading-relaxed text-cx-muted">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="mt-0.5 shrink-0 text-cx-accent">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 border-t border-cx-border pt-4 text-xs text-cx-muted">
                  KSh {p.deposit} to start, the rest when it works
                </p>

                <a
                  href={waLink(`Hi John, I'm interested in the ${p.name} (KSh ${p.price}).`)}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    'mt-5 rounded-xl px-5 py-3.5 text-center font-semibold transition ' +
                    (p.featured
                      ? 'bg-gradient-to-r from-cx-accent to-cx-accent-end text-cx-bg hover:opacity-90'
                      : 'border border-cx-border hover:bg-cx-surface')
                  }
                >
                  Ask about this
                </a>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-cx-border bg-cx-bg p-7">
            <h3 className="font-display font-bold">Also available</h3>
            <ul className="mt-5 space-y-3 text-sm text-cx-muted">
              {EXTRAS.map(([label, price]) => (
                <li key={label} className="flex justify-between gap-6 border-b border-cx-border/60 pb-3 last:border-0 last:pb-0">
                  <span>{label}</span>
                  <span className="whitespace-nowrap font-semibold text-cx-text">KSh {price}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* ---------------- schools ----------------
              Most visitors are not schools, so this stays folded away. A native
              <details> rather than a React toggle, for three reasons: it needs no
              JavaScript, it works on a keyboard, and the pricing stays in the HTML
              where Google can still read it. A conditional render would have hidden
              it from search as well as from the reader. */}
          <details className="group mt-20 rounded-2xl border border-cx-border bg-cx-bg p-7 transition open:border-cx-accent/50">
            <summary className="flex cursor-pointer items-center justify-between gap-5">
              <span>
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-cx-accent">
                  For schools
                </span>
                <span className="font-display block text-xl font-bold sm:text-2xl">
                  Do you run a school?
                </span>
                <span className="mt-1.5 block text-sm text-cx-muted">
                  Schools are priced differently — one package covers the website,
                  the search setup and the Google listing.
                </span>
              </span>
              <span className="shrink-0 rounded-xl border border-cx-border px-4 py-3 text-sm font-semibold transition group-hover:border-cx-accent/60 group-open:bg-cx-surface">
                <span className="group-open:hidden">Show me →</span>
                <span className="hidden group-open:inline">Hide ↑</span>
              </span>
            </summary>

            <p className="mt-8 max-w-2xl text-lg text-cx-muted">
              A parent chooses a school once, on a phone, usually in November — and
              the first thing they look for is the fee structure. Almost no school
              in this county publishes it. The site, the search setup and the Google
              listing are worth very little apart, so they are sold as one thing.
            </p>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {SCHOOL_PACKAGES.map((p) => (
                <div
                  key={p.name}
                  className={
                    'relative flex flex-col rounded-2xl border p-7 transition ' +
                    (p.featured
                      ? 'border-cx-accent bg-cx-surface shadow-xl shadow-cx-accent/10'
                      : 'border-cx-border bg-cx-bg hover:border-cx-accent/40')
                  }
                >
                  {p.featured && (
                    <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-cx-accent to-cx-accent-end px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cx-bg">
                      Best value
                    </span>
                  )}
                  <h3 className="font-display text-xl font-bold">{p.name}</h3>
                  <p className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-sm font-semibold text-cx-muted">KSh</span>
                    <span className="font-display text-4xl font-extrabold tracking-tight">{p.price}</span>
                  </p>
                  <p className="mt-2 text-sm text-cx-muted">{p.time} · {p.who}</p>

                  <ul className="mt-7 flex-1 space-y-3 text-sm leading-relaxed text-cx-muted">
                    {p.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span className="mt-0.5 shrink-0 text-cx-accent">✓</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {p.note && (
                    <p className="mt-6 rounded-lg border border-cx-accent/30 bg-cx-accent/5 px-3 py-2 text-xs text-cx-muted">
                      {p.note}
                    </p>
                  )}

                  <p className="mt-4 border-t border-cx-border pt-4 text-xs text-cx-muted">
                    KSh {p.deposit} to start, the rest when it works
                  </p>

                  <a
                    href={waLink(`Hi John, I run a school and I'm interested in the ${p.name} (KSh ${p.price}).`)}
                    target="_blank"
                    rel="noreferrer"
                    className={
                      'mt-5 rounded-xl px-5 py-3.5 text-center font-semibold transition ' +
                      (p.featured
                        ? 'bg-gradient-to-r from-cx-accent to-cx-accent-end text-cx-bg hover:opacity-90'
                        : 'border border-cx-border hover:bg-cx-surface')
                    }
                  >
                    Ask about this
                  </a>
                </div>
              ))}
            </div>
          </details>

          {/* ---------------- monthly ---------------- */}
          <div className="mt-20">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-cx-accent">
              Monthly
            </p>
            <h2 className="text-3xl sm:text-4xl">Keeping it going</h2>
            <p className="mt-5 max-w-2xl text-lg text-cx-muted">
              A website that is never updated stops working within a year, and a
              Facebook page that goes quiet for three months tells a parent more
              than any advert. These are month to month after the first three.
            </p>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {MONTHLY.map((m) => (
                <div
                  key={m.name}
                  className={
                    'relative flex flex-col rounded-2xl border p-7 transition ' +
                    (m.featured
                      ? 'border-cx-accent bg-cx-surface shadow-xl shadow-cx-accent/10'
                      : 'border-cx-border bg-cx-bg hover:border-cx-accent/40')
                  }
                >
                  {m.featured && (
                    <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-cx-accent to-cx-accent-end px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cx-bg">
                      Most asked for
                    </span>
                  )}
                  <h3 className="font-display text-xl font-bold">{m.name}</h3>
                  <p className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-sm font-semibold text-cx-muted">KSh</span>
                    <span className="font-display text-4xl font-extrabold tracking-tight">{m.price}</span>
                    <span className="text-sm font-semibold text-cx-muted">/ month</span>
                  </p>
                  <p className="mt-2 text-sm text-cx-muted">{m.who}</p>

                  <ul className="mt-7 flex-1 space-y-3 text-sm leading-relaxed text-cx-muted">
                    {m.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span className="mt-0.5 shrink-0 text-cx-accent">✓</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={waLink(`Hi John, I'm interested in ${m.name} (KSh ${m.price} a month).`)}
                    target="_blank"
                    rel="noreferrer"
                    className={
                      'mt-6 rounded-xl px-5 py-3.5 text-center font-semibold transition ' +
                      (m.featured
                        ? 'bg-gradient-to-r from-cx-accent to-cx-accent-end text-cx-bg hover:opacity-90'
                        : 'border border-cx-border hover:bg-cx-surface')
                    }
                  >
                    Ask about this
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-cx-border bg-cx-bg p-7">
              <ul className="space-y-3 text-sm text-cx-muted">
                <li className="flex justify-between gap-6">
                  <span>{SOCIAL_LIGHT[0]}</span>
                  <span className="whitespace-nowrap font-semibold text-cx-text">KSh {SOCIAL_LIGHT[1]}</span>
                </li>
              </ul>
              <p className="mt-5 border-t border-cx-border pt-4 text-xs text-cx-muted">
                Three months minimum on any monthly plan, then month to month. Stop
                whenever you like after that — the website and the accounts are
                yours either way.
              </p>
            </div>
          </div>

          <div className="mt-20 rounded-2xl border border-cx-border bg-cx-bg p-7">
            <h3 className="font-display text-xl font-bold">
              What SEO setup actually means
            </h3>
            <p className="mt-4 max-w-2xl text-cx-muted">
              A lot of people sell SEO and deliver very little. So here is the whole
              scope, both halves of it.
            </p>

            <div className="mt-7 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cx-accent">
                  What it does
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-cx-muted">
                  {SEO_SCOPE.does.map((d) => (
                    <li key={d} className="flex gap-3">
                      <span className="mt-0.5 shrink-0 text-cx-accent">+</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cx-muted">
                  What it does not
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-cx-muted">
                  {SEO_SCOPE.doesNot.map((d) => (
                    <li key={d} className="flex gap-3">
                      <span className="mt-0.5 shrink-0 text-cx-muted">&minus;</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-7 border-t border-cx-border pt-5 text-sm text-cx-muted">
              On its own it is{' '}
              <span className="font-semibold text-cx-text">KSh 20,000</span>. Added to a
              website it is <span className="font-semibold text-cx-text">KSh 13,000</span>{' '}
              — the technical work overlaps, so you should not pay for it twice.
            </p>
          </div>
        </div>
      </section>

      </PackagesDrawer>

      {/* ---------------- how payment works ---------------- */}
      <section id="pay" className="mx-auto max-w-6xl scroll-mt-6 px-6 py-24">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-cx-accent">
          No surprises
        </p>
        <h2 className="text-3xl sm:text-5xl">How it works, and how you pay</h2>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className={
                'rounded-2xl border p-6 ' +
                (s.n === '3' || s.n === '5'
                  ? 'border-cx-accent/50 bg-cx-surface'
                  : 'border-cx-border bg-cx-surface/40')
              }
            >
              <span
                className={
                  'inline-flex h-8 w-8 items-center justify-center rounded-full font-display text-sm font-bold ' +
                  (s.n === '3' || s.n === '5'
                    ? 'bg-gradient-to-r from-cx-accent to-cx-accent-end text-cx-bg'
                    : 'border border-cx-border text-cx-muted')
                }
              >
                {s.n}
              </span>
              <h3 className="mt-4 font-display font-bold">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cx-muted">{s.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-cx-accent/40 bg-gradient-to-br from-cx-surface to-cx-bg p-8">
          <h3 className="font-display text-2xl font-bold">50% to start. 50% when it works.</h3>
          <p className="mt-4 max-w-3xl leading-relaxed text-cx-muted">
            The deposit is how I know you are serious, and it is the day I start. The
            second half is due only once I have shown you the finished thing running
            with your own details in it — not on a date, not on an invoice cycle. If it
            never works, you never pay the second half.
          </p>
          <p className="mt-5 text-sm text-cx-muted">
            <span className="font-semibold text-cx-text">M-Pesa or bank transfer.</span>{' '}
            If a price does not fit your budget, say so — the price is for a fixed
            scope, so the scope can move even when the price cannot.
          </p>
        </div>
      </section>

      {/* ---------------- this page is the proof ---------------- */}
      <section className="border-y border-cx-border bg-cx-surface/30">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-cx-accent">
                What you are looking at
              </p>
              <h2 className="text-3xl sm:text-5xl">This page is the sample</h2>
              <div className="mt-7 space-y-4 text-lg leading-relaxed text-cx-muted">
                <p>
                  You do not have to imagine what I would build for you. You are reading
                  it. Same tools, same standard, same person.
                </p>
                <p>
                  The strip at the top of this page is live — the number of slots and the
                  start date come from a system I run, not from text I typed in. When
                  they change, this page changes.
                </p>
                <p>
                  The form below is connected to a real system. Send it and it records
                  your enquiry and alerts my phone within seconds.
                </p>
              </div>
            </div>

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-cx-accent">
                Before you ask
              </p>
              <h2 className="text-3xl sm:text-4xl">Yes, I am new at this</h2>
              <div className="mt-7 space-y-4 leading-relaxed text-cx-muted">
                <p>
                  I have been building these systems for my own business, not for a long
                  list of clients. I would rather tell you that than invent testimonials
                  you would find out about later.
                </p>
                <p>
                  What I can show you instead is the work: this page, the systems behind
                  it, and the three YouTube channels I run on the same tools.
                </p>
                <p className="text-cx-text">
                  Most people selling this cannot show you either. No client list, but
                  you see exactly how I work before you pay anything.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://automationarchitecthq.com"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-cx-border px-6 py-3 font-semibold transition hover:bg-cx-surface"
                >
                  See a live system
                </a>
                <a
                  href="https://youtu.be/ex356ENgQh0"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-cx-border px-6 py-3 font-semibold transition hover:bg-cx-surface"
                >
                  Watch me break one
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- faq ---------------- */}
      <section className="mx-auto max-w-4xl px-6 py-24">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-cx-accent">
          The questions I get asked
        </p>
        <h2 className="text-3xl sm:text-5xl">Straight answers</h2>

        <div className="mt-14 divide-y divide-cx-border border-y border-cx-border">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                <h3 className="font-display text-lg font-bold sm:text-xl">{f.q}</h3>
                <span className="shrink-0 text-2xl text-cx-accent transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-3xl leading-relaxed text-cx-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------------- form ---------------- */}
      <section id="look" className="mx-auto max-w-3xl px-6 py-24">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-cx-accent">
          Free, no obligation
        </p>
        <h2 className="text-3xl sm:text-5xl">Get a free look at your business</h2>
        <p className="mt-5 text-lg text-cx-muted">
          Tell me what eats the most time. I will tell you what could run by itself,
          what it would cost, and whether it is even worth doing. No charge, no
          meeting, no obligation.
        </p>

        {sent ? (
          <div className="mt-12 rounded-2xl border border-cx-accent bg-cx-surface p-9">
            <h3 className="font-display text-2xl font-bold">Got it.</h3>
            <p className="mt-4 text-cx-muted">
              That went into my system and my phone has already buzzed. I will come back
              to you shortly — if you would rather talk now, WhatsApp is faster.
            </p>
            <a
              href={waLink('Hi John, I just filled in the form on your site.')}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-block rounded-xl bg-gradient-to-r from-cx-accent to-cx-accent-end px-7 py-3.5 text-[19px] font-bold text-cx-bg"
            >
              Open WhatsApp
            </a>
          </div>
        ) : handOff ? (
          /* The webhook did not answer. Nothing the visitor typed is lost —
             it is already written into the message behind this button. */
          <div className="mt-12 rounded-2xl border border-cx-accent bg-cx-surface p-9 text-left">
            <h3 className="font-display text-2xl font-bold">
              Let us do this the fast way.
            </h3>
            <p className="mt-4 text-cx-muted">
              My form could not reach the server just now — that one is on me, not
              on you. <strong className="text-cx-text">Nothing you typed is lost.</strong>{' '}
              It is already written into the message below. Tap once and it comes
              straight to my phone.
            </p>

            <pre className="mt-6 max-h-52 overflow-auto whitespace-pre-wrap rounded-xl border border-cx-border bg-cx-bg px-4 py-3.5 text-sm text-cx-muted">
              {handOff.text}
            </pre>

            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href={handOff.wa}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-gradient-to-r from-cx-accent to-cx-accent-end px-7 py-3.5 text-[19px] font-bold text-cx-bg shadow-lg shadow-cx-accent/20 transition hover:opacity-90"
              >
                Send it on WhatsApp
              </a>
              <a
                href={handOff.mailto}
                className="rounded-xl border border-cx-border bg-cx-surface/60 px-7 py-3.5 text-[19px] font-semibold transition hover:bg-cx-surface"
              >
                Send it by email instead
              </a>
            </div>

            <p className="mt-6 text-sm text-cx-muted">
              Or call {' '}
              <a href={`tel:+${WHATSAPP}`} className="text-cx-accent underline">
                0717 252 826
              </a>{' '}
              — I answer the phone.
            </p>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-12 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-semibold">Your name</span>
                <input
                  name="name"
                  className="mt-2 w-full rounded-xl border border-cx-border bg-cx-surface/60 px-4 py-3.5 text-cx-text transition focus:border-cx-accent focus:bg-cx-surface"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold">Business name</span>
                <input
                  name="business"
                  className="mt-2 w-full rounded-xl border border-cx-border bg-cx-surface/60 px-4 py-3.5 text-cx-text transition focus:border-cx-accent focus:bg-cx-surface"
                />
              </label>
            </div>
            <label className="block">
              <span className="text-sm font-semibold">
                Phone or email <span className="text-cx-accent">*</span>
              </span>
              <input
                name="contact"
                required
                className="mt-2 w-full rounded-xl border border-cx-border bg-cx-surface/60 px-4 py-3.5 text-cx-text transition focus:border-cx-accent focus:bg-cx-surface"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold">What takes the most time right now?</span>
              <textarea
                name="problem"
                rows={4}
                className="mt-2 w-full rounded-xl border border-cx-border bg-cx-surface/60 px-4 py-3.5 text-cx-text transition focus:border-cx-accent focus:bg-cx-surface"
              />
            </label>

            {error && (
              <p className="rounded-xl border border-cx-accent bg-cx-surface px-4 py-3.5 text-sm">{error}</p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-gradient-to-r from-cx-accent to-cx-accent-end px-7 py-4 text-[19px] font-bold text-cx-bg shadow-lg shadow-cx-accent/20 transition hover:opacity-90 disabled:opacity-60"
            >
              {busy ? 'Sending…' : 'Send it'}
            </button>
          </form>
        )}
      </section>

      {/* ---------------- footer ---------------- */}
      <footer className="border-t border-cx-border pb-24 sm:pb-0">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-12 text-sm text-cx-muted sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display font-bold text-cx-text">The Automation Architect</p>
            <p className="mt-1">John · Nyeri, Kenya · working across the country</p>
          </div>
          <div className="flex flex-wrap gap-6">
            <a className="transition hover:text-cx-text" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
            <a
              className="transition hover:text-cx-text"
              href={waLink('Hi John')}
              target="_blank"
              rel="noreferrer"
            >
              0717 252 826
            </a>
          </div>
        </div>
      </footer>

      {/* ---------------- sticky WhatsApp bar, phones only ---------------- */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-cx-border bg-cx-bg/95 p-3 backdrop-blur sm:hidden">
        <a
          href={waLink('Hi John, I saw your site.')}
          target="_blank"
          rel="noreferrer"
          className="block rounded-xl bg-gradient-to-r from-cx-accent to-cx-accent-end px-6 py-3.5 text-center text-[19px] font-bold text-cx-bg"
        >
          WhatsApp me
        </a>
      </div>
    </div>
  )
}
