import { useState, type FormEvent } from 'react';
import { Check, Copy, Phone } from 'lucide-react';
import { CAMP_ACTIVITIES, CAMP_INFO, TRAINING_MODULES } from '../data/campData';

type InquiryType = 'group-booking' | 'sponsorship' | 'membership';

export function ReservationPlanner() {
  const [inquiryType, setInquiryType] = useState<InquiryType>('group-booking');
  const [organizationName, setOrganizationName] = useState('');
  const [provinceOrTown, setProvinceOrTown] = useState('');
  const [preferredDates, setPreferredDates] = useState('27–29 June 2026 (Flagship Camp)');
  const [groupSize, setGroupSize] = useState('46');
  const [leaderRatio, setLeaderRatio] = useState('1 adult per 8 youth');
  const [accommodation, setAccommodation] = useState('Dormitories');
  const [catering, setCatering] = useState('Sponsor-supported meals & toiletries');
  const [membershipCategory, setMembershipCategory] = useState('Full Member (Youth 13–25)');
  const [partnerType, setPartnerType] = useState('Donor / Sponsor');
  const [sponsorFocus, setSponsorFocus] = useState<string[]>([
    'Food & Daily Meals at Camp',
    'Essential Toiletries & Personal Care',
  ]);
  const [selectedActivities, setSelectedActivities] = useState<string[]>([
    'Zip-Lining & Burma Bridge',
    'Retreats, Youth Weekends & Omega Gatherings',
  ]);
  const [selectedTraining, setSelectedTraining] = useState<string[]>([
    'Devotion Leading',
    'Facilitation',
    'Team Building',
  ]);
  const [errorMsg, setErrorMsg] = useState('');
  const [showBrief, setShowBrief] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleSelection = (list: string[], setter: (next: string[]) => void, value: string) => {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  };

  const buildBriefText = () => {
    if (inquiryType === 'sponsorship') {
      return [
        'VUKANI YOUTH CAMP — DONOR, CHURCH & PARTNER BRIEF',
        `Trust: ${CAMP_INFO.trustName} (${CAMP_INFO.tagline})`,
        `Founders: ${CAMP_INFO.founders} | Youth Leaders: ${CAMP_INFO.youthLeadersCount}`,
        `Partner Type: ${partnerType}`,
        `Sponsor / Organization: ${organizationName.trim() || 'Not specified'}`,
        `Location / Province: ${provinceOrTown.trim() || 'Zimbabwe'}`,
        `Target Camp / Cycle: ${preferredDates.trim() || '27–29 June 2026 Flagship Camp'}`,
        `Budget & Provision Areas: ${sponsorFocus.length ? sponsorFocus.join(', ') : 'General Camp Support'}`,
        `Governance: Non-profit, two-signatory Trust account & Annual Financial Report`,
        `Call to Coordinate: +263 781 946 500 / +263 775 001 162`,
      ].join('\n');
    }

    if (inquiryType === 'membership') {
      return [
        'VUKANI YOUTH DEVELOPMENT TRUST — MEMBERSHIP & CLUB BRIEF',
        `Applicant / School / Youth Name: ${organizationName.trim() || 'Not specified'}`,
        `District / Province: ${provinceOrTown.trim() || 'Murehwa / Zimbabwe'}`,
        `Membership / Participation Track: ${membershipCategory}`,
        `Target Age Group: 13–25 years (or Adult Volunteer / Mentor)`,
        `Program Interest: ${selectedTraining.length ? selectedTraining.join(', ') : 'Annual Camp & Vukani School Clubs'}`,
        `Call to Register: +263 781 946 500 / +263 775 001 162`,
      ].join('\n');
    }

    return [
      'VUKANI YOUTH CAMP — GROUP RESERVATION BRIEF',
      `Organization: ${CAMP_INFO.organizationName} (${CAMP_INFO.tagline})`,
      `Group / School / Church: ${organizationName.trim() || 'Not specified'}`,
      `Community / Province: ${provinceOrTown.trim() || 'Zimbabwe'}`,
      `Preferred Dates: ${preferredDates.trim() || 'To be confirmed'}`,
      `Estimated Group Size: ${groupSize || 'TBD'} (${leaderRatio})`,
      `Accommodation Preference: ${accommodation}`,
      `Meals & Provision: ${catering}`,
      `Requested Activities: ${selectedActivities.length ? selectedActivities.join(', ') : 'General Program'}`,
      `Training Modules: ${selectedTraining.length ? selectedTraining.join(', ') : 'None selected'}`,
      `Route: 65 km from Harare via Mtoko Rd, 2½ km from Domborembudzi (Pacross), opp. Army Barrack`,
      `Call to Confirm: +263 781 946 500 / +263 775 001 162`,
    ].join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!organizationName.trim()) {
      setErrorMsg(
        inquiryType === 'sponsorship'
          ? 'Please enter your name, church, or organization before generating your partnership brief.'
          : inquiryType === 'membership'
            ? 'Please enter your name or school name before generating your membership brief.'
            : 'Please enter your school, church, or group name before generating your call brief.'
      );
      return;
    }
    if (inquiryType === 'group-booking' && !preferredDates.trim()) {
      setErrorMsg(
        'Please enter your preferred arrival dates (or write "Flexible") so camp coordinators can check availability.'
      );
      return;
    }
    setErrorMsg('');
    setShowBrief(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-md border border-border bg-card p-6 sm:p-10">
      <div className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow">Direct Inquiry Planner</p>
          <h3 className="mt-2 font-display text-2xl tracking-tight text-foreground sm:text-3xl">
            Prepare a camp booking, sponsorship, or membership brief
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-md border border-border bg-secondary p-1 self-start lg:self-end">
          <button
            type="button"
            onClick={() => {
              setInquiryType('group-booking');
              setShowBrief(false);
              setErrorMsg('');
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              inquiryType === 'group-booking'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Group Camp Stay
          </button>
          <button
            type="button"
            onClick={() => {
              setInquiryType('sponsorship');
              setShowBrief(false);
              setErrorMsg('');
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              inquiryType === 'sponsorship'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Sponsor &amp; Partner
          </button>
          <button
            type="button"
            onClick={() => {
              setInquiryType('membership');
              setShowBrief(false);
              setErrorMsg('');
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              inquiryType === 'membership'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Join / Vukani Club
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6" noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="org-name" className="block text-xs font-medium text-foreground">
              {inquiryType === 'sponsorship'
                ? '01. Donor, Church, or Partner Name'
                : inquiryType === 'membership'
                  ? '01. Youth Applicant, Volunteer, or School Name'
                  : '01. School, Church, or Group Name'}
            </label>
            <input
              id="org-name"
              type="text"
              value={organizationName}
              onChange={(e) => setOrganizationName(e.target.value)}
              placeholder={
                inquiryType === 'sponsorship'
                  ? 'e.g. Grace Fellowship / Community Donor'
                  : inquiryType === 'membership'
                    ? 'e.g. Tendai Moyo / Murehwa High School'
                    : 'e.g. Murehwa High / Harare Youth Fellowship'
              }
              className="mt-2 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="province-town" className="block text-xs font-medium text-foreground">
              02. District, Town, or Province in Zimbabwe
            </label>
            <input
              id="province-town"
              type="text"
              value={provinceOrTown}
              onChange={(e) => setProvinceOrTown(e.target.value)}
              placeholder="e.g. Murehwa, Harare, Mutare, Bulawayo, Gweru"
              className="mt-2 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        {inquiryType === 'group-booking' && (
          <>
            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label htmlFor="preferred-dates" className="block text-xs font-medium text-foreground">
                  03. Preferred Arrival Dates
                </label>
                <input
                  id="preferred-dates"
                  type="text"
                  value={preferredDates}
                  onChange={(e) => setPreferredDates(e.target.value)}
                  placeholder="e.g. 27–29 June 2026"
                  className="mt-2 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="group-size" className="block text-xs font-medium text-foreground">
                  04. Estimated Group Size
                </label>
                <input
                  id="group-size"
                  type="number"
                  min={5}
                  max={500}
                  value={groupSize}
                  onChange={(e) => setGroupSize(e.target.value)}
                  className="mt-2 w-full rounded-md border border-border bg-background px-3.5 py-2.5 font-mono text-sm tabular-nums text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="leader-ratio" className="block text-xs font-medium text-foreground">
                  05. Adult-to-Youth Ratio
                </label>
                <select
                  id="leader-ratio"
                  value={leaderRatio}
                  onChange={(e) => setLeaderRatio(e.target.value)}
                  className="mt-2 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
                >
                  <option value="1 adult per 8 youth">1 adult per 8 youth</option>
                  <option value="1 adult per 10 youth">1 adult per 10 youth</option>
                  <option value="1 adult per 5 youth">1 adult per 5 youth</option>
                  <option value="All-adult / Youth Leaders cohort">
                    All-adult / Youth Leaders cohort
                  </option>
                </select>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="accommodation-select" className="block text-xs font-medium text-foreground">
                  06. Accommodation Preference
                </label>
                <select
                  id="accommodation-select"
                  value={accommodation}
                  onChange={(e) => setAccommodation(e.target.value)}
                  className="mt-2 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
                >
                  <option value="Dormitories">Dormitories (Youth &amp; School Groups)</option>
                  <option value="Chalets">Chalets (Leaders &amp; Supervisors)</option>
                  <option value="Camping">Camping Grounds</option>
                </select>
              </div>

              <div>
                <label htmlFor="catering-select" className="block text-xs font-medium text-foreground">
                  07. Meals &amp; Provision Arrangement
                </label>
                <select
                  id="catering-select"
                  value={catering}
                  onChange={(e) => setCatering(e.target.value)}
                  className="mt-2 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
                >
                  <option value="Sponsor-supported meals & toiletries">
                    Sponsor-supported meals &amp; toiletries (if eligible)
                  </option>
                  <option value="Catered dining">Catered dining</option>
                  <option value="Self-catering">Self-catering</option>
                </select>
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-foreground">
                08. Adventure &amp; Retreat Activities
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {CAMP_ACTIVITIES.map((activity) => {
                  const selected = selectedActivities.includes(activity.title);
                  return (
                    <button
                      key={activity.id}
                      type="button"
                      onClick={() =>
                        toggleSelection(selectedActivities, setSelectedActivities, activity.title)
                      }
                      className={`min-h-[40px] rounded-md border px-3.5 py-2 text-xs transition-colors whitespace-nowrap shrink-0 ${
                        selected
                          ? 'border-accent bg-accent text-accent-foreground font-medium'
                          : 'border-border bg-background text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {activity.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-foreground">
                09. Training Offered Modules (Mentored by 30 Youth Leaders)
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {TRAINING_MODULES.map((mod) => {
                  const selected = selectedTraining.includes(mod.title);
                  return (
                    <button
                      key={mod.index}
                      type="button"
                      onClick={() => toggleSelection(selectedTraining, setSelectedTraining, mod.title)}
                      className={`min-h-[40px] rounded-md border px-3.5 py-2 text-xs transition-colors whitespace-nowrap shrink-0 ${
                        selected
                          ? 'border-primary bg-primary text-primary-foreground font-medium'
                          : 'border-border bg-background text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {mod.title}
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {inquiryType === 'sponsorship' && (
          <div className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="partner-type" className="block text-xs font-medium text-foreground">
                  03. Stakeholder Role
                </label>
                <select
                  id="partner-type"
                  value={partnerType}
                  onChange={(e) => setPartnerType(e.target.value)}
                  className="mt-2 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
                >
                  <option value="Donor / Sponsor">Donor / Sponsor</option>
                  <option value="Church Partner">Church Partner</option>
                  <option value="Government / Registration Authority">
                    Government / Registration Authority
                  </option>
                  <option value="School / Community Partner">School / Community Partner</option>
                </select>
              </div>

              <div>
                <label htmlFor="sponsor-dates" className="block text-xs font-medium text-foreground">
                  04. Target Camp Cycle
                </label>
                <input
                  id="sponsor-dates"
                  type="text"
                  value={preferredDates}
                  onChange={(e) => setPreferredDates(e.target.value)}
                  placeholder="e.g. 27–29 June 2026 Flagship Camp"
                  className="mt-2 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-foreground">
                05. Budget &amp; Provision Areas to Support
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {[
                  'Food & Daily Meals at Camp',
                  'Essential Toiletries & Personal Care',
                  'Transport for Youth Across Zimbabwe',
                  'Camp T-Shirts & Stationery',
                  'Venue Hosting & Camp Leaders Training',
                ].map((area) => {
                  const selected = sponsorFocus.includes(area);
                  return (
                    <button
                      key={area}
                      type="button"
                      onClick={() => toggleSelection(sponsorFocus, setSponsorFocus, area)}
                      className={`min-h-[40px] rounded-md border px-3.5 py-2 text-xs transition-colors whitespace-nowrap shrink-0 ${
                        selected
                          ? 'border-accent bg-accent text-accent-foreground font-medium'
                          : 'border-border bg-background text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {area}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {inquiryType === 'membership' && (
          <div className="space-y-5">
            <div>
              <label htmlFor="membership-cat" className="block text-xs font-medium text-foreground">
                03. Trust Membership or Program Track (Article 3)
              </label>
              <select
                id="membership-cat"
                value={membershipCategory}
                onChange={(e) => setMembershipCategory(e.target.value)}
                className="mt-2 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none"
              >
                <option value="Full Member (Youth 13–25)">
                  Full Member — Youth Registration (Ages 13–25)
                </option>
                <option value="Vukani School Club Inquiry">
                  Vukani School Club Participation
                </option>
                <option value="Camp Leader / Volunteer">
                  Camp Leader / Adult Volunteer (Article 3)
                </option>
              </select>
            </div>

            <div>
              <span className="block text-xs font-medium text-foreground">
                04. Areas of Interest
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {TRAINING_MODULES.map((mod) => {
                  const selected = selectedTraining.includes(mod.title);
                  return (
                    <button
                      key={mod.index}
                      type="button"
                      onClick={() => toggleSelection(selectedTraining, setSelectedTraining, mod.title)}
                      className={`min-h-[40px] rounded-md border px-3.5 py-2 text-xs transition-colors whitespace-nowrap shrink-0 ${
                        selected
                          ? 'border-primary bg-primary text-primary-foreground font-medium'
                          : 'border-border bg-background text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {mod.title}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {errorMsg && (
          <p role="alert" className="rounded-md border border-accent/50 bg-secondary px-4 py-3 text-sm text-foreground">
            {errorMsg}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="submit"
            className="min-h-[44px] rounded-md bg-primary px-6 py-2.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 whitespace-nowrap shrink-0"
          >
            Generate Call Summary
          </button>
          <span className="text-xs text-muted-foreground">
            Prepares a ready-to-share checklist for direct phone confirmation with camp coordinators.
          </span>
        </div>
      </form>

      {showBrief && (
        <div className="mt-8 border-t border-border pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="eyebrow">Ready to Share</p>
              <h4 className="mt-1 font-display text-xl text-foreground">
                {inquiryType === 'sponsorship'
                  ? 'Your Sponsorship & Partner Brief'
                  : inquiryType === 'membership'
                    ? 'Your Membership & Club Brief'
                    : 'Your Reservation Brief'}
              </h4>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary whitespace-nowrap shrink-0"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied to clipboard' : 'Copy brief'}</span>
            </button>
          </div>

          <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-md border border-border bg-secondary/50 p-5 font-mono text-xs leading-relaxed text-foreground">
            {buildBriefText()}
          </pre>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {CAMP_INFO.contacts.map((contact, idx) => (
              <a
                key={contact.href}
                href={contact.href}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-md px-5 py-2.5 font-mono text-xs tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                  idx === 0
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                    : 'border border-border bg-background text-foreground hover:bg-secondary'
                }`}
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call {contact.display}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
