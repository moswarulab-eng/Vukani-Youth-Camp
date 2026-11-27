export type PageId = 'home' | 'about' | 'activities' | 'bookings' | 'directions';

export const CAMP_IMAGES = {
  heroKopjes: '/src/assets/images/hero_vukani_kopjes_1795599705000.jpg',
  burmaBridge: '/src/assets/images/vukani_burma_bridge_1795599704389.jpg',
  canoeingDam: '/src/assets/images/vukani_canoeing_dam_1795599706023.jpg',
  campfireFellowship: '/src/assets/images/vukani_campfire_fellowship_1795599706392.jpg',
} as const;

export const CAMP_INFO = {
  name: 'Vukani Youth Camp',
  organizationName: 'Vukani Youth Development Initiative',
  trustName: 'Vukani Youth Development Trust',
  tagline: 'Arise & Adventure — Simukai',
  established: 'Est. 2026',
  founders: 'Thulani Sibanda, Juliet Kachepa, and Thandiwe Sibanda',
  youthLeadersCount: 30,
  initialCohortTarget: '46+ youth (ages 13–25)',
  flagshipCampDates: '27–29 June 2026',
  region: 'Murehwa, Zimbabwe · Serving All of Zimbabwe',
  distanceFromHarare: '65 km from Harare',
  driveTime: 'Approx. 1 hr 24 mins drive',
  routeSummary:
    '65 km from Harare along the Mtoko route — past Juru Shopping Center and across the bridge toward Mtoko, approximately 2½ km from Domborembudzi Business Center (Pacross), opposite the Army Barrack.',
  gateHours: '8:00 AM – 9:30 PM daily (prior arrangement required)',
  visionStatement:
    'A generation of youth who arise, shine, and transform Murehwa and the whole of Zimbabwe.',
  missionStatement:
    'To equip, inspire, and journey with youth through camps, adventure, and mentorship.',
  coreConviction: 'The foundation of a good nation is rooted in God.',
  nationalReachNote:
    'While anchored in Murehwa district, Vukani Youth Camp is not only for the Murehwa community — it welcomes young people, schools, and churches from across the whole of Zimbabwe.',
  sponsorshipSummary:
    'Dedicated camp sponsors generously provide food at the camp and essential toiletries alongside flagship camp essentials (transport, T-shirts, venue, and stationery), ensuring every young person can participate with dignity.',
  contacts: [
    {
      label: 'Camp Inquiry Line 1',
      display: '+263 781 946 500',
      href: 'tel:+263781946500',
    },
    {
      label: 'Camp Inquiry Line 2',
      display: '+263 775 001 162',
      href: 'tel:+263775001162',
    },
  ],
  routeLandmarks: [
    'Depart Harare heading northeast along the Mtoko (Mutoko) highway (approx. 65 km / 1 hr 24 mins drive)',
    'Pass Juru Shopping Center and continue along the Murehwa corridor',
    'Cross the bridge toward Mtoko',
    'Continue approximately 2½ km from Domborembudzi Business Center (Pacross)',
    'Vukani Youth Camp entrance is located opposite the Army Barrack',
  ],
} as const;

export const KEY_METRICS = [
  {
    value: '30',
    label: 'Youth leaders',
  },
  {
    value: '46+',
    label: 'Youth cohort (ages 13–25)',
  },
  {
    value: '27–29 Jun',
    label: '2026 Flagship Camp',
  },
  {
    value: '65 km',
    label: 'From Harare on Mtoko Rd',
  },
] as const;

export const CORE_OBJECTIVES = [
  {
    index: '01',
    title: 'Youth Empowerment & Leadership',
    description:
      'Developing confident, accountable young leaders through outdoor challenge, peer mentorship, and school clubs.',
  },
  {
    index: '02',
    title: 'Spiritual Growth & Character',
    description:
      'Grounding young lives in scripture, devotion leading, and integrity because the foundation of a good nation is rooted in God.',
  },
  {
    index: '03',
    title: 'Education Support & Talent',
    description:
      'Unlocking academic motivation, entrepreneurship, and practical life skills for rural and urban youth across Zimbabwe.',
  },
  {
    index: '04',
    title: 'Community Service & Transformation',
    description:
      'Mobilizing campers to give back through structured community service days in Murehwa and their home provinces.',
  },
  {
    index: '05',
    title: 'Safe Spaces for Fellowship & Adventure',
    description:
      'Providing a welcoming, non-political, inclusive wilderness environment where 13–25 year olds grow together safely.',
  },
] as const;

export const CORE_PROGRAMS = [
  {
    index: '01',
    title: 'Annual Vukani Camp',
    schedule: 'Flagship: 27–29 June 2026',
    description:
      'Our flagship three-day residential adventure and discipleship gathering uniting 46+ youth from Murehwa and across Zimbabwe.',
  },
  {
    index: '02',
    title: 'Camp Leaders Camp',
    schedule: 'Quarter 1 · Leadership Formation',
    description:
      'Intensive facilitator training equipping our 30 youth leaders (starting with the founding team of 10 Camp Leaders) in safety, devotion leading, and mentoring.',
  },
  {
    index: '03',
    title: 'Vukani Clubs in Schools',
    schedule: 'Quarter 3 Launch · 2 Initial Schools',
    description:
      'Ongoing school-based mentorship circles and monthly fellowship meetings sustaining growth long after camp ends.',
  },
  {
    index: '04',
    title: 'Community Service Days',
    schedule: 'Year-Round · Local Action',
    description:
      'Youth-led service projects where campers apply stewardship and servant leadership within Murehwa and surrounding communities.',
  },
] as const;

export interface CampActivity {
  id: string;
  index: string;
  title: string;
  category: 'Adventure' | 'Wilderness' | 'Retreats';
  summary: string;
  details: string;
  meta: string;
  image: string;
  imageAlt: string;
}

export const CAMP_ACTIVITIES: CampActivity[] = [
  {
    id: 'zipline-burma-bridge',
    index: '01',
    title: 'Zip-Lining & Burma Bridge',
    category: 'Adventure',
    summary:
      'High-ropes obstacle courses, the signature Burma Bridge, and guided zip-line runs designed to build courage and mutual trust.',
    details:
      'Facilitated in group rotations amidst woodland trees and granite boulders, helping young people overcome fear with peer encouragement and trained safety supervision.',
    meta: 'High Ropes · Facilitated Safety Gear',
    image: CAMP_IMAGES.burmaBridge,
    imageAlt:
      'Youth participant crossing a suspended rope Burma Bridge amidst woodland trees and granite boulders at Vukani Youth Camp',
  },
  {
    id: 'wilderness-hiking',
    index: '02',
    title: 'Granite Kopje Hiking & Exploration',
    category: 'Wilderness',
    summary:
      'Guided trails winding across Mashonaland granite outcrops, miombo woodland valleys, and quiet scenic viewpoints.',
    details:
      'Routes scale from reflective morning prayer walks for church retreats to endurance navigation hikes for school leadership cohorts from across Zimbabwe.',
    meta: 'Guided Trails · Granite Kopjes & Woodland',
    image: CAMP_IMAGES.heroKopjes,
    imageAlt:
      'Golden sunrise over granite kopjes and miombo woodland in Mashonaland East near Vukani Youth Camp',
  },
  {
    id: 'canoeing-water',
    index: '03',
    title: 'Canoeing & Water Skills',
    category: 'Wilderness',
    summary:
      'Calm-water paddling sessions fostering coordination, balance, and stillness in nature.',
    details:
      'Campers learn tandem paddling technique, water safety protocols, and collaborative navigation across calm dam waters.',
    meta: 'Tandem Canoes · Calm Valley Water',
    image: CAMP_IMAGES.canoeingDam,
    imageAlt:
      'Tandem canoes resting along a calm rural dam shoreline framed by granite hills and acacia trees in Zimbabwe',
  },
  {
    id: 'retreats-fellowship',
    index: '04',
    title: 'Retreats, Youth Weekends & Omega Gatherings',
    category: 'Retreats',
    summary:
      'Structured team-building exercises, school leadership camps, church retreats, and regional Omega gatherings rooted in God.',
    details:
      'Gathered around the stone campfire circle and thatch pavilion for morning devotions, counselling, games, and national youth fellowship.',
    meta: 'Youth Weekends · School & Church Camps',
    image: CAMP_IMAGES.campfireFellowship,
    imageAlt:
      'Young people gathered around a stone campfire circle beside a thatch-roof timber pavilion at Vukani Youth Camp',
  },
];

export interface TrainingModule {
  index: string;
  title: string;
  focus: string;
}

export const TRAINING_MODULES: TrainingModule[] = [
  {
    index: '01',
    title: 'Facilitation',
    focus:
      'Equipping our 30 youth leaders and visiting mentors to guide group dialogue, reflection circles, and participatory workshops.',
  },
  {
    index: '02',
    title: 'Life Skills',
    focus:
      'Practical everyday resilience, wise decision-making, entrepreneurship, and personal responsibility for young Zimbabweans.',
  },
  {
    index: '03',
    title: 'Safety',
    focus:
      'Outdoor risk awareness, high-ropes and water safety protocols, and attentive camp supervision.',
  },
  {
    index: '04',
    title: 'Devotion Leading',
    focus:
      'Preparing youth and leaders to lead thoughtful morning devotions, scripture reflection, and prayer rooted in God.',
  },
  {
    index: '05',
    title: 'Games',
    focus:
      'Structured outdoor games and icebreakers that spark joy, inclusion, and active participation across communities.',
  },
  {
    index: '06',
    title: 'Counselling',
    focus:
      'Compassionate peer support, active listening, and mentorship that strengthens emotional and spiritual wellbeing.',
  },
  {
    index: '07',
    title: 'Team Building',
    focus:
      'Collaborative challenge tasks and obstacle-course debriefs that build trust, humility, and national unity.',
  },
];

export const CONSTITUTION_ARTICLES = [
  {
    article: 'Article 1',
    title: 'Name',
    clauses: [
      'The organization shall be called Vukani Youth Development Trust, operating camp programs under Vukani Youth Camp (Arise & Adventure — Simukai).',
    ],
  },
  {
    article: 'Article 2',
    title: 'Objectives',
    clauses: [
      'a) To promote youth development through educational, spiritual, and adventure programs.',
      'b) To foster leadership, life-skills, and entrepreneurship among rural and national youth.',
      'c) To promote community development and volunteerism.',
      'd) To operate on a non-profit, non-political, inclusive basis.',
      'e) To source funding, partner, and manage resources transparently for youth empowerment.',
    ],
  },
  {
    article: 'Article 3',
    title: 'Membership',
    clauses: [
      'Open to youth and adults who subscribe to the vision and values of the Trust.',
      'Membership categories: Founder Members, Full Members, and Volunteers.',
    ],
  },
  {
    article: 'Article 4',
    title: 'Governance',
    clauses: [
      'Board of Trustees (3–5 stewards overseeing constitutional integrity and long-term mission).',
      'Executive Committee: Chairperson, Secretary, Treasurer, and Programs Coordinator.',
      'Annual General Meeting (AGM) convened for public accountability and review.',
    ],
  },
  {
    article: 'Article 5',
    title: 'Finance',
    clauses: [
      'All funds and sponsorships shall be applied strictly toward the Trust’s youth objectives.',
      'An Annual Financial Report is prepared and presented for full transparency.',
      'The Trust bank account requires two (2) authorized signatories for every disbursement.',
    ],
  },
  {
    article: 'Article 6',
    title: 'Dissolution',
    clauses: [
      'If the Trust is ever dissolved, any remaining assets shall be donated to another registered youth-serving organization in Murehwa.',
    ],
  },
] as const;

export const GOVERNANCE_ROLES = [
  {
    role: 'Founders',
    holder: 'Thulani Sibanda, Juliet Kachepa & Thandiwe Sibanda',
    responsibility:
      'Establishing the founding vision, faith conviction, and national youth mandate across Zimbabwe.',
  },
  {
    role: 'Board of Trustees (3–5)',
    holder: 'Constitutional Stewards',
    responsibility:
      'Custodians of the Vukani Youth Development Trust charter, asset stewardship, and AGM accountability.',
  },
  {
    role: 'Executive Committee',
    holder: 'Chair · Secretary · Treasurer · Programs Coordinator',
    responsibility:
      'Day-to-day governance, two-signatory financial oversight, partner compliance, and annual camp execution.',
  },
  {
    role: 'Youth Leadership Corps',
    holder: '30 Youth Leaders',
    responsibility:
      'Hands-on camp facilitation, safety supervision, devotion leading, peer counselling, and Vukani School Clubs.',
  },
] as const;

export interface StrategicQuarter {
  id: string;
  quarter: string;
  period: string;
  phase: string;
  summary: string;
  milestones: string[];
}

export const STRATEGIC_PLAN_2026: StrategicQuarter[] = [
  {
    id: 'q1',
    quarter: 'Quarter 1',
    period: 'Jan – Mar 2026',
    phase: 'Setup',
    summary:
      'Establish legal governance, train the core Camp Leaders team, and open youth registration.',
    milestones: [
      'Finalize Constitution of Vukani Youth Development Trust and complete official registration',
      'Build founding cohort of 10 Camp Leaders within our broader 30-leader development pathway',
      'Run the residential Camp Leaders Camp for facilitator, safety, and devotion readiness',
      'Complete youth registration for the initial 46+ youth cohort (ages 13–25)',
    ],
  },
  {
    id: 'q2',
    quarter: 'Quarter 2',
    period: 'Apr – Jun 2026',
    phase: 'Flagship',
    summary:
      'Deliver the flagship 2026 Vukani Youth Camp with full sponsor-backed food, toiletries, and logistics.',
    milestones: [
      'Execute Annual Vukani Camp from 27–29 June 2026',
      'Coordinate camp budget & sponsorships: Food at camp, Toiletries, Transport, T-shirts, Venue, and Stationery',
      'Capture media, photography, and testimonies for partner reporting',
      'Collect structured parent, guardian, and youth feedback',
    ],
  },
  {
    id: 'q3',
    quarter: 'Quarter 3',
    period: 'Jul – Sep 2026',
    phase: 'Follow-Up',
    summary:
      'Extend camp transformation into schools, monthly mentorship circles, and community service.',
    milestones: [
      'Launch 2 Vukani Clubs in partner schools',
      'Host monthly mentorship meetings guided by our trained youth leaders',
      'Mobilize the 46+ youth cohort for a practical Community Service Day project',
    ],
  },
  {
    id: 'q4',
    quarter: 'Quarter 4',
    period: 'Oct – Dec 2026',
    phase: 'Growth',
    summary:
      'Evaluate impact, publish the Annual Report, and deepen donor, church, and government partnerships.',
    milestones: [
      'Evaluate 2026 camp outcomes against targets and parent feedback',
      'Lead fundraising campaign for expanded 2027 national youth cohorts',
      'Hold partnership reviews with donors, church partners, and government registration bodies',
      'Publish the 2026 Annual Financial & Impact Report ahead of the AGM',
    ],
  },
];

export const SUCCESS_MEASURES_2026 = [
  { metric: '46+', label: 'Youth impacted (ages 13–25)' },
  { metric: '10 → 30', label: 'Camp Leaders trained & active' },
  { metric: '1 Flagship', label: 'Annual Camp (27–29 June 2026)' },
  { metric: '2 Clubs', label: 'Vukani school clubs active' },
  { metric: 'Registered', label: 'Trust constitution & governance active' },
] as const;

export const STAKEHOLDER_PATHWAYS = [
  {
    index: '01',
    audience: 'For Donors & Sponsors',
    title: 'Sponsor Camp Food, Toiletries & Flagship Essentials',
    description:
      'Underwrite nutritious meals at camp, essential toiletries for youth dignity, transport, branded T-shirts, venue costs, and stationery—backed by two-signatory financial controls and an Annual Financial Report.',
    ctaLabel: 'Prepare Sponsor Brief',
  },
  {
    index: '02',
    audience: 'For Church Partners',
    title: 'Co-Labor in Faith, Devotions & National Youth Retreats',
    description:
      'Partner with Vukani Youth Camp for weekend retreats, Omega gatherings, devotion leading, and youth discipleship across Zimbabwe, rooted in the truth that a good nation is built on God.',
    ctaLabel: 'Partner as a Church',
  },
  {
    index: '03',
    audience: 'For Government & Registration Authorities',
    title: 'Transparent Trust Governance & Community Accountability',
    description:
      'Operating under the Constitution of Vukani Youth Development Trust as a non-profit, non-political, inclusive youth initiative governed by a Board of Trustees, Executive Committee, and Annual General Meeting.',
    ctaLabel: 'Review Trust Charter',
  },
] as const;

export const ACCOMMODATIONS = [
  {
    name: 'Dormitories',
    audience: 'School & Youth Camps',
    description:
      'Practical shared bunk quarters suited for youth weekends, school leadership cohorts, and national church gatherings.',
  },
  {
    name: 'Chalets',
    audience: 'Leaders & Supervisors',
    description:
      'Simple, rustic units for visiting pastors, teachers, chaperones, and the camp leadership team.',
  },
  {
    name: 'Camping',
    audience: 'Outdoor & Expedition Groups',
    description:
      'Designated woodland camping grounds for self-reliant outdoor programs and summer youth conferences.',
  },
] as const;

export const SPONSORSHIP_AREAS = [
  {
    index: '01',
    title: 'Food & Daily Meals at Camp',
    detail:
      'Sponsors underwrite wholesome breakfasts, lunches, and warm evening meals so young campers from every province can focus on learning and fellowship without hunger.',
  },
  {
    index: '02',
    title: 'Essential Toiletries & Personal Care',
    detail:
      'Generous partners supply soap, toothpaste, toothbrushes, sanitary essentials, and towels so youth from vulnerable households stay with dignity and comfort.',
  },
  {
    index: '03',
    title: 'Transport, T-Shirts, Venue & Stationery',
    detail:
      'Strategic 2026 flagship camp funding also equips transport from across Zimbabwe, camp T-shirts, venue hosting, and training stationery for school clubs.',
  },
] as const;

export const BOOKING_STEPS = [
  {
    step: 'Step 01',
    window: 'Before You Call',
    title: 'Prepare Your Group, Partnership, or Sponsor Details',
    items: [
      'Confirm preferred arrival and departure dates (note: walk-ins are generally not accommodated).',
      'Calculate total group size (ages 13–25 for youth cohorts), province/community of origin, and adult-to-youth supervision ratios.',
      'Select accommodation preference: dormitories, chalets, or camping.',
      'Confirm meal arrangements (catered, sponsor-supported meals & toiletries, or self-catering) and requested training modules.',
    ],
  },
  {
    step: 'Step 02',
    window: 'Direct Office',
    title: 'Call Vukani Youth Camp Lines Directly',
    items: [
      'Vukani Youth Camp does not use an automated online checkout — every booking or sponsorship is arranged personally.',
      'Call +263 781 946 500 or +263 775 001 162 to speak directly with camp coordinators.',
      'Confirm availability around scheduled youth camps (including the 27–29 June 2026 Flagship Camp), group rates, and gate clearance.',
    ],
  },
  {
    step: 'Step 03',
    window: 'Route Check',
    title: 'Verify Mtoko Highway Landmarks',
    items: [
      'Depart Harare along the Mtoko route for 65 km (approx. 1 hr 24 mins drive).',
      'Pass Juru Shopping Center and cross the bridge toward Mtoko.',
      'Continue about 2½ km from Domborembudzi Business Center (Pacross) — the camp sits opposite the Army Barrack.',
    ],
  },
  {
    step: 'Step 04',
    window: 'Arrival Day',
    title: 'Arrive Within Daily Gate Hours',
    items: [
      'Camp gates are open daily from 8:00 AM to 9:30 PM with prior reservation.',
      'Come prepared for rustic wilderness camp conditions, including seasonal variations in power or water access.',
      'Check in with our 30 youth leaders on arrival for orientation, devotion schedule, and safety briefings.',
    ],
  },
] as const;
