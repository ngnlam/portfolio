// The CV in one place. The About page and the printable /cv page (which becomes the PDF) both read
// from here, so a fact changed here changes in both.
//
// Writing rules for this file:
// - Lines use implied first person ("Launched ...") and stay within two printed lines (about 15 to 37 words).
// - Text between **double asterisks** is set in bold. At most one bold number per line.
// - `web: true` lines show on the About page only, never in the PDF.
// - Each job or role opens with one `scope: true` line: what Leo runs day to day (channels, products, scale).
//   Most real PM CVs open a role this way (24 of 44 roles measured, 2026-11-21); the rest are project lines.
//   The PDF prints it as the first bullet; the About page shows it as a lead sentence.
// - `topic` groups lines under a small heading with a case link on the About page. The PDF ignores topics
//   and keeps the order of the array, so put web-only lines next to the lines they belong with.
// - After changing anything here, re-render the PDF: see "Commands" in CLAUDE.md.
import type { LogoKey } from './logos';

export const CV_PDF = '/leo-lam-nguyen-cv.pdf';

export interface CvLine {
  text: string;
  web?: true;
  scope?: true;
  topic?: string;
}

export interface CvTopic {
  key: string;
  label: string;
  /** Case slug under /work. */
  case: string;
}

export interface CvRole {
  title: string;
  dates: string;
  lines: CvLine[];
}

export interface CvJob {
  company: string;
  logo?: LogoKey;
  title?: string;
  dates: string;
  scope?: string;
  lines?: CvLine[];
  roles?: CvRole[];
  topics?: CvTopic[];
  /** Case links for jobs without topics. */
  cases?: { slug: string; label: string }[];
}

export const CV = {
  name: 'Leo Lam Nguyen',
  headline: 'Digital Product Experience',
  location: 'Hanoi, Vietnam',
  email: 'lamnguyen.ptpl@gmail.com',
  linkedin: { label: 'linkedin.com/in/leolamngn', href: 'https://www.linkedin.com/in/leolamngn' },
  portfolio: { label: 'leolamnguyen.netlify.app', href: 'https://leolamnguyen.netlify.app' },

  /** PDF summary, implied first person. */
  summary:
    'Develops digital experiences for people buying a vehicle, booking a first ride, or signing up to drive. Uses customer research and funnel data to decide what to improve, define requirements, and measure performance.',

  /** About page intro, first person. Same facts as the summary. */
  intro: {
    lead: 'I work on the steps people take to buy a vehicle, book a ride or sign up to drive.',
    body:
      "I'm Leo, based in Hanoi. I started with driver recruitment, moved into rider onboarding and retention, then worked on how businesses evaluate robotics data. At VinFast I now work on the steps between researching an EV online and speaking to a sales advisor or collecting it in person.",
  },

  group: {
    label: 'Vingroup ecosystem',
    members: 'VinFast, VinDynamics, Xanh SM',
    place: 'Hanoi',
    dates: 'Jul 2024 to present',
    jobs: [
      {
        company: 'VinFast',
        logo: 'vinfast',
        title: 'Digital Commerce Specialist, O2O Team',
        dates: 'Sep 2026 to present',
        scope: 'From online discovery to consultation, deposit and offline handover for electric cars and scooters.',
        topics: [
          { key: 'o2o', label: 'Online to offline journey', case: 'vinfast-o2o-journey' },
          { key: 'pages', label: 'Vehicle pages', case: 'car-product-pages' },
          { key: 'shop', label: 'Marketplace to pickup', case: 'vinfast-marketplace-to-pickup' },
          { key: 'chat', label: 'Sales chat', case: 'ai-sales-agent' },
          { key: 'zalo', label: 'Zalo showroom', case: 'zalo-showroom' },
        ],
        lines: [
          {
            scope: true,
            text: 'Develop and operate EV sales channels with Product and Sales, from online discovery to deposit and offline follow-up.',
          },
          {
            topic: 'o2o',
            web: true,
            text: 'Mapped the online to offline buying path with the Growth head: five customer stages, the online and offline steps in each, and the lead routing, CRM and data that pass buyers along.',
          },
          {
            topic: 'pages',
            text: 'Set priorities for the online buying journey using funnel data and secured approval for **17 improvements** across two purchase pages.',
          },
          {
            topic: 'pages',
            web: true,
            text: 'Specified new entry points to consultation on the car pages; in the first month, **81%** of car-page leads started at them.',
          },
          {
            topic: 'shop',
            text: 'Reopened and ran the electric-scooter storefront on Shopee, coordinating how online orders, customer inquiries, and vehicle pickup were handled.',
          },
          {
            topic: 'chat',
            web: true,
            text: 'Launched an AI sales chat for buyers who write after hours; complete installment answers rose to between **84% and 93%** a day after the first fixes.',
          },
          {
            topic: 'zalo',
            text: 'Assess new channels and define how customers browse, submit inquiries, and reach Sales. Led business requirements and acceptance testing for the Zalo showroom.',
          },
          {
            text: 'Defined how to measure the journey from vehicle pages to leads and deposits. Built reporting that lets the team compare where buyers inquire and where they drop off.',
          },
        ],
      },
      {
        company: 'VinDynamics',
        logo: 'vindynamics',
        title: 'Growth & Product Specialist, B2B Digital Experience',
        dates: 'Apr 2026 to Sep 2026',
        scope: 'How AI labs find, evaluate and request samples of robotics data, and how their inquiries reach Business Development.',
        topics: [
          { key: 'web', label: 'B2B buyer journey', case: 'b2b-website-leads' },
          { key: 'dyno', label: 'Robot requirements', case: 'dyno-requirements' },
        ],
        lines: [
          {
            scope: true,
            text: 'Developed the online buying journey for robotics data and translated customer workflows into requirements for an AI security robot.',
          },
          {
            topic: 'web',
            text: 'Mapped how AI labs discover, evaluate, and buy robotics data. Used the findings to define web navigation, sample requests, and points of contact for buyers.',
          },
          {
            topic: 'web',
            text: 'Designed the handoff from website inquiry to Business Development, with automated routing to distinguish sales inquiries from other requests.',
          },
          {
            topic: 'web',
            text: 'Built a reporting foundation in BigQuery that brought together web activity, marketing performance, and lead records for acquisition and funnel decisions.',
          },
          {
            topic: 'dyno',
            text: 'Translated field research with security guards into requirements for **two robot use cases**, clarifying which incidents the robot should flag and which decisions stayed with staff.',
          },
        ],
      },
      {
        company: 'Xanh SM',
        logo: 'xanhsm',
        dates: 'Jul 2024 to Apr 2026',
        scope:
          "Vietnam's electric ride-hailing app. Joined through the Young Talent Program and was named Advanced Employee of the Year 2025.",
        cases: [
          { slug: 'xanh-sm-rider-journeys', label: 'Rider onboarding and retention' },
          { slug: 'xanh-sm-driver-journey', label: 'Driver journey' },
        ],
        roles: [
          {
            title: 'Customer Experience Specialist, Growth Retention',
            dates: 'Jul 2025 to Apr 2026',
            lines: [
              {
                scope: true,
                text: 'Developed in-app and CRM journeys for first-trip activation and rider retention.',
              },
              {
                text: 'Designed **30+ behavior-triggered CRM journeys** across onboarding, activation, and win-back. Used completed rides to assess performance.',
              },
              {
                text: 'Proposed a measurement framework from app install through completed ride, distinguishing new, returning, and active riders to pinpoint where each group dropped off.',
              },
              {
                text: 'Turned funnel findings into product proposals, including **six app UX improvements** and changes to address drop-off in food checkout.',
              },
              {
                text: 'Helped adapt lifecycle CRM for the Philippines, setting up three local journeys and supporting the market team on CleverTap.',
              },
            ],
          },
          {
            title: 'Brand Specialist, Driver Experience',
            dates: 'Jul 2024 to Jul 2025',
            lines: [
              {
                scope: true,
                text: 'Worked on the driver brand Bác Tài Xanh through the Young Talent Program, focusing on how prospective drivers learn about the work, decide whether to join, and apply.',
              },
              {
                text: 'Mapped the driver journey from awareness to registration. Used questions and concerns at each stage to shape what prospective drivers saw online and at recruitment events.',
              },
              {
                text: 'Distinguished the needs of different driver groups and led Nữ Tài Xanh planning to address barriers women faced when considering the work.',
              },
              {
                text: 'Reviewed which channels brought applicants who passed interviews. Used the findings to prioritize referrals and propose how employees and existing drivers could introduce candidates.',
              },
              {
                text: "Led community content as motorbike recruitment shifted online. Online marketing's share of new Bike drivers rose from **24% to 53%** between April to May and June 2025.",
              },
            ],
          },
        ],
      },
    ] as CvJob[],
  },

  jobs: [
    {
      company: 'Hong Ha Stationery',
      logo: 'hongha',
      title: 'Market Research Specialist, New Product Development',
      dates: 'Oct 2023 to Feb 2024',
      lines: [
        { text: 'Surveyed **15 pen retailers** in Hanoi and analyzed purchase preferences in SPSS.' },
        { text: 'Developed a mid-range gel pen concept and proposed a launch plan.' },
      ],
    },
    {
      company: 'VietISO',
      title: 'Marketing Collaborator',
      dates: 'Feb to Oct 2022',
      lines: [
        { text: 'Researched challenges facing tourism businesses in Hanoi and developed proposals for the Social Business Creation competition.' },
        { text: 'Proposed advanced filters and personalized results for a tourism platform.' },
      ],
    },
  ] as CvJob[],

  /** About page only. */
  earlier: [
    { company: 'VinFast', logo: 'vinfast', text: 'Marketing Intern, digital campaigns for electric scooters', dates: 'May to Sep 2023' },
    { company: 'Upwork', logo: 'upwork', text: 'freelance copywriting and strategic planning', dates: 'part-time, 2021 to 2024' },
    { company: 'FPT Securities', logo: 'fpts', text: 'Intern', dates: '2021 to 2022' },
  ] as { company: string; logo: LogoKey; text: string; dates: string }[],

  /** About page only. */
  products: [
    {
      name: 'Chiêm Nghiệm',
      logo: 'chiemnghiem' as LogoKey,
      text: "an astrology web app I took from discovery to launch in seven days. Readings run on 1,700+ written rules instead of AI, so each visit is free and birth data stays on the user's phone.",
      web: 'Before launch, the chart engine matched the original on all 20,000 test birth dates.',
      case: 'chiem-nghiem',
    },
    {
      name: 'AI work system',
      text: 'a personal knowledge base I built with Claude Code from 2,002 AI chats. Nightly agents keep it current, and it holds 75 skills I created or curated.',
      case: 'ai-work-system',
    },
  ],

  /** Written as they read in the PDF; the About page capitalizes the first letter. */
  skills: [
    {
      group: 'Experience and product',
      items: ['customer journey mapping', 'user interviews', 'segmentation', 'lifecycle CRM', 'prototyping', 'product requirements', 'acceptance testing'],
    },
    {
      group: 'Analytics and tools',
      items: ['funnel and cohort analysis', 'event tracking', 'GA4', 'CleverTap', 'SQL', 'BigQuery', 'Figma'],
    },
  ],
  languages: 'Vietnamese (native), English (professional working proficiency)',

  education: [
    {
      mark: 'LJMU',
      logo: '/logos/edu/ljmu.png',
      what: 'MSc Data Science pathway (in progress)',
      where: 'Liverpool John Moores University and IIIT Bangalore',
      dates: '2026 to 2028',
      web: 'Executive Diploma in Data Science and AI from IIIT Bangalore (12 months), then the MSc from LJMU (6 months).',
    },
    {
      mark: 'UWE',
      logo: '/logos/edu/uwe.svg',
      what: 'BA (Hons) International Business Management, 2:1',
      where: 'University of the West of England',
      dates: '2023',
    },
  ] as { mark: string; logo: string; what: string; where: string; dates: string; web?: string }[],

  /** dates: a year when completed, or 'in progress'. Logo optional. */
  programs: [
    { mark: 'UM', what: 'User Experience Research and Design Specialization', where: 'University of Michigan', dates: 'in progress' },
    {
      mark: 'IxDF',
      what: 'Service Design, Journey Mapping and Conducting Usability Testing',
      where: 'Interaction Design Foundation (IxDF)',
      dates: 'in progress',
    },
    {
      mark: 'UVA',
      logo: '/logos/edu/uva-darden.svg',
      what: 'Digital Product Management Specialization',
      where: 'University of Virginia, Darden School of Business',
      dates: '2026',
    },
    { mark: 'DUKE', logo: '/logos/edu/duke.svg', what: 'AI Product Management Specialization', where: 'Duke University', dates: '2026' },
    {
      mark: 'SU',
      logo: '/logos/edu/stanford.svg',
      what: 'From Product Strategy to Product Leadership Specialization',
      where: 'Stanford Online',
      dates: '2026',
    },
    { mark: 'TM', logo: '/logos/edu/tomorrow-marketers.png', what: 'Professional Data Analyst Certificate', where: 'Tomorrow Marketers', dates: '2026' },
  ] as { mark: string; logo?: string; what: string; where: string; dates: string }[],

  /** About page shows all; the PDF shows the first. */
  awards: [
    { what: 'Advanced Employee of the Year', where: 'Xanh SM', year: '2025' },
    { what: 'Top 3 Best Teams', where: 'Z Marketer Competition', year: '2023' },
    { what: 'Finalist', where: 'Circular Economy Startup Competition, FTU', year: '2022' },
    { what: 'Top 5 Teams', where: 'BUV Social Innovators Hackathon Challenge', year: '2021' },
  ],
};

/** Splits "a **b** c" into parts so a template can bold the starred ones. */
export function boldParts(text: string): { t: string; b: boolean }[] {
  return text
    .split('**')
    .map((t, i) => ({ t, b: i % 2 === 1 }))
    .filter((p) => p.t.length > 0);
}

/** Capitalizes a skill for a chip, leaving names such as n8n alone. */
const KEEP_CASE = ['n8n', 'GA4', 'CleverTap', 'SQL', 'BigQuery', 'Figma'];
export const chipCase = (s: string) => (KEEP_CASE.includes(s) ? s : s.charAt(0).toUpperCase() + s.slice(1));

/** Lines that belong in the PDF. */
export const pdfLines = (lines: CvLine[] = []) => lines.filter((l) => !l.web);
