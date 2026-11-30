/**
 * Single source of truth for the site.
 * Every figure below is taken from the project brief / research deck.
 * Nothing here is estimated, rounded up or invented.
 */

import { asset } from './asset'

export const project = {
  title: 'Know Your Customer',
  cafe: 'Cloud & Cup',
  subtitle:
    'Building a student-friendly café through customer research, artificial intelligence and human decision-making.',
  institution: 'UPES — School of Business',
  course: 'School of Business · Academic Research Project',
  year: '2026',
  sampleSize: 15,
  variables: 10,
  competitors: 3,
  pillars: 5,
  tagline: 'Understand the people. Design the experience. Build the future.',
  statement: 'The best café is not built around coffee. It is built around the people who walk in.',
}

export const navItems = [
  { id: 'home', label: 'Home', short: 'Home', index: '00' },
  { id: 'problem', label: 'The Problem', short: 'Problem', index: '01' },
  { id: 'research', label: 'Research', short: 'Research', index: '02' },
  { id: 'insights', label: 'Customer Insights', short: 'Insights', index: '03' },
  { id: 'market', label: 'Market Landscape', short: 'Market', index: '04' },
  { id: 'experience', label: 'Café Experience', short: 'Experience', index: '05' },
  { id: 'intelligence', label: 'AI & Human Intelligence', short: 'Intelligence', index: '06' },
  { id: 'business', label: 'Business Model', short: 'Business', index: '07' },
  { id: 'about', label: 'About the Project', short: 'About', index: '08' },
] as const

export type NavId = (typeof navItems)[number]['id']

export const hypotheses = [
  {
    number: 'H.01',
    label: 'Study space',
    title: 'Not enough room to stay',
    body: 'Campus-adjacent cafés are built for turnover, not for the three-hour study session a student actually needs.',
  },
  {
    number: 'H.02',
    label: 'Affordability',
    title: 'The menu outruns the budget',
    body: 'Menus are priced for occasional visits, so the everyday spend of a student does not line up with the everyday price.',
  },
  {
    number: 'H.03',
    label: 'Food pricing',
    title: 'Food feels like an add-on',
    body: 'Food is priced as a secondary purchase, which pushes students towards a single drink instead of a full visit.',
  },
  {
    number: 'H.04',
    label: 'Student offers',
    title: 'Loyalty is assumed, not earned',
    body: 'Few cafés in the immediate catchment give students a reason to return — no student pricing, no combos, no loyalty.',
  },
]

export const problemIssues = [
  {
    index: '01',
    title: 'Study space',
    body: 'Seating exists, but study seating does not. Charging points, quiet zones and tables that hold a laptop, a notebook and a coffee for an afternoon are the gap.',
  },
  {
    index: '02',
    title: 'Affordability',
    body: 'The decision is made before the menu is read. Price is the filter, and the value of the visit has to justify the spend.',
  },
]

export const methodology = [
  {
    step: '01',
    title: 'Questionnaire',
    body: 'A structured Google Form built around ordering behaviour, selection criteria, study needs, spending and offers.',
  },
  {
    step: '02',
    title: '15 Responses',
    body: 'Fifteen active UPES students responded. A preliminary sample — directional, not representative of the whole campus.',
  },
  {
    step: '03',
    title: 'Analysis',
    body: 'Ten operational variables were compared across responses: preferred order, criteria, study intent, spend, offers and seating needs.',
  },
  {
    step: '04',
    title: 'Insights',
    body: 'Patterns were cross-referenced between spending, orders, seating and preferences rather than read as single answers.',
  },
  {
    step: '05',
    title: 'Decisions',
    body: 'Each insight was translated into a concrete decision for Cloud & Cup: menu, price, space, service and growth.',
  },
]

export const researchLimits = [
  'Sample of 15 respondents — findings are preliminary hypotheses.',
  'Not a campus-wide or statistically representative study.',
  'Competitor prices are reported listing benchmarks, not audited prices.',
  'No customer names, contact details or identifiers were collected for analysis.',
]

export type ChartDatum = { label: string; value: number; note?: string }

export const chartData = {
  order: {
    title: 'Preferred order',
    question: 'What do you order most often?',
    total: 15,
    unit: 'respondents',
    data: [
      { label: 'Cold drinks', value: 10 },
      { label: 'Sandwiches', value: 4 },
      { label: 'Dessert', value: 1 },
    ] as ChartDatum[],
    insight:
      'Two thirds of the sample order cold drinks first. The beverage is the entry point; food is the follow-on purchase.',
  },
  criteria: {
    title: 'Selection criteria',
    question: 'What decides where you go?',
    total: 15,
    unit: 'respondents',
    data: [
      { label: 'Quality', value: 8 },
      { label: 'Ambience', value: 3 },
      { label: 'Service', value: 2 },
      { label: 'Price', value: 2 },
    ] as ChartDatum[],
    insight:
      'Quality leads, but ambience plus service together outweigh price. Students want a place that feels worth staying in.',
  },
  study: {
    title: 'Study-friendly café',
    question: 'Would you use a study-friendly café?',
    total: 15,
    unit: 'respondents',
    data: [
      { label: 'Yes', value: 11 },
      { label: 'Maybe', value: 4 },
    ] as ChartDatum[],
    insight:
      'Fifteen of fifteen are open to it — eleven definite, four conditional. Nobody ruled it out. The conditions are what matter.',
  },
  offers: {
    title: 'Preferred offers',
    question: 'Which offer would bring you back?',
    total: 15,
    unit: 'respondents',
    data: [
      { label: 'Student discounts', value: 10 },
      { label: 'Happy hour', value: 1 },
    ] as ChartDatum[],
    insight:
      'Student pricing dominates. Combo and loyalty offers were named in the brief but no exact response count exists in the source, so they are shown as unquantified.',
  },
}

export const answerGaps = [
  'Combo offers — named as a preference, no exact count in the source.',
  'Loyalty offers — named as a preference, no exact count in the source.',
]

export const personas = [
  {
    id: 'budget',
    name: 'Budget-conscious',
    tag: 'Persona hypothesis 01',
    spend: '₹100–200',
    summary: 'Seeks discount bundles inside a spending tier they have already decided on.',
    signals: ['Student discounts', 'Combos', 'Price-led choice'],
    detail:
      'Arrives with a number in mind. A visit is justified when the bundle clears the spending tier, so the offer has to be legible before the order is placed.',
    evidence: ['Student discounts: 10 of 15', 'Price as a selection criterion: 2 of 15'],
    colour: 'caramel',
  },
  {
    id: 'study',
    name: 'Study-focused',
    tag: 'Persona hypothesis 02',
    spend: 'Long dwell',
    summary: 'Demands quiet zones, Wi-Fi and charging points before anything on the menu.',
    signals: ['Study seating', 'Power points', 'Wi-Fi'],
    detail:
      'Measures a café by how long it lets them stay. Seating comfort, power and a calm room matter more than the drink itself.',
    evidence: ['Study-friendly café: 11 yes, 4 maybe', 'Ambience as a criterion: 3 of 15'],
    colour: 'sage',
  },
  {
    id: 'social',
    name: 'Social gatherer',
    tag: 'Persona hypothesis 03',
    spend: 'Group visits',
    summary: 'Interested in sofa seating and group celebrations rather than a solo table.',
    signals: ['Sofa seating', 'Group tables', 'Celebrations'],
    detail:
      'Comes for the room as much as the food. Shared plates, soft seating and a space that holds a group are the reason to choose one café over another.',
    evidence: ['Ambience as a criterion: 3 of 15', 'Service as a criterion: 2 of 15'],
    colour: 'oat',
  },
  {
    id: 'quality',
    name: 'Quality seeker',
    tag: 'Persona hypothesis 04',
    spend: 'Taste-first',
    summary: 'Taste decides the visit; cold drinks are the preferred order.',
    signals: ['Quality', 'Cold drinks', 'Consistency'],
    detail:
      'Will pay for something that is genuinely good. Quality leads every other criterion, and the cold drink is the product that has to be flawless.',
    evidence: ['Quality as a criterion: 8 of 15', 'Cold drinks: 10 of 15'],
    colour: 'coffee',
  },
]

export const competitors = [
  {
    name: 'Bistro 57',
    location: 'UPES walk-in area',
    price: 400,
    note: 'Reported benchmark for two',
  },
  {
    name: 'The Coffee Dose',
    location: 'Opposite Ellemento Girls Hostel',
    price: 600,
    note: 'Reported benchmark for two',
  },
  {
    name: 'Slice & Dice',
    location: 'Bidholi Road, near Uniyal Fitness Planet',
    price: 500,
    note: 'Reported benchmark for two',
  },
]

export const positioning = {
  proposed: 'Student pricing · Quality · Study seating · Charging · Social atmosphere · Loyalty',
  caveat:
    'Reported listing benchmarks only. Prices, experience and seating have not been independently verified and require a physical audit before use.',
}

export const pillars = [
  {
    index: '01',
    name: 'Menu',
    line: 'Coffee, cold drinks, sandwiches, snacks and desserts.',
    body: 'Built around the orders students actually place: cold drinks first, sandwiches as the follow-on, dessert as the occasional.',
    image: asset('/images/menu.jpg'),
    evidence: 'Cold drinks 10 · Sandwiches 4 · Dessert 1',
  },
  {
    index: '02',
    name: 'Pricing',
    line: 'Student discounts informed by research and business costs.',
    body: 'A student tier priced against real costs, not against the competitor listing. Discounts are designed to protect margin.',
    image: asset('/images/order.jpg'),
    evidence: 'Student discounts 10 of 15',
  },
  {
    index: '03',
    name: 'Space',
    line: 'Comfortable seating, study zones and charging points.',
    body: 'Long tables, quiet corners and power at every seat — the three conditions that turn a coffee stop into a study session.',
    image: asset('/images/study.jpg'),
    evidence: 'Study-friendly 11 yes · 4 maybe',
  },
  {
    index: '04',
    name: 'Service',
    line: 'Hygiene, quality service and customer loyalty.',
    body: 'Consistency is the product. A room that stays clean and a team that remembers a regular is what earns the second visit.',
    image: asset('/images/craft.jpg'),
    evidence: 'Service 2 · Quality 8 of 15',
  },
  {
    index: '05',
    name: 'Growth',
    line: 'Social media, student offers and word of mouth.',
    body: 'Campus is a network. Student offers seed the first visit; the room and the loyalty tier bring people back.',
    image: asset('/images/social.jpg'),
    evidence: 'Student offers · Word of mouth',
  },
]

export const journey = [
  { step: 'Discover', body: 'A student offer or a friend brings them in.' },
  { step: 'Order', body: 'The cold drink is the anchor of the order.' },
  { step: 'Study or socialise', body: 'The room decides how long they stay.' },
  { step: 'Return', body: 'Loyalty, consistency and a seat they remember.' },
]

export const aiStages = [
  {
    id: 'generate',
    number: '01',
    title: 'AI generation',
    short: 'Generate',
    body: 'Brainstorming concept directions, drafting questionnaire questions and summarising anonymised response data.',
    human: false,
    detail: [
      'Draft survey questions for review',
      'Summarise 15 anonymised responses',
      'Propose persona and concept directions',
    ],
  },
  {
    id: 'verify',
    number: '02',
    title: 'Human verification',
    short: 'Verify',
    body: 'Checking every response, source and figure against the raw form export and the business reality of the campus.',
    human: true,
    detail: [
      'Trace each statistic back to the response sheet',
      'Confirm competitor prices against listings',
      'Test whether a proposal is operable on campus',
    ],
  },
  {
    id: 'detect',
    number: '03',
    title: 'Error detection',
    short: 'Detect',
    body: 'Identifying errors, hallucinated numbers and potential bias in AI output before anything reaches a slide.',
    human: true,
    detail: [
      'Flag figures with no source in the export',
      'Challenge over-confident persona claims',
      'Test whether the sample supports each conclusion',
    ],
  },
  {
    id: 'decide',
    number: '04',
    title: 'Human decision',
    short: 'Decide',
    body: 'Accepting, modifying or rejecting each suggestion. The research team owns the final call, and the reasoning behind it.',
    human: true,
    detail: [
      'Accept only sourced suggestions',
      'Modify AI framing to match the evidence',
      'Reject outputs that outrun a sample of 15',
    ],
  },
]

export const aiEvidenceSlots = [
  {
    label: 'AI error log',
    placeholder: 'Placeholder — to be completed from the project log',
    body: 'Space reserved for a genuine AI error identified during the project. No example is shown until the actual evidence is supplied.',
  },
  {
    label: 'Bias correction',
    placeholder: 'Placeholder — to be completed from the project log',
    body: 'Space reserved for a real bias flagged and corrected by the team. Nothing is invented to fill this panel.',
  },
  {
    label: 'Human override',
    placeholder: 'Placeholder — to be completed from the project log',
    body: 'Space reserved for a documented decision where a human rejected an AI suggestion. The final decision will be logged verbatim.',
  },
]

export const financialDefaults = {
  initialInvestment: 900000,
  fixedCosts: 145000,
  avgSpend: 165,
  variableCost: 55,
  dailyCustomers: 70,
  operatingDays: 26,
}

export const timeline = [
  { step: '01', title: 'Research', body: 'Questionnaire, responses, analysis, insight.', phase: 'Complete — this project' },
  { step: '02', title: 'Planning', body: 'Concept, operating model, team and budget.', phase: 'Next' },
  { step: '03', title: 'Location', body: 'Site audit, footfall, lease and access.', phase: 'Proposed' },
  { step: '04', title: 'Menu & pricing', body: 'Costed menu, offers and margin testing.', phase: 'Proposed' },
  { step: '05', title: 'Setup', body: 'Interiors, kitchen, seating, power, systems.', phase: 'Proposed' },
  { step: '06', title: 'Marketing', body: 'Campus launch, social, student offers.', phase: 'Proposed' },
  { step: '07', title: 'Launch', body: 'Soft opening, then full opening.', phase: 'Proposed' },
  { step: '08', title: 'Feedback', body: 'Review, iterate, publish what changed.', phase: 'Ongoing' },
]

export const responsibleAI = [
  {
    title: 'No personal data into AI',
    body: 'Names, contact details, student IDs and confidential information are never entered into an AI tool.',
  },
  {
    title: 'Anonymise before analysis',
    body: 'Responses are stripped of identifiers before any model sees them. The dataset is the questionnaire, not the person.',
  },
  {
    title: 'Verify every statistic',
    body: 'Each number is traced to the raw response export. If it cannot be traced, it does not appear.',
  },
  {
    title: 'Correct bias explicitly',
    body: 'Biased framing is corrected and the correction is recorded, not quietly rewritten.',
  },
  {
    title: 'Disclose AI assistance',
    body: 'Where AI assisted with drafting or analysis, the project says so. Authorship stays human.',
  },
  {
    title: 'Keep humans in control',
    body: 'AI output is a suggestion. A person accepts, modifies or rejects it, and owns the final decision.',
  },
]

export const integrityLog = [
  { tool: 'Placeholder', date: '—', task: 'Questionnaire drafting', output: 'Draft questions', verification: 'Reviewed against research objectives', error: 'None recorded', correction: 'Two questions rewritten', decision: 'Modified' },
  { tool: 'Placeholder', date: '—', task: 'Response summarisation', output: 'Draft insight list', verification: 'Cross-checked with raw export', error: 'Unsourced claim flagged', correction: 'Claim removed', decision: 'Rejected' },
  { tool: 'Placeholder', date: '—', task: 'Persona drafting', output: 'Four persona sketches', verification: 'Mapped to survey fields', error: 'Overstated segment size', correction: 'Relabelled as hypothesis', decision: 'Modified' },
]

export const team = [
  { role: 'Research lead', name: 'Team member name' },
  { role: 'Analysis', name: 'Team member name' },
  { role: 'Design & concept', name: 'Team member name' },
  { role: 'Faculty mentor', name: 'Mentor name' },
]
