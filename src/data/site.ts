// src/data/site.ts

export const brand = {
  name: "LE GRAND MEDART",
  legalName: "Le Grand MedArt Ltd",
  identityLine: "ONE INSTITUTION. TEN DIVISIONS. ONE GREATER IMPACT.",
  motto:
    "Where compassionate care and service excellence meet innovation and creativity for a sustainable future.",
  vision:
    "To become a respected African multidisciplinary institution recognised for excellence in care, professional education, innovation, creativity, enterprise and service.",
  mission:
    "To deliver practical, ethical and high-quality services; equip people with relevant knowledge and skills; build meaningful partnerships; and develop specialised institutions that respond to evolving human and organisational needs.",
  values: [
    "Excellence",
    "Integrity",
    "Compassion",
    "Innovation",
    "Professionalism",
    "Creativity",
    "Collaboration",
    "Accessibility",
    "Learning",
    "Impact",
  ],
  philosophy:
    "10 builds the institution. 11 is the leadership that builds and governs the excellence of its success. 12 protects its future.",
  website: "www.legrandmedart.com",
  email: "info@legrandmedart.com",
  location: "Nairobi, Kenya",
};

export const mainLogo = "/images/logos/main-logo.png";
export const teamPhoto = (slug: string) => `/images/team/${slug}.jpg`;
export const divisionLogo = (slug: string) =>
  `/images/logos/divisions/${slug}.png`;

export type Division = {
  slug: string;
  number: string;
  name: string;
  shortName?: string;
  lead: string;
  leadPhoto: string;
  logo: string;
  promise?: string;
  art: { a: string; r: string; t: string };
  summary: string;
  tags: string[];
};

export const divisions: Division[] = [
  {
    slug: "healthcare",
    number: "Division 01",
    name: "Le Grand Healthcare",
    lead: "Onesmus",
    leadPhoto: teamPhoto("onesmus"),
    logo: divisionLogo("healthcare"),
    promise: "Care That Makes Sense.",
    art: {
      a: "Applies clinical knowledge to everyday health needs.",
      r: "Practises within professional and facility approvals.",
      t: "Improves health outcomes and access.",
    },
    summary:
      "Healthcare delivery and medical services: outpatient and primary care, diagnostics, pharmacy, home-based and chronic care, wound management, telemedicine and future hospital development.",
    tags: ["Outpatient", "Home care", "Telemedicine", "Pharmacy"],
  },
  {
    slug: "francais-connect",
    number: "Division 02",
    name: "Français Connect Kenya",
    lead: "Pajero",
    leadPhoto: teamPhoto("pajero"),
    logo: divisionLogo("francais-connect"),
    promise: "Come for the coffee. Discover the French. Stay for the experience.",
    art: {
      a: "Applies language to real life.",
      r: "Teaches to recognised standards.",
      t: "Opens education, work and travel to learners.",
    },
    summary:
      "French language training, DELF/DALF examination preparation, translation and interpretation, cultural exchange, Le Petit Café, and French-language arts and entertainment.",
    tags: ["Language training", "DELF / DALF", "Translation", "Le Petit Café"],
  },
  {
    slug: "corporate-wellness",
    number: "Division 03",
    name: "Le Grand Corporate Wellness",
    lead: "Slash / Churchill",
    leadPhoto: teamPhoto("slash-churchill"),
    logo: divisionLogo("corporate-wellness"),
    art: {
      a: "Applies occupational health to real workplaces.",
      r: "Protects workers within the law.",
      t: "Reduces illness and injury at work.",
    },
    summary:
      "Occupational health and corporate wellness for employers of all sizes: medical assessments, wellness programmes, safety audits, first aid, emergency preparedness and corporate consultancy.",
    tags: ["Occupational health", "Assessments", "First aid", "Wellness"],
  },
  {
    slug: "institute",
    number: "Division 04",
    name: "Le Grand Institute of Medical & Professional Excellence",
    lead: "Slash / Churchill",
    leadPhoto: teamPhoto("slash-churchill"),
    logo: divisionLogo("institute"),
    art: {
      a: "Turns knowledge into verified competence.",
      r: "Keeps accreditation and assessment credible.",
      t: "Raises professional capability in health, workplace and aviation.",
    },
    summary:
      "Medical education and professional development — accredited courses, CPD, institutional training contracts and certification in health, workplace and aviation.",
    tags: ["Medical education", "CPD", "Accreditation", "Certification"],
  },
  {
    slug: "aeromedical",
    number: "Division 05",
    name: "Le Grand Aeromedical International",
    lead: "Onesmus",
    leadPhoto: teamPhoto("onesmus"),
    logo: divisionLogo("aeromedical"),
    art: {
      a: "Applies clinical knowledge to patient mobility.",
      r: "Meets aviation, clinical and patient-safety rules.",
      t: "Makes international care safer and reachable.",
    },
    summary:
      "International patient transfers and aviation medicine: transfer coordination, clinical escort services and partnerships with airlines, hospitals and assistance companies.",
    tags: ["Air ambulance", "Escort", "Transfer coordination"],
  },
  {
    slug: "mosaic-networks",
    number: "Division 06",
    name: "Mosaic Networks",
    lead: "Rennick",
    leadPhoto: teamPhoto("rennick"),
    logo: divisionLogo("mosaic-networks"),
    art: {
      a: "Connects professionals to real work and to each other.",
      r: "Keeps membership, matchmaking and marketplace ethical and lawful.",
      t: "Builds a trusted professional community that sustains itself.",
    },
    summary:
      "Professional networking, enterprise and business development: memberships, ethical matchmaking and listings, marketplace with disclosed commissions, and cyber training.",
    tags: ["Professional network", "Membership", "Marketplace", "Cyber training"],
  },
  {
    slug: "finance",
    number: "Division 07",
    name: "Le Grand Finance",
    lead: "Peter",
    leadPhoto: teamPhoto("peter"),
    logo: divisionLogo("finance"),
    art: {
      a: "Finances enterprise responsibly.",
      r: "Lends only within the licence and regulatory framework.",
      t: "Grows small enterprises into employers.",
    },
    summary:
      "Financial inclusion and enterprise financing — responsible loans, financial literacy programmes and insurance linkage — growing small enterprises into employers.",
    tags: ["Enterprise finance", "Financial literacy", "Insurance linkage"],
  },
  {
    slug: "artemis",
    number: "Division 08",
    name: "Le Grand Artemis",
    shortName: "Includes Le Grand Studios",
    lead: "Vinny",
    leadPhoto: teamPhoto("vinny"),
    logo: divisionLogo("artemis"),
    art: {
      a: "Applies creative arts to public life.",
      r: "Respects performers, rights and audiences.",
      t: "Builds cultural pride and creative careers.",
    },
    summary:
      "Arts, culture, creative industries and entertainment — productions, festivals, Le Grand Studios, sponsorships and commissioned events.",
    tags: ["Productions", "Le Grand Studios", "Festivals", "Sponsorship"],
  },
  {
    slug: "humanitarian-hub",
    number: "Division 09",
    name: "Le Grand Regional Humanitarian Action Hub",
    lead: "Batoulie",
    leadPhoto: teamPhoto("batoulie"),
    logo: divisionLogo("humanitarian-hub"),
    art: {
      a: "Applies humanitarian field delivery to real need.",
      r: "Keeps every donor and public-benefit shilling accounted for.",
      t: "Builds resilient communities and productive enterprise.",
    },
    summary:
      "Humanitarian assistance and community development — agribusiness, poultry and food produce, processing contracts, connectivity services and charitable programmes.",
    tags: ["Humanitarian action", "Agribusiness", "Community development"],
  },
  {
    slug: "sustainable-development",
    number: "Division 10",
    name: "Le Grand Global Sustainable Development Hub",
    lead: "Batoulie",
    leadPhoto: teamPhoto("batoulie"),
    logo: divisionLogo("sustainable-development"),
    art: {
      a: "Applies evidence to population health and sustainability.",
      r: "Keeps grants compliant and research ethical.",
      t: "Lasting health and development outcomes for communities and institutions.",
    },
    summary:
      "Global sustainability, public health and international development — donor grants, government and county programme contracts, evaluation and consultancy.",
    tags: ["Public health", "Sustainability", "Donor programmes", "Evaluation"],
  },
];

export type Leader = {
  name: string;
  role: string;
  photo: string;
  note?: string;
};

export const leadership: Leader[] = [
  {
    name: "Regan Chisienya Mmasi",
    role: "Managing Director & CEO (Pillar 11) · Personal brand: LE GRAND G",
    photo: teamPhoto("regan"),
    note: "Chairs the board and oversees the institution as a whole: all ten divisions, the parent company and Pillar 12. Each divisional director reports weekly to the Managing Director & CEO on results, safety, licences and money.",
  },
  {
    name: "Batoulie",
    role: "Group Director of Finance · Director in charge of Divisions 9 & 10",
    photo: teamPhoto("batoulie"),
  },
  {
    name: "Peter",
    role: "Group Director, Projects, Operations & Administration · Director, Le Grand Finance",
    photo: teamPhoto("peter"),
  },
  {
    name: "Vinny",
    role: "Group Director, Creative Media, Communications & Brand · Director, Le Grand Artemis",
    photo: teamPhoto("vinny"),
  },
  {
    name: "Slash / Churchill",
    role: "Group Director, Business Development & Partnerships · Director, Corporate Wellness & Institute of Medical & Professional Excellence",
    photo: teamPhoto("slash-churchill"),
  },
  {
    name: "Pajero",
    role: "Group Director, Executive Office & Brand Coordination · Director, Français Connect Kenya",
    photo: teamPhoto("pajero"),
  },
  {
    name: "Onesmus",
    role: "Group Director, Technology, Systems & Innovation · Director, Healthcare & Aeromedical International",
    photo: teamPhoto("onesmus"),
  },
  {
    name: "Rennick",
    role: "Director, Mosaic Networks · Assistant Group Operations Lead",
    photo: teamPhoto("rennick"),
  },
];

export const sharedServices = [
  {
    name: "Strategy, Governance & Legal",
    text: "Ten-year planning, board and company secretarial services, contract and IP management, regulatory compliance and brand licensing.",
  },
  {
    name: "Finance, Investment & Resources",
    text: "Central accounting, budgeting, treasury, tax and payroll, investment appraisal, donor and grant financial controls.",
  },
  {
    name: "Brand, Communications & Digital Identity",
    text: "Brand manual, creative direction, press and corporate communications, website and social media governance.",
  },
  {
    name: "Technology, Systems & Innovation",
    text: "Cybersecurity, cloud and backup, business systems, automation, digital learning and data protection compliance.",
  },
  {
    name: "Partnerships, Projects & Operations",
    text: "Business development pipeline, tenders and proposals, institutional partnerships, procurement, logistics and risk.",
  },
];