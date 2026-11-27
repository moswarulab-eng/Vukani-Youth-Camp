import { Clock, HeartHandshake, MapPin, Phone } from 'lucide-react';
import { ReservationPlanner } from '../components/ReservationPlanner';
import {
  ACCOMMODATIONS,
  BOOKING_STEPS,
  CAMP_INFO,
  STAKEHOLDER_PATHWAYS,
} from '../data/campData';

export function BookingsPage() {
  return (
    <div>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <p className="eyebrow rise">Reservations, Sponsorships &amp; Partnerships</p>
          <h1 className="rise rise-1 mt-4 max-w-3xl font-display text-4xl leading-[1.04] tracking-tight text-foreground sm:text-5xl [text-wrap:balance]">
            Group bookings, donor support, church partnerships, and Trust inquiries.
          </h1>
          <p className="rise rise-2 mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Vukani Youth Camp does not use an automated online checkout. Walk-ins are generally not
            accommodated — call ahead to reserve group dates, register for the 27–29 June 2026
            Flagship Camp, or sponsor camp food, toiletries, transport, T-shirts, venue, and
            stationery.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-md border border-border bg-card p-8 sm:p-10">
            <p className="eyebrow">Camp Coordination Office</p>
            <h2 className="mt-3 font-display text-2xl tracking-tight text-foreground">
              {CAMP_INFO.name} · {CAMP_INFO.trustName}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Founded by {CAMP_INFO.founders} · {CAMP_INFO.distanceFromHarare} (
              {CAMP_INFO.driveTime})
            </p>

            <dl className="mt-8 space-y-5 border-t border-border pt-6">
              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-muted-foreground">Direct Camp Lines</dt>
                  <dd className="mt-1 space-y-1 font-mono text-sm tabular-nums text-foreground">
                    {CAMP_INFO.contacts.map((contact) => (
                      <div key={contact.href}>
                        <a href={contact.href} className="hover:underline">
                          {contact.display}
                        </a>
                      </div>
                    ))}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-muted-foreground">Gate Hours</dt>
                  <dd className="mt-1 text-sm text-foreground">{CAMP_INFO.gateHours}</dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-muted-foreground">Highway Landmarks</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-foreground">
                    {CAMP_INFO.routeSummary}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="rounded-md border border-border bg-card p-8 sm:p-10">
            <p className="eyebrow">Sponsorship &amp; National Reach</p>
            <h2 className="mt-3 font-display text-2xl tracking-tight text-foreground">
              Sponsor Food, Toiletries &amp; 2026 Flagship Essentials
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {CAMP_INFO.nationalReachNote}
            </p>

            <dl className="mt-8 space-y-5 border-t border-border pt-6">
              <div className="flex items-start gap-4">
                <HeartHandshake className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-muted-foreground">
                    What Sponsors Provide
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-foreground">
                    Sponsors help cover <strong className="font-semibold">food at the camp</strong>{' '}
                    (daily meals for youth cohorts) and{' '}
                    <strong className="font-semibold">essential toiletries</strong> (soap,
                    toothpaste, sanitary care, personal hygiene kits), alongside 2026 flagship
                    transport, T-shirts, venue costs, and stationery.
                  </dd>
                </div>
              </div>

              <div className="rounded-md bg-secondary/70 p-4">
                <p className="text-xs font-medium text-foreground">Financial &amp; Trust Governance</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Operated under the Constitution of {CAMP_INFO.trustName}: all funds serve youth
                  objectives, bank accounts require two signatories, and an Annual Financial Report
                  is presented at the AGM.
                </p>
              </div>
            </dl>
          </div>
        </div>

        {/* Stakeholder Pathways */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {STAKEHOLDER_PATHWAYS.map((pathway) => (
            <div key={pathway.index} className="rounded-md border border-border bg-card p-6">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-xs tabular-nums text-accent">{pathway.index}</span>
                <span className="text-xs font-medium text-muted-foreground">
                  {pathway.audience}
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl tracking-tight text-foreground">
                {pathway.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pathway.description}
              </p>
            </div>
          ))}
        </div>

        {/* Accommodation & Provision */}
        <div className="mt-16">
          <p className="eyebrow">Accommodation &amp; Provision</p>
          <h2 className="mt-3 font-display text-2xl tracking-tight text-foreground sm:text-3xl">
            Stay options for schools, churches, and national youth camps.
          </h2>

          <div className="mt-8 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
            {ACCOMMODATIONS.map((stay) => (
              <div key={stay.name} className="bg-card p-8">
                <p className="text-xs font-medium text-accent">{stay.audience}</p>
                <h3 className="mt-3 font-display text-2xl tracking-tight text-foreground">
                  {stay.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {stay.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm text-muted-foreground">
            Both <strong className="font-semibold text-foreground">catered dining</strong>{' '}
            (including sponsor-supported food and toiletries for qualifying youth programs) and{' '}
            <strong className="font-semibold text-foreground">self-catering</strong> group
            arrangements can be coordinated when calling camp staff.
          </p>
        </div>

        {/* Interactive Call Summary Builder */}
        <div className="mt-16">
          <ReservationPlanner />
        </div>

        {/* 4-Step Checklist */}
        <div className="mt-20 border-t border-border pt-16">
          <div className="max-w-2xl">
            <p className="eyebrow">Reservation Checklist</p>
            <h2 className="mt-3 font-display text-2xl tracking-tight text-foreground sm:text-3xl">
              Four steps from inquiry to camp arrival.
            </h2>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {BOOKING_STEPS.map((item) => (
              <div key={item.step} className="rounded-md border border-border bg-card p-7">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs tabular-nums text-accent">{item.step}</span>
                  <span className="text-xs text-muted-foreground">{item.window}</span>
                </div>
                <h3 className="mt-3 font-display text-xl text-foreground">{item.title}</h3>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {item.items.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
