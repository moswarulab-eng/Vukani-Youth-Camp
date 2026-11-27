import { CAMP_INFO, type PageId } from '../data/campData';

interface SiteFooterProps {
  onNavigate: (page: PageId) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.35fr_0.85fr_1.1fr_1.1fr]">
          <div>
            <p className="font-display text-xl tracking-tight text-primary-foreground">
              {CAMP_INFO.name}
            </p>
            <p className="mt-1 text-xs italic text-primary-foreground/75">
              {CAMP_INFO.organizationName} · {CAMP_INFO.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-foreground/80">
              Founded by {CAMP_INFO.founders} ({CAMP_INFO.established}). Guiding 46+ youth (ages
              13–25) from Murehwa and across the whole of Zimbabwe through 30 trained youth leaders
              and sponsor-supported food and toiletries.
            </p>
            <p className="mt-5 text-xs text-primary-foreground/65">
              {CAMP_INFO.trustName} · Non-profit · Non-political · Inclusive
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium text-primary-foreground/65">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-sm text-primary-foreground/85 transition-colors hover:text-primary-foreground"
                >
                  Vision, Mission &amp; Charter
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('activities')}
                  className="text-sm text-primary-foreground/85 transition-colors hover:text-primary-foreground"
                >
                  Programs &amp; 2026 Plan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('bookings')}
                  className="text-sm text-primary-foreground/85 transition-colors hover:text-primary-foreground"
                >
                  Bookings, Donors &amp; Partners
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('directions')}
                  className="text-sm text-primary-foreground/85 transition-colors hover:text-primary-foreground"
                >
                  Route &amp; Landmarks
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium text-primary-foreground/65">Direct Camp Lines</h3>
            <p className="mt-4 font-mono text-sm leading-relaxed tabular-nums text-primary-foreground/95">
              {CAMP_INFO.contacts.map((contact, idx) => (
                <span key={contact.href}>
                  <a href={contact.href} className="hover:underline">
                    {contact.display}
                  </a>
                  {idx === 0 && <br />}
                </span>
              ))}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-primary-foreground/75">
              Gate Hours: {CAMP_INFO.gateHours}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-primary-foreground/75">
              Flagship Camp: {CAMP_INFO.flagshipCampDates} · Food, toiletries, transport, T-shirts,
              venue &amp; stationery sponsorships welcome.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium text-primary-foreground/65">Camp Location</h3>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/85">
              65 km from Harare · Mtoko Rd
              <br />
              Past Juru Shopping Center &amp; bridge to Mtoko
              <br />
              2½ km from Domborembudzi (Pacross), opposite Army Barrack
            </p>
            <p className="mt-4 text-xs leading-relaxed text-primary-foreground/70">
              Approx. 1 hr 24 mins drive from Harare · Murehwa District, Zimbabwe
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {CAMP_INFO.name} ({CAMP_INFO.trustName}) · Founded by {CAMP_INFO.founders}.
          </p>
          <p className="italic">{CAMP_INFO.coreConviction}</p>
        </div>
      </div>
    </footer>
  );
}
