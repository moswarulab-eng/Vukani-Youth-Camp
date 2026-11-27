import { ArrowRight, ArrowUpRight, CalendarDays, Compass, MapPin, Users } from 'lucide-react';
import { CampImage } from '../components/CampImage';
import {
  BOOKING_STEPS,
  CAMP_ACTIVITIES,
  CAMP_IMAGES,
  CAMP_INFO,
  CORE_OBJECTIVES,
  CORE_PROGRAMS,
  KEY_METRICS,
  SPONSORSHIP_AREAS,
  STAKEHOLDER_PATHWAYS,
  TRAINING_MODULES,
  type PageId,
} from '../data/campData';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Hero Split */}
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="eyebrow rise">
                  {CAMP_INFO.organizationName} · {CAMP_INFO.tagline}
                </p>
                <h1 className="rise rise-1 mt-4 font-display text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.04] tracking-tight text-foreground [text-wrap:balance]">
                  Arise, shine, and build a nation rooted in God.
                </h1>
                <p className="rise rise-2 mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
                  Founded by {CAMP_INFO.founders} ({CAMP_INFO.established}) along the Murehwa–Mtoko
                  corridor, Vukani Youth Camp equips 46+ youth (ages 13–25) from Murehwa and across
                  all of Zimbabwe through 30 trained youth leaders, outdoor adventure, school clubs,
                  and sponsor-supported food and toiletries.
                </p>
              </div>

              <div className="rise rise-3 mt-10 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate('bookings')}
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 whitespace-nowrap shrink-0"
                >
                  <span>Reserve or Sponsor 2026 Camp</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="link-underline text-sm font-medium text-foreground whitespace-nowrap shrink-0"
                >
                  Read Trust Charter &amp; Vision
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[16/10] overflow-hidden rounded-md border border-border bg-card lg:aspect-auto lg:h-full">
                <CampImage
                  src={CAMP_IMAGES.heroKopjes}
                  alt="Golden sunrise over granite kopjes and miombo woodland near Vukani Youth Camp in Zimbabwe"
                  fallbackTitle="Vukani Youth Camp"
                  fallbackSubtitle="65 km from Harare · Mtoko Route"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column KPI strip below hero */}
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border lg:grid-cols-4">
            {KEY_METRICS.map((metric) => (
              <div key={metric.label} className="bg-card px-6 py-5">
                <dt className="text-xs font-medium text-muted-foreground">{metric.label}</dt>
                <dd className="mt-1.5 font-display text-2xl tracking-tight tabular-nums text-foreground sm:text-3xl">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Vision, Mission & 5 Core Objectives */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="eyebrow">Vision, Mission &amp; Founders</p>
            <h2 className="mt-4 font-display text-3xl leading-[1.08] tracking-tight text-foreground sm:text-4xl [text-wrap:balance]">
              Not just for Murehwa, but for the whole of Zimbabwe.
            </h2>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-md border border-border bg-card p-6">
                <p className="text-xs font-semibold text-accent">Vision</p>
                <p className="mt-2 font-display text-lg leading-snug text-foreground">
                  {CAMP_INFO.visionStatement}
                </p>
              </div>
              <div className="rounded-md border border-border bg-card p-6">
                <p className="text-xs font-semibold text-accent">Mission</p>
                <p className="mt-2 font-display text-lg leading-snug text-foreground">
                  {CAMP_INFO.missionStatement}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-muted-foreground">
              <p>
                Founded by{' '}
                <strong className="font-semibold text-foreground">{CAMP_INFO.founders}</strong>,
                Vukani Youth Development Trust serves young people aged 13–25 with an initial
                flagship cohort of 46+ youth and{' '}
                <strong className="font-semibold text-foreground">
                  {CAMP_INFO.youthLeadersCount} trained youth leaders
                </strong>
                . While rooted in Murehwa, our doors welcome youth from across all of Zimbabwe.
              </p>
              <p>
                Every camp is anchored in one enduring truth:{' '}
                <em className="italic text-foreground">{CAMP_INFO.coreConviction}</em>
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="link-underline mt-8 text-sm font-medium text-foreground"
            >
              Read full Constitution &amp; Organization Profile
            </button>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-semibold text-muted-foreground">Five Core Objectives</p>
            <ul className="divide-y divide-border rounded-md border border-border bg-card">
              {CORE_OBJECTIVES.map((obj) => (
                <li key={obj.index} className="p-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs tabular-nums text-accent">{obj.index}</span>
                    <h3 className="font-display text-lg text-foreground">{obj.title}</h3>
                  </div>
                  <p className="mt-1.5 pl-7 text-sm leading-relaxed text-muted-foreground">
                    {obj.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Core Programs, Outdoor Adventure & 7 Training Disciplines */}
      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Core Programs &amp; 2026 Flagship</p>
              <h2 className="mt-3 font-display text-3xl leading-[1.08] tracking-tight text-foreground sm:text-4xl [text-wrap:balance]">
                From the 27–29 June 2026 Flagship Camp to year-round school clubs.
              </h2>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
                Camp adventure is paired with leadership formation, Vukani Clubs in schools, and
                community service days across Murehwa and Zimbabwe.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('activities')}
              className="link-underline self-start text-sm font-medium text-foreground md:self-end whitespace-nowrap shrink-0"
            >
              View 2026 Strategic Plan &amp; activities
            </button>
          </div>

          {/* 4 Core Programs */}
          <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {CORE_PROGRAMS.map((program) => (
              <div key={program.index} className="bg-card p-6 sm:p-7">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-xs tabular-nums text-accent">{program.index}</span>
                  <span className="text-xs text-muted-foreground">{program.schedule}</span>
                </div>
                <h3 className="mt-4 font-display text-xl tracking-tight text-foreground">
                  {program.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {program.description}
                </p>
              </div>
            ))}
          </div>

          {/* 4 Wilderness Specialties */}
          <div className="mt-8 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2">
            {CAMP_ACTIVITIES.map((activity) => (
              <button
                key={activity.id}
                type="button"
                onClick={() => onNavigate('activities')}
                className="group bg-card p-8 text-left transition-colors hover:bg-secondary/50 sm:p-10"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs tabular-nums text-accent">{activity.index}</span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </div>
                <h3 className="mt-6 font-display text-2xl tracking-tight text-foreground">
                  {activity.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {activity.summary}
                </p>
                <p className="mt-5 text-xs text-muted-foreground">{activity.meta}</p>
              </button>
            ))}
          </div>

          {/* 7 Training Disciplines */}
          <div className="mt-8 rounded-md border border-border bg-card p-8 sm:p-10">
            <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">Training Offered · 30 Youth Leaders</p>
                <h3 className="mt-2 font-display text-2xl tracking-tight text-foreground">
                  Seven foundational leadership &amp; life-skills disciplines.
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('activities')}
                className="link-underline self-start text-sm font-medium text-foreground sm:self-end whitespace-nowrap shrink-0"
              >
                Explore curriculum
              </button>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TRAINING_MODULES.map((mod) => (
                <div key={mod.index} className="border-t border-border/70 pt-3">
                  <span className="font-mono text-xs tabular-nums text-accent">{mod.index}</span>
                  <p className="mt-1 font-display text-lg text-foreground">{mod.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{mod.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sponsorship & Direct Logistics */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
          <div>
            <p className="eyebrow">Sponsor Care &amp; 2026 Camp Budget</p>
            <h2 className="mt-3 font-display text-3xl leading-[1.08] tracking-tight text-foreground sm:text-4xl [text-wrap:balance]">
              Sponsors sustain camp food, toiletries, and nationwide youth access.
            </h2>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground">
              Through faithful sponsors, Vukani Youth Camp provides{' '}
              <strong className="font-semibold text-foreground">food at the camp</strong> and{' '}
              <strong className="font-semibold text-foreground">essential toiletries</strong>{' '}
              alongside flagship logistics—transport, T-shirts, venue hosting, and stationery—so
              young people aged 13–25 across Zimbabwe attend with dignity.
            </p>

            <div className="mt-8 space-y-4">
              {SPONSORSHIP_AREAS.map((area) => (
                <div key={area.index} className="rounded-md border border-border bg-card p-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs tabular-nums text-accent">{area.index}</span>
                    <h3 className="font-display text-lg text-foreground">{area.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{area.detail}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('bookings')}
              className="mt-8 inline-flex min-h-[44px] items-center gap-2.5 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 whitespace-nowrap shrink-0"
            >
              <span>Partner as a Sponsor or Book a Group</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-md border border-border bg-card p-8 sm:p-10">
            <p className="font-display text-4xl leading-none tracking-tight tabular-nums text-primary sm:text-5xl">
              8:00<span className="text-accent">–</span>9:30
            </p>
            <p className="mt-2 text-xs font-medium text-muted-foreground">
              AM to PM · Daily Gate Hours (Prior Arrangement Required)
            </p>

            <dl className="mt-8 space-y-5 border-t border-border pt-7">
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-muted-foreground">Location &amp; Route</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-foreground">
                    {CAMP_INFO.routeSummary}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-muted-foreground">Distance &amp; Drive</dt>
                  <dd className="mt-1 text-sm text-foreground">
                    {CAMP_INFO.distanceFromHarare} · {CAMP_INFO.driveTime} along the Mtoko route
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-muted-foreground">
                    Stays, Cohort &amp; Governance
                  </dt>
                  <dd className="mt-1 text-sm text-foreground">
                    Dormitories, chalets, or camping · 46+ youth (13–25) · 30 youth leaders
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-muted-foreground">Direct Camp Contacts</dt>
                  <dd className="mt-1 font-mono text-xs leading-relaxed tabular-nums text-foreground">
                    {CAMP_INFO.contacts.map((c, idx) => (
                      <span key={c.href}>
                        <a href={c.href} className="hover:underline">
                          {c.display}
                        </a>
                        {idx === 0 && ' · '}
                      </span>
                    ))}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-8 rounded-md bg-secondary/80 p-5">
              <p className="text-xs leading-relaxed text-secondary-foreground">
                Visitor note: Expect a scenic, rustic wilderness setting — power and water access can
                vary seasonally, so groups should confirm practical preparations ahead of arrival.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stakeholder Pathways: Donors, Church Partners, Government Registration */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow">Partnerships &amp; Public Accountability</p>
            <h2 className="mt-3 font-display text-3xl leading-[1.08] tracking-tight sm:text-4xl">
              Built for donors, church partners, and public registration.
            </h2>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-primary-foreground/75">
              Vukani Youth Development Trust operates on a non-profit, non-political, inclusive
              basis with two-signatory bank governance and an Annual General Meeting.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {STAKEHOLDER_PATHWAYS.map((pathway) => (
              <div
                key={pathway.index}
                className="flex flex-col justify-between border-t border-primary-foreground/20 pt-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-xs tabular-nums text-primary-foreground/60">
                      {pathway.index}
                    </span>
                    <span className="text-xs text-primary-foreground/70">{pathway.audience}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl tracking-tight">{pathway.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80">
                    {pathway.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(pathway.index === '03' ? 'about' : 'bookings')
                  }
                  className="group mt-6 inline-flex items-center gap-2 text-xs font-medium text-primary-foreground"
                >
                  <span>{pathway.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step-by-Step Booking Flow */}
      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <p className="eyebrow">How Reservations Work</p>
              <h2 className="mt-3 font-display text-3xl leading-[1.08] tracking-tight text-foreground sm:text-4xl">
                Direct reservations, step by step.
              </h2>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
                Because there is no automated online checkout, every group retreat, school camp, and
                sponsorship contribution is coordinated directly with camp hosts.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('bookings')}
                className="link-underline mt-6 text-sm font-medium text-foreground"
              >
                Open reservation &amp; sponsorship planner
              </button>
            </div>

            <ol className="space-y-6">
              {BOOKING_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="rounded-md border border-border bg-card p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono text-xs tabular-nums text-accent">{item.step}</span>
                    <span className="text-xs text-muted-foreground">{item.window}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {item.items.map((line) => (
                      <li key={line} className="text-sm leading-relaxed text-muted-foreground">
                        {line}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Closing National Faith Statement */}
      <section className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-24">
        <p className="font-display text-2xl leading-snug tracking-tight text-foreground sm:text-3xl md:text-4xl [text-wrap:balance]">
          “{CAMP_INFO.coreConviction}”
        </p>
        <p className="mt-4 text-xs font-medium text-muted-foreground">
          {CAMP_INFO.name} ({CAMP_INFO.tagline}) · Founded by {CAMP_INFO.founders}
        </p>
      </section>
    </div>
  );
}
