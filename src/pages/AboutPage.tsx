import { CampImage } from '../components/CampImage';
import {
  CAMP_IMAGES,
  CAMP_INFO,
  CONSTITUTION_ARTICLES,
  CORE_OBJECTIVES,
  GOVERNANCE_ROLES,
  SPONSORSHIP_AREAS,
  type PageId,
} from '../data/campData';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <p className="eyebrow rise">
            {CAMP_INFO.organizationName} · {CAMP_INFO.established}
          </p>
          <h1 className="rise rise-1 mt-4 max-w-3xl font-display text-4xl leading-[1.04] tracking-tight text-foreground sm:text-5xl [text-wrap:balance]">
            Vision, Governance &amp; Constitution of {CAMP_INFO.trustName}.
          </h1>
          <p className="rise rise-2 mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {CAMP_INFO.tagline}. Founded by {CAMP_INFO.founders}, Vukani equips youth aged 13–25 in
            Murehwa and across the whole of Zimbabwe through 30 trained youth leaders and
            sponsor-supported food and toiletries.
          </p>
        </div>
      </section>

      {/* Organization Profile & Target Group */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="space-y-5 text-[0.95rem] leading-relaxed text-muted-foreground">
            <h2 className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">
              About Vukani Youth Development Initiative
            </h2>
            <p>
              <strong className="font-semibold text-foreground">{CAMP_INFO.organizationName}</strong>{' '}
              ({CAMP_INFO.tagline}) is a youth-led initiative anchored in Murehwa, Zimbabwe,
              dedicated to empowering rural and national youth to arise in purpose, leadership, and
              faith. Using adventure camps, mentorship, school clubs, and life-skills programs, we
              transform <strong className="font-semibold text-foreground">46+ youth</strong> at a
              time within the <strong className="font-semibold text-foreground">13–25 age group</strong>.
            </p>
            <p>
              Founded by{' '}
              <strong className="font-semibold text-foreground">{CAMP_INFO.founders}</strong>,
              Vukani Youth Camp is not only for the Murehwa community—it welcomes young people,
              schools, and churches from across <strong className="font-semibold text-foreground">the whole of Zimbabwe</strong>,
              anchored in the conviction that{' '}
              <em className="italic text-foreground">{CAMP_INFO.coreConviction}</em>
            </p>
            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-md border border-border bg-card p-5">
                <p className="text-xs font-semibold text-accent">Vision</p>
                <p className="mt-2 font-display text-lg leading-snug text-foreground">
                  {CAMP_INFO.visionStatement}
                </p>
              </div>
              <div className="rounded-md border border-border bg-card p-5">
                <p className="text-xs font-semibold text-accent">Mission</p>
                <p className="mt-2 font-display text-lg leading-snug text-foreground">
                  {CAMP_INFO.missionStatement}
                </p>
              </div>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-md border border-border bg-border">
            <div className="bg-card p-6">
              <dt className="text-xs font-medium text-muted-foreground">Founders</dt>
              <dd className="mt-2 font-display text-base leading-snug tracking-tight text-foreground">
                {CAMP_INFO.founders}
              </dd>
            </div>
            <div className="bg-card p-6">
              <dt className="text-xs font-medium text-muted-foreground">Youth Leaders</dt>
              <dd className="mt-2 font-display text-2xl leading-tight tracking-tight tabular-nums text-foreground">
                {CAMP_INFO.youthLeadersCount} Leaders
              </dd>
            </div>
            <div className="bg-card p-6">
              <dt className="text-xs font-medium text-muted-foreground">Target Group</dt>
              <dd className="mt-2 font-display text-lg leading-tight tracking-tight tabular-nums text-foreground">
                Ages 13–25 · 46+ Youth
              </dd>
            </div>
            <div className="bg-card p-6">
              <dt className="text-xs font-medium text-muted-foreground">Flagship Dates</dt>
              <dd className="mt-2 font-display text-lg leading-tight tracking-tight tabular-nums text-foreground">
                {CAMP_INFO.flagshipCampDates}
              </dd>
            </div>
          </dl>
        </div>

        {/* 5 Core Objectives */}
        <div className="mt-16 border-t border-border pt-14">
          <p className="eyebrow">Core Objectives</p>
          <h2 className="mt-3 font-display text-2xl tracking-tight text-foreground sm:text-3xl">
            Five pillars shaping every camp and mentorship cohort.
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_OBJECTIVES.map((obj) => (
              <div key={obj.index} className="rounded-md border border-border bg-card p-6">
                <span className="font-mono text-xs tabular-nums text-accent">{obj.index}</span>
                <h3 className="mt-3 font-display text-lg leading-snug text-foreground">
                  {obj.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {obj.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Constitution / Charter Summary (Articles 1–6) */}
      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow">Constitution &amp; Legal Charter Summary</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-foreground sm:text-4xl">
              Constitution of {CAMP_INFO.trustName}
            </h2>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
              Designed for transparency with donors, church partners, and government registration
              authorities, ensuring every resource serves young people responsibly.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {CONSTITUTION_ARTICLES.map((item) => (
              <div key={item.article} className="rounded-md border border-border bg-card p-7">
                <div className="flex items-baseline justify-between border-b border-border pb-3">
                  <span className="font-mono text-xs tabular-nums text-accent">{item.article}</span>
                  <span className="text-xs font-medium text-muted-foreground">
                    Trust Charter
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl tracking-tight text-foreground">
                  {item.title}
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {item.clauses.map((clause) => (
                    <li key={clause}>{clause}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Governance & Leadership Roles */}
          <div className="mt-14">
            <h3 className="font-display text-2xl tracking-tight text-foreground">
              Leadership &amp; Governance Structure
            </h3>
            <div className="mt-6 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {GOVERNANCE_ROLES.map((gov) => (
                <div key={gov.role} className="bg-card p-6">
                  <p className="text-xs font-semibold text-accent">{gov.role}</p>
                  <p className="mt-2 font-display text-lg leading-snug text-foreground">
                    {gov.holder}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {gov.responsibility}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sponsor Provision & Camp Atmosphere */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow">Sponsor Provision &amp; Dignity</p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-foreground sm:text-4xl">
            Sponsors provide food at the camp, toiletries, and flagship essentials.
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
            Every contribution is governed by our two-signatory financial policy and Annual Financial
            Report.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SPONSORSHIP_AREAS.map((item) => (
            <div key={item.index} className="rounded-md border border-border bg-card p-7">
              <span className="font-mono text-xs tabular-nums text-accent">{item.index}</span>
              <h3 className="mt-3 font-display text-xl tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid items-center gap-12 border-t border-border pt-16 lg:grid-cols-2 lg:gap-16">
          <div className="aspect-[16/10] overflow-hidden rounded-md border border-border">
            <CampImage
              src={CAMP_IMAGES.campfireFellowship}
              alt="Stone campfire circle and thatch pavilion amidst woodland at Vukani Youth Camp"
              fallbackTitle="Campfire & Pavilion"
            />
          </div>

          <div>
            <p className="eyebrow">Atmosphere &amp; Camp Reality</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-foreground">
              Scenic, peaceful, and unapologetically rustic.
            </h2>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground">
              Surrounded by granite outcrops and miombo woodland along the Mtoko highway, Vukani Youth
              Camp offers a restorative space away from city noise for reflection, prayer, outdoor
              challenge, and community fellowship.
            </p>
            <div className="mt-6 rounded-md border border-border bg-card p-6">
              <p className="text-xs font-semibold text-accent">What to Expect on Site</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Facilities operate under rustic wilderness camp conditions. Power and water access
                can vary seasonally, so visiting groups should coordinate practical preparations with{' '}
                <span className="font-mono text-foreground tabular-nums">
                  {CAMP_INFO.contacts[0].display}
                </span>{' '}
                before departure.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => onNavigate('activities')}
            className="min-h-[44px] rounded-md bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 whitespace-nowrap shrink-0"
          >
            View Programs &amp; 2026 Strategic Plan
          </button>
          <button
            type="button"
            onClick={() => onNavigate('bookings')}
            className="min-h-[44px] rounded-md border border-border bg-card px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary whitespace-nowrap shrink-0"
          >
            Sponsor, Partner, or Book a Visit
          </button>
        </div>
      </section>
    </div>
  );
}
