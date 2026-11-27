import { useState } from 'react';
import { Check, Copy, Navigation, Phone, ShieldAlert } from 'lucide-react';
import { CampImage } from '../components/CampImage';
import { CAMP_IMAGES, CAMP_INFO, type PageId } from '../data/campData';

interface DirectionsPageProps {
  onNavigate: (page: PageId) => void;
}

export function DirectionsPage({ onNavigate }: DirectionsPageProps) {
  const [copiedRoute, setCopiedRoute] = useState(false);

  const routeClipboardText = [
    'VUKANI YOUTH CAMP — ROUTE & LANDMARK GUIDE',
    'Distance: 65 km from Harare (approx. 1 hr 24 mins drive)',
    ...CAMP_INFO.routeLandmarks.map((step, i) => `${i + 1}. ${step}`),
    `Gate Hours: ${CAMP_INFO.gateHours}`,
    `Camp Contacts: +263 781 946 500 / +263 775 001 162`,
  ].join('\n');

  const handleCopyRoute = async () => {
    try {
      await navigator.clipboard.writeText(routeClipboardText);
      setCopiedRoute(true);
      setTimeout(() => setCopiedRoute(false), 2500);
    } catch {
      setCopiedRoute(false);
    }
  };

  return (
    <div>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <p className="eyebrow rise">Directions &amp; Arrival Guide</p>
          <h1 className="rise rise-1 mt-4 max-w-3xl font-display text-4xl leading-[1.04] tracking-tight text-foreground sm:text-5xl [text-wrap:balance]">
            65 km from Harare along the Mtoko highway.
          </h1>
          <p className="rise rise-2 mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Whether traveling from the Murehwa community or driving in from any province across
            Zimbabwe, review highway landmarks, gate hours, and rustic camp preparations before
            departure.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <p className="eyebrow">Harare – Mtoko Route</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-foreground sm:text-4xl">
              Step-by-step highway landmarks.
            </h2>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
              Follow the Mtoko road out of Harare for{' '}
              <strong className="font-semibold text-foreground">65 km</strong> (approximately{' '}
              <strong className="font-semibold text-foreground">1 hr 24 mins drive</strong>).
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border">
              <div className="bg-card p-5">
                <dt className="text-xs font-medium text-muted-foreground">Distance from Harare</dt>
                <dd className="mt-2 font-display text-2xl tabular-nums text-foreground">65 km</dd>
              </div>
              <div className="bg-card p-5">
                <dt className="text-xs font-medium text-muted-foreground">Estimated Drive</dt>
                <dd className="mt-2 font-display text-2xl tabular-nums text-foreground">
                  1 hr 24 mins
                </dd>
              </div>
              <div className="col-span-2 bg-card p-5">
                <dt className="text-xs font-medium text-muted-foreground">
                  Camp Direct Contacts
                </dt>
                <dd className="mt-2 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm tabular-nums text-foreground">
                  {CAMP_INFO.contacts.map((contact) => (
                    <a key={contact.href} href={contact.href} className="hover:underline">
                      {contact.display}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyRoute}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 whitespace-nowrap shrink-0"
              >
                {copiedRoute ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copiedRoute ? 'Directions copied' : 'Copy directions for driver'}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('bookings')}
                className="inline-flex min-h-[44px] items-center rounded-md border border-border bg-card px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary whitespace-nowrap shrink-0"
              >
                Plan group booking
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-md border border-border bg-card p-8">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2.5">
                  <Navigation className="h-4 w-4 text-accent" aria-hidden="true" />
                  <h3 className="font-display text-xl text-foreground">Route Waypoints</h3>
                </div>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">5 Stops</span>
              </div>

              <ol className="mt-6 space-y-5">
                {CAMP_INFO.routeLandmarks.map((landmark, index) => (
                  <li key={landmark} className="flex items-start gap-4">
                    <span className="font-mono text-xs tabular-nums text-accent pt-0.5">
                      0{index + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-foreground">{landmark}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="aspect-[16/10] overflow-hidden rounded-md border border-border">
              <CampImage
                src={CAMP_IMAGES.burmaBridge}
                alt="High-ropes Burma Bridge adventure course at Vukani Youth Camp"
                fallbackTitle="Vukani Adventure Grounds"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-md border border-border bg-card p-8">
              <div className="flex items-start gap-4">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="eyebrow">Practical Preparation</p>
                  <h3 className="mt-2 font-display text-xl text-foreground">
                    Rustic Conditions &amp; Prior Clearance
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Gate hours run {CAMP_INFO.gateHours}. Walk-ins are generally not accommodated.
                    Because facilities operate in a scenic rural wilderness environment, seasonal
                    variations in power and water access can occur — call ahead so our 30 youth
                    leaders can prepare for your group.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-md border border-border bg-card p-8">
              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="eyebrow">Food &amp; Toiletries Support</p>
                  <h3 className="mt-2 font-display text-xl text-foreground">
                    Serving Youth Across All of Zimbabwe
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Vukani Youth Camp welcomes groups from every province of Zimbabwe. Sponsors
                    contribute food at the camp and essential toiletries for youth camps—reach out
                    on{' '}
                    <a
                      href={CAMP_INFO.contacts[0].href}
                      className="font-mono text-foreground underline underline-offset-4"
                    >
                      {CAMP_INFO.contacts[0].display}
                    </a>{' '}
                    to coordinate transport, meals, or donations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
