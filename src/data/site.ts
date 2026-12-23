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
  mottoShort: "Care · Excellence · Innovation",
};

export const mainLogo = "/images/logos/main-logo.png";
export const teamPhoto = (slug: string) => `/images/team/${slug}.jpg`;
export const divisionLogo = (slug: string) =>
  `/images/logos/divisions/${slug}.png`;

export type IncomeRow = {
  stream: string;
  how: string;
  basis: string;
  payer: string;
};

export type ServiceGroup = {
  group: string;
  services: { name: string; desc: string }[];
};

export type RoleRow = {
  role: string;
  desc: string;
};

export type Division = {
  slug: string;
  number: string;
  name: string;
  shortName?: string;
  lead: string;
  leadRole: string;
  leadPhoto: string;
  logo: string;
  promise?: string;
  focus: string;
  art: { a: string; r: string; t: string };
  summary: string;
  tags: string[];
  income: IncomeRow[];
  portfolio: ServiceGroup[];
  roles: RoleRow[];
  opportunities: string[];
};

export const divisions: Division[] = [
  {
    slug: "healthcare",
    number: "Division 01",
    name: "Le Grand Healthcare",
    lead: "Onesmus",
    leadRole: "Director, Le Grand Healthcare & Aeromedical International",
    leadPhoto: teamPhoto("onesmus"),
    logo: divisionLogo("healthcare"),
    promise: "Care That Makes Sense.",
    focus: "Healthcare delivery and medical services",
    art: {
      a: "Applies clinical knowledge to everyday health needs.",
      r: "Practises within professional and facility approvals.",
      t: "Improves health outcomes and access.",
    },
    summary:
      "Outpatient and primary care, diagnostics, pharmacy, home-based and chronic care, wound management, telemedicine and future hospital development.",
    tags: ["Outpatient", "Home care", "Telemedicine", "Pharmacy"],
    income: [
      {
        stream: "Patient fees",
        how: "Consultations, diagnostics, procedures and pharmacy paid at point of care",
        basis: "Per service",
        payer: "Patients, cash or mobile money",
      },
      {
        stream: "Insurance reimbursements",
        how: "Claims under insurer contracts for covered care",
        basis: "Per claim",
        payer: "Insurers",
      },
      {
        stream: "SHA reimbursements",
        how: "Claims for services covered by the Social Health Authority",
        basis: "Per claim, under approval",
        payer: "Social Health Authority",
      },
      {
        stream: "Corporate & school retainers",
        how: "Fixed fee for staff clinics, school health and on-site cover",
        basis: "Monthly contract",
        payer: "Employers and schools",
      },
      {
        stream: "Home care & telemedicine",
        how: "Nursing visits and remote consultations",
        basis: "Per visit or consultation",
        payer: "Patients and families",
      },
      {
        stream: "Pharmacy & supplies margin",
        how: "Margin on licensed dispensing and medical supplies",
        basis: "Per sale",
        payer: "Patients and clinics",
      },
      {
        stream: "French for healthcare",
        how: "Language courses for clinicians and health workers",
        basis: "Per course",
        payer: "Learners and employers",
      },
    ],
    portfolio: [
      {
        group: "Outpatient and primary care",
        services: [
          { name: "General outpatient care", desc: "Walk-in and scheduled care for common illnesses and conditions" },
          { name: "Primary healthcare", desc: "Continuous first-contact care for individuals and families" },
          { name: "Medical consultations", desc: "Doctor-led assessment, diagnosis and treatment planning" },
          { name: "Diagnostics", desc: "In-house and referred tests with clinician interpretation" },
          { name: "Pharmacy", desc: "Dispensing of prescribed and over-the-counter medicines under licence" },
          { name: "Preventive healthcare", desc: "Immunisation, screening and routine health checks" },
          { name: "Specialist referrals", desc: "Onward referral with records shared under patient consent" },
        ],
      },
      {
        group: "Home, chronic and wound care",
        services: [
          { name: "Home-based care", desc: "Nursing and clinical care delivered at the patient's home" },
          { name: "Chronic disease management", desc: "Ongoing care plans for diabetes, hypertension and asthma" },
          { name: "Chronic wound management", desc: "Dressing, monitoring and healing plans for chronic wounds" },
          { name: "Post-operative home care", desc: "Wound, drain and mobility care after discharge" },
          { name: "Palliative and supportive care", desc: "Comfort, symptom control and family support" },
        ],
      },
      {
        group: "Digital health, telemedicine and growth services",
        services: [
          { name: "Telemedicine", desc: "Remote consultations by video, phone or secure messaging" },
          { name: "Electronic medical records", desc: "Secure records with access control and audit trails" },
          { name: "Online appointment booking", desc: "Scheduling, reminders and rescheduling" },
          { name: "Remote monitoring pilots", desc: "Blood pressure and glucose tracking with clinician review" },
          { name: "Future hospital development", desc: "Planning of a hospital facility, subject to approvals" },
        ],
      },
      {
        group: "Health education & patient experience",
        services: [
          { name: "French for healthcare", desc: "French language training for clinicians and health workers" },
          { name: "The Le Grand Explanation", desc: "Plain-language explanation of diagnosis and treatment at every visit" },
          { name: "Patient Education Studio", desc: "Visual anatomy, models and digital illustrations for patients" },
          { name: "Community screening camps", desc: "Blood pressure, glucose and BMI screening with referral" },
          { name: "School health programmes", desc: "Health checks and education for learners, with schools" },
        ],
      },
    ],
    roles: [
      { role: "Director, Le Grand Healthcare", desc: "Sets clinical strategy; approves service launches; holds clinical accountability; reports weekly to the MD & CEO" },
      { role: "Medical Director", desc: "Approves diagnoses and treatment protocols; supervises doctors; leads clinical audit" },
      { role: "Nursing Services Manager", desc: "Manages nursing rosters; supervises home and facility nurses" },
      { role: "Pharmacy and Supplies Lead", desc: "Manages pharmacy licence, dispensing, procurement and cold chain" },
      { role: "Home and Chronic Care Lead", desc: "Runs home-based, chronic and wound care programmes" },
      { role: "Digital Health and Telemedicine Lead", desc: "Runs telemedicine and records; ensures data protection" },
      { role: "Clinical Quality and Compliance Officer", desc: "Maintains compliance register; prepares for inspections" },
      { role: "Divisional Finance and Billing Officer", desc: "Manages billing, claims and receivables; reports to Group Finance" },
    ],
    opportunities: [
      "Health insurance and hospital networks",
      "Home-care demand for ageing families",
      "Telemedicine for underserved areas",
      "School and workplace health contracts",
      "Medical travel health support",
      "Health education content",
    ],
  },
  {
    slug: "francais-connect",
    number: "Division 02",
    name: "Français Connect Kenya",
    lead: "Pajero",
    leadRole: "Director, Français Connect Kenya · Group Director, Executive Office & Brand Coordination",
    leadPhoto: teamPhoto("pajero"),
    logo: divisionLogo("francais-connect"),
    promise: "Come for the coffee. Discover the French. Stay for the experience.",
    focus: "French language, education and cultural exchange",
    art: {
      a: "Applies language to real life.",
      r: "Teaches to recognised standards.",
      t: "Opens education, work and travel to learners.",
    },
    summary:
      "French language training, DELF/DALF examination preparation, translation and interpretation, cultural exchange, Le Petit Café, and French-language arts and entertainment.",
    tags: ["Language training", "DELF / DALF", "Translation", "Le Petit Café"],
    income: [
      { stream: "Tuition and course fees", how: "Fees for courses, term intakes and programmes", basis: "Per course or term", payer: "Learners and parents" },
      { stream: "Institutional language contracts", how: "Contracted French for companies, schools and universities", basis: "Contract", payer: "Institutions" },
      { stream: "Translation and interpretation", how: "Document translation and spoken interpretation", basis: "Per word or per job", payer: "Clients" },
      { stream: "Examination preparation", how: "DELF and DALF preparation and centre fees", basis: "Per exam cycle", payer: "Candidates" },
      { stream: "Le Petit Café", how: "Café sales, events and lounge membership", basis: "Daily sales; per event", payer: "Customers and event hirers" },
      { stream: "Arts and entertainment", how: "Tickets and fees for French drama, music, film and shows", basis: "Per show or production", payer: "Audiences and sponsors" },
    ],
    portfolio: [
      {
        group: "French language training",
        services: [
          { name: "French language training", desc: "Structured courses from beginner to advanced levels" },
          { name: "Corporate French", desc: "Tailored French for company staff" },
          { name: "French for professionals", desc: "Role-specific French for aviation, hospitality and other sectors" },
          { name: "Online tutoring", desc: "Live remote lessons with qualified tutors" },
          { name: "French for schools", desc: "Curriculum-aligned French for schools" },
          { name: "School and community programmes", desc: "Open programmes for children and adults" },
        ],
      },
      {
        group: "Examinations",
        services: [
          { name: "DELF preparation", desc: "Preparation for the DELF diplomas" },
          { name: "DALF preparation", desc: "Preparation for the DALF diplomas" },
        ],
      },
      {
        group: "Translation and interpretation",
        services: [
          { name: "Translation", desc: "English-French and French-English documents" },
          { name: "Interpretation", desc: "Spoken interpretation for meetings, events and consultations" },
        ],
      },
      {
        group: "Culture, café and conversation",
        services: [
          { name: "Conversation clubs", desc: "Regular speaking sessions for learners" },
          { name: "Cultural immersion", desc: "Immersive experiences of French culture" },
          { name: "Le Petit Café", desc: "Café and lounge space for French conversation and events" },
        ],
      },
      {
        group: "French drama, music, film and entertainment",
        services: [
          { name: "French drama and music training", desc: "Acting, singing and music in French" },
          { name: "French films", desc: "Screenings and productions in French" },
          { name: "French entertainment", desc: "Francophone shows and events" },
        ],
      },
    ],
    roles: [
      { role: "Director, Français Connect Kenya", desc: "Leads division strategy; approves programmes; keeps the French standard; reports weekly to the MD & CEO" },
      { role: "Academic Director", desc: "Designs curricula; sets level standards; approves assessment" },
      { role: "Lead French Teacher", desc: "Plans lessons, trains teachers and supports learners' progress" },
      { role: "Translation and Interpretation Coordinator", desc: "Assigns translators; checks quality; protects confidentiality" },
      { role: "Examination Coordinator", desc: "Manages DELF and DALF registrations and exam dates" },
      { role: "Le Petit Café Manager", desc: "Runs the café and events; sets food safety standards" },
      { role: "Cultural Programmes Coordinator", desc: "Plans conversation clubs, film afternoons and cultural events" },
      { role: "Divisional Finance Officer", desc: "Manages fees and receivables; reports to Group Finance" },
    ],
    opportunities: [
      "Corporate language programmes",
      "Aviation and healthcare French",
      "University and school partnerships",
      "DELF and DALF pathways",
      "Tourism and hospitality training",
      "Translation and interpretation contracts",
      "Café and event hire",
    ],
  },
  {
    slug: "corporate-wellness",
    number: "Division 03",
    name: "Le Grand Corporate Wellness",
    lead: "Slash / Churchill",
    leadRole: "Director, Corporate Wellness & Institute of Medical & Professional Excellence",
    leadPhoto: teamPhoto("slash-churchill"),
    logo: divisionLogo("corporate-wellness"),
    focus: "Occupational health and corporate wellness solutions",
    art: {
      a: "Applies occupational health to real workplaces.",
      r: "Protects workers within the law.",
      t: "Reduces illness and injury at work.",
    },
    summary:
      "Occupational health and corporate wellness for employers of all sizes: medical assessments, wellness programmes, safety audits, first aid, emergency preparedness and corporate consultancy.",
    tags: ["Occupational health", "Assessments", "First aid", "Wellness"],
    income: [
      { stream: "Monthly corporate retainers", how: "Recurring fees for ongoing occupational health and wellness", basis: "Monthly contract", payer: "Employers" },
      { stream: "Medical assessments and screening", how: "Fees per assessment or screening programme", basis: "Per employee or programme", payer: "Employers" },
      { stream: "Wellness programme fees", how: "Multi-month programmes for workforce health", basis: "Per programme", payer: "Employers" },
      { stream: "Training and first-aid courses", how: "Certified courses and in-house training", basis: "Per course or contract", payer: "Employers" },
      { stream: "Audits, compliance and consultancy", how: "Safety audits, compliance support and advice", basis: "Per project", payer: "Employers" },
      { stream: "Workplace supplies", how: "First aid, safety and workplace supplies", basis: "Per order", payer: "Employers" },
      { stream: "Online training", how: "E-learning licences and course access", basis: "Per learner or licence", payer: "Employers and individuals" },
    ],
    portfolio: [
      {
        group: "Occupational health",
        services: [
          { name: "Employee medical assessments", desc: "Pre-employment and fitness-for-work assessments" },
          { name: "Occupational health surveillance", desc: "Surveillance and records for hazardous work" },
          { name: "Medical screenings", desc: "Checks such as blood pressure, glucose and BMI" },
          { name: "HIV testing and counselling", desc: "Confidential testing with counselling and referral" },
          { name: "Corporate medical consultancy", desc: "Medical advice to employers on workforce health" },
        ],
      },
      {
        group: "Wellness and health education",
        services: [
          { name: "Workplace wellness programmes", desc: "Multi-month programmes for employee health" },
          { name: "Health education", desc: "Talks and materials on health topics" },
          { name: "First aid and emergency preparedness", desc: "First-aid courses and emergency response planning" },
          { name: "Safety audits", desc: "Workplace safety compliance reviews" },
        ],
      },
    ],
    roles: [
      { role: "Director, Corporate Wellness", desc: "Leads division strategy; signs client contracts; approves programmes; reports weekly to MD & CEO" },
      { role: "Occupational Health Lead", desc: "Designs and runs workplace health assessments and surveillance" },
      { role: "Wellness Programme Manager", desc: "Manages multi-month employer wellness programmes" },
      { role: "Training & First Aid Coordinator", desc: "Runs certified first aid and workplace training courses" },
      { role: "Safety Audit Consultant", desc: "Leads workplace safety audits and compliance advice" },
    ],
    opportunities: [
      "Corporate health retainers across SMEs and large employers",
      "Manufacturing and construction safety audits",
      "First-aid certification contracts",
      "Employee wellness programmes",
      "Online occupational health training",
    ],
  },
  {
    slug: "institute",
    number: "Division 04",
    name: "Le Grand Institute of Medical & Professional Excellence",
    lead: "Slash / Churchill",
    leadRole: "Director, Corporate Wellness & Institute of Medical & Professional Excellence",
    leadPhoto: teamPhoto("slash-churchill"),
    logo: divisionLogo("institute"),
    focus: "Medical education and professional development",
    art: {
      a: "Turns knowledge into verified competence.",
      r: "Keeps accreditation and assessment credible.",
      t: "Raises professional capability in health, workplace and aviation.",
    },
    summary:
      "Accredited courses and certification in health, workplace and aviation — turning knowledge into verified professional competence.",
    tags: ["Medical education", "CPD", "Accreditation", "Certification"],
    income: [
      { stream: "Course and certification fees", how: "Fees for accredited courses and exams", basis: "Per course or exam", payer: "Learners and employers" },
      { stream: "Institutional training contracts", how: "Contracted training for hospitals, schools and companies", basis: "Contract", payer: "Institutions" },
      { stream: "CPD and professional lectures", how: "Continuing professional development sessions", basis: "Per session or series", payer: "Professionals and employers" },
      { stream: "Accreditation & assessment fees", how: "Verification and assessment services", basis: "Per candidate", payer: "Candidates" },
    ],
    portfolio: [
      {
        group: "Medical & health training",
        services: [
          { name: "Clinical short courses", desc: "Practical courses for nurses, clinicians and health workers" },
          { name: "Continuing professional development (CPD)", desc: "Structured CPD modules and lectures" },
          { name: "Emergency and first aid certification", desc: "Certified first aid and emergency response courses" },
          { name: "Digital health & telemedicine training", desc: "Skills for remote consultations and health records" },
        ],
      },
      {
        group: "Workplace & aviation training",
        services: [
          { name: "Occupational health training", desc: "Workplace health and safety competence courses" },
          { name: "Aviation medicine awareness", desc: "Aeromedical and aviation safety training" },
          { name: "Institutional training contracts", desc: "Custom courses delivered for partner institutions" },
        ],
      },
    ],
    roles: [
      { role: "Director, Institute", desc: "Leads training strategy; approves courses; manages accreditation relationships; reports weekly to MD & CEO" },
      { role: "Academic & Accreditation Lead", desc: "Maintains accreditation and assessment credibility" },
      { role: "Course Coordinators", desc: "Manage course delivery, trainers and learner progress" },
      { role: "Assessment & Certification Officer", desc: "Oversees assessment integrity and certificate issuance" },
    ],
    opportunities: [
      "Accredited CPD courses for health workers",
      "Hospital and clinic in-service training contracts",
      "Aviation and workplace medicine short courses",
      "Digital learning platform subscriptions",
    ],
  },
  {
    slug: "aeromedical",
    number: "Division 05",
    name: "Le Grand Aeromedical International",
    lead: "Onesmus",
    leadRole: "Director, Le Grand Healthcare & Aeromedical International",
    leadPhoto: teamPhoto("onesmus"),
    logo: divisionLogo("aeromedical"),
    focus: "International patient transfers and aviation medicine",
    art: {
      a: "Applies clinical knowledge to patient mobility.",
      r: "Meets aviation, clinical and patient-safety rules.",
      t: "Makes international care safer and reachable.",
    },
    summary:
      "International patient transfers and aviation medicine: transfer coordination, clinical escort services and partnerships with airlines, hospitals and assistance companies.",
    tags: ["Air ambulance", "Escort", "Transfer coordination"],
    income: [
      { stream: "Per-transfer coordination fees", how: "Coordination of patient transfers and logistics", basis: "Per case", payer: "Families, insurers and assistance companies" },
      { stream: "Escort service fees", how: "Clinical escort services during travel", basis: "Per case or mission", payer: "Families, insurers and partners" },
      { stream: "Airline and partner retainers", how: "Retainers for ongoing aeromedical coordination", basis: "Contract", payer: "Airlines and assistance partners" },
    ],
    portfolio: [
      {
        group: "Patient mobility & aviation medicine",
        services: [
          { name: "International transfer coordination", desc: "End-to-end planning for domestic and international patient transfers" },
          { name: "Clinical escort services", desc: "Qualified medical escorts during air or ground transport" },
          { name: "Aviation and hospital partnerships", desc: "Coordinated pathways with airlines, hospitals and assistance companies" },
          { name: "Medical clearance and safety checks", desc: "Fitness-to-fly and aviation safety protocols" },
        ],
      },
    ],
    roles: [
      { role: "Director, Aeromedical International", desc: "Leads strategy; approves transfer protocols; manages aviation and hospital partnerships; reports weekly to MD & CEO" },
      { role: "Transfer Coordination Lead", desc: "Manages each transfer case, logistics and partner communication" },
      { role: "Clinical Escort Lead", desc: "Assigns and supervises medical escorts" },
    ],
    opportunities: [
      "Insurer and assistance company partnerships",
      "International medical travel coordination",
      "Airline medical desk support",
      "Regional aeromedical transfers",
    ],
  },
  {
    slug: "mosaic-networks",
    number: "Division 06",
    name: "Mosaic Networks",
    lead: "Rennick",
    leadRole: "Director, Mosaic Networks · Assistant Group Operations Lead",
    leadPhoto: teamPhoto("rennick"),
    logo: divisionLogo("mosaic-networks"),
    focus: "Professional networking, enterprise and business development",
    art: {
      a: "Connects professionals to real work and to each other.",
      r: "Keeps membership, matchmaking and marketplace ethical and lawful.",
      t: "Builds a trusted professional community that sustains itself.",
    },
    summary:
      "Professional networking, enterprise and business development: memberships, ethical matchmaking and listings, marketplace with disclosed commissions, and cyber training.",
    tags: ["Professional network", "Membership", "Marketplace", "Cyber training"],
    income: [
      { stream: "Professional and business memberships", how: "Annual or monthly membership fees", basis: "Annual or monthly", payer: "Professionals and businesses" },
      { stream: "Matchmaking and listing fees", how: "Ethical matchmaking and provider listings", basis: "Per listing or subscription", payer: "Members and providers" },
      { stream: "Marketplace commission", how: "Disclosed commission on marketplace transactions", basis: "Per transaction", payer: "Buyers/sellers" },
      { stream: "Cyber training", how: "Cyber awareness and security training", basis: "Per course", payer: "Individuals and employers" },
    ],
    portfolio: [
      {
        group: "Network & marketplace",
        services: [
          { name: "Professional memberships", desc: "Membership tiers for professionals and enterprises" },
          { name: "Ethical matchmaking & listings", desc: "Vetted professional connections and provider listings" },
          { name: "Marketplace with disclosed commissions", desc: "Transparent commercial marketplace" },
          { name: "Cyber training", desc: "Cyber awareness and security training for members" },
        ],
      },
    ],
    roles: [
      { role: "Director, Mosaic Networks", desc: "Leads membership strategy; approves listings and provider vetting; manages revenue and partnerships; reports weekly to MD & CEO" },
      { role: "Membership & Community Manager", desc: "Runs member onboarding and community activities" },
      { role: "Marketplace & Vetting Officer", desc: "Vets providers, listings and marketplace compliance" },
    ],
    opportunities: [
      "Professional membership growth",
      "Enterprise matchmaking and listings",
      "Cyber training for SMEs",
      "Trusted marketplace expansion",
    ],
  },
  {
    slug: "finance",
    number: "Division 07",
    name: "Le Grand Finance",
    lead: "Peter",
    leadRole: "Director, Le Grand Finance · Group Director, Projects, Operations & Administration",
    leadPhoto: teamPhoto("peter"),
    logo: divisionLogo("finance"),
    focus: "Financial inclusion and enterprise financing",
    art: {
      a: "Finances enterprise responsibly.",
      r: "Lends only within the licence and regulatory framework.",
      t: "Grows small enterprises into employers.",
    },
    summary:
      "Financial inclusion and enterprise financing — responsible loans, financial literacy programmes and insurance linkage — growing small enterprises into employers.",
    tags: ["Enterprise finance", "Financial literacy", "Insurance linkage"],
    income: [
      { stream: "Interest and fees on loans", how: "Responsible lending within licence", basis: "Recurring; regulated", payer: "Borrowers" },
      { stream: "Financial literacy programme contracts", how: "Training and literacy programmes", basis: "Per programme or contract", payer: "Enterprises and partners" },
      { stream: "Partner and insurance linkage fees", how: "Referral and linkage fees", basis: "Per agreement", payer: "Partners and insurers" },
    ],
    portfolio: [
      {
        group: "Enterprise finance",
        services: [
          { name: "Responsible business loans", desc: "Lending to small enterprises within regulatory limits" },
          { name: "Financial literacy programmes", desc: "Practical money and business skills for borrowers" },
          { name: "Insurance and partner linkage", desc: "Connecting enterprises to licensed insurance and finance partners" },
        ],
      },
    ],
    roles: [
      { role: "Director, Le Grand Finance", desc: "Leads the division; approves credit policy; oversees licence route; reports weekly to MD & CEO" },
      { role: "Credit & Risk Officer", desc: "Assesses loan applications and portfolio risk" },
      { role: "Financial Literacy Lead", desc: "Runs financial literacy programmes for borrowers" },
    ],
    opportunities: [
      "Small enterprise lending",
      "Financial literacy contracts",
      "Insurance linkage partnerships",
      "Responsible finance expansion",
    ],
  },
  {
    slug: "artemis",
    number: "Division 08",
    name: "Le Grand Artemis",
    shortName: "Includes Le Grand Studios",
    lead: "Vinny",
    leadRole: "Director, Le Grand Artemis · Group Director, Creative Media, Communications & Brand",
    leadPhoto: teamPhoto("vinny"),
    logo: divisionLogo("artemis"),
    focus: "Arts, culture, creative industries and entertainment",
    art: {
      a: "Applies creative arts to public life.",
      r: "Respects performers, rights and audiences.",
      t: "Builds cultural pride and creative careers.",
    },
    summary:
      "Arts, culture, creative industries and entertainment — productions, festivals, Le Grand Studios, sponsorships and commissioned events.",
    tags: ["Productions", "Le Grand Studios", "Festivals", "Sponsorship"],
    income: [
      { stream: "Ticket sales", how: "Admissions to shows and festivals", basis: "Per show or festival", payer: "Audiences" },
      { stream: "Sponsorship and partnerships", how: "Brand sponsorship and cultural partnerships", basis: "Contract", payer: "Sponsors and partners" },
      { stream: "Commissioned productions and events", how: "Commissioned creative work", basis: "Per project", payer: "Clients and institutions" },
    ],
    portfolio: [
      {
        group: "Creative arts & Le Grand Studios",
        services: [
          { name: "Productions and events", desc: "Stage, music and cultural productions" },
          { name: "Le Grand Studios", desc: "Creative production studio within Division 8" },
          { name: "Festivals and showcases", desc: "Public festivals and creative showcases" },
          { name: "Commissioned creative work", desc: "Events and productions commissioned by partners" },
        ],
      },
    ],
    roles: [
      { role: "Director, Le Grand Artemis", desc: "Leads strategy; approves productions; manages budgets and sponsors; reports weekly to MD & CEO" },
      { role: "Creative Producer", desc: "Manages productions and events" },
      { role: "Studio Lead (Le Grand Studios)", desc: "Runs studio operations and commissioned work" },
    ],
    opportunities: [
      "Cultural festivals and productions",
      "Sponsorship partnerships",
      "Commissioned creative projects",
      "Le Grand Studios growth",
    ],
  },
  {
    slug: "humanitarian-hub",
    number: "Division 09",
    name: "Le Grand Regional Humanitarian Action Hub",
    lead: "Batoulie",
    leadRole: "Group Director of Finance · Director in charge of Divisions 9 & 10",
    leadPhoto: teamPhoto("batoulie"),
    logo: divisionLogo("humanitarian-hub"),
    focus: "Humanitarian assistance and community development",
    art: {
      a: "Applies humanitarian field delivery to real need.",
      r: "Keeps every donor and public-benefit shilling accounted for.",
      t: "Builds resilient communities and productive enterprise.",
    },
    summary:
      "Humanitarian assistance and community development — agribusiness, poultry and food produce, processing contracts, connectivity services and charitable programmes.",
    tags: ["Humanitarian action", "Agribusiness", "Community development"],
    income: [
      { stream: "Farm, poultry and food produce sales", how: "Sales of produce and food items", basis: "Seasonal and recurring", payer: "Markets and buyers" },
      { stream: "Agribusiness and processing contracts", how: "Processing and agribusiness contracts", basis: "Per contract", payer: "Partners and buyers" },
      { stream: "Connectivity service fees", how: "Community connectivity services", basis: "Recurring", payer: "Users and partners" },
      { stream: "Restricted donations and grants", how: "Donor and public-benefit support", basis: "Restricted project funding", payer: "Donors and partners" },
    ],
    portfolio: [
      {
        group: "Humanitarian & community development",
        services: [
          { name: "Agribusiness and poultry", desc: "Farm, poultry and food produce programmes" },
          { name: "Processing contracts", desc: "Food processing and value addition" },
          { name: "Connectivity services", desc: "Community connectivity projects" },
          { name: "Charitable community programmes", desc: "Community and humanitarian field projects" },
        ],
      },
    ],
    roles: [
      { role: "Director in charge, Division 9", desc: "Oversees finance, procurement and donor accountability; approves field budgets; reports weekly to MD & CEO" },
      { role: "Programme Leads", desc: "Run field programmes when appointed" },
      { role: "Field Finance Officer", desc: "Tracks restricted funds and field budgets" },
    ],
    opportunities: [
      "Agribusiness and food processing contracts",
      "Community connectivity projects",
      "Donor-funded humanitarian programmes",
      "Regional partnerships",
    ],
  },
  {
    slug: "sustainable-development",
    number: "Division 10",
    name: "Le Grand Global Sustainable Development Hub",
    lead: "Batoulie",
    leadRole: "Group Director of Finance · Director in charge of Divisions 9 & 10",
    leadPhoto: teamPhoto("batoulie"),
    logo: divisionLogo("sustainable-development"),
    focus: "Global sustainability, public health and international development",
    art: {
      a: "Applies evidence to population health and sustainability.",
      r: "Keeps grants compliant and research ethical.",
      t: "Lasting health and development outcomes for communities and institutions.",
    },
    summary:
      "Global sustainability, public health and international development — donor grants, government and county programme contracts, evaluation and consultancy.",
    tags: ["Public health", "Sustainability", "Donor programmes", "Evaluation"],
    income: [
      { stream: "Donor grants and programme contracts", how: "Restricted grants and programme contracts", basis: "Per project; restricted", payer: "Donors and funders" },
      { stream: "Government and county contracts", how: "Public health and development contracts", basis: "Per contract", payer: "Government and counties" },
      { stream: "Evaluation and consultancy fees", how: "Monitoring, evaluation and advisory", basis: "Per project", payer: "Institutions and funders" },
    ],
    portfolio: [
      {
        group: "Public health, sustainability & development",
        services: [
          { name: "Donor-funded programmes", desc: "Restricted public health and development projects" },
          { name: "Government & county contracts", desc: "Public health programme delivery" },
          { name: "Evaluation and consultancy", desc: "Monitoring, evaluation and impact reporting" },
          { name: "Sustainability programmes", desc: "Long-term development and community resilience" },
        ],
      },
    ],
    roles: [
      { role: "Director in charge, Division 10", desc: "Oversees grant finance, donor compliance and evaluation budgets; approves bids and budgets; reports weekly to MD & CEO" },
      { role: "Programme Leads", desc: "Run public health and development programmes when appointed" },
      { role: "Grants & Compliance Officer", desc: "Manages restricted funds and donor reporting" },
    ],
    opportunities: [
      "Donor-funded public health programmes",
      "County and government contracts",
      "Evaluation and impact measurement",
      "International development partnerships",
    ],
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
    art: "A: turns the ten-year vision into annual plans. R: keeps the group lawful, transparent and accountable. T: builds an institution that outlasts its founders.",
    text: "Annual business plans, targets and the 2027–2037 roadmap; board and company secretarial services; contract register; trademark and IP protection; brand licensing; regulatory compliance register; policy framework; conflict-of-interest register; shareholder relations; governance risk and audit coordination.",
  },
  {
    name: "Finance, Investment & Resources",
    art: "A: converts resources into funded programmes. R: protects public, donor and client money. T: makes financial health visible for decisions.",
    text: "Central accounting and cost centres; budgeting and management accounts; treasury and cash-flow; payroll and statutory deductions; tax compliance; investment appraisal; financing structuring; donor and grant financial controls; insurance premium accounting; founder financial reporting.",
  },
  {
    name: "Brand, Communications & Digital Identity",
    art: "A: applies the brand to every touchpoint. R: keeps the name accurate and respectful. T: turns the institution's story into public trust.",
    text: "Brand manual and standards; creative direction and design system; corporate communications and press; website management; social media governance; photography and video; editorial calendar; email and digital systems; stationery and print; events and corporate protocol.",
  },
  {
    name: "Technology, Systems & Innovation",
    art: "A: applies technology to daily work. R: protects data and access. T: moves services online and into the future.",
    text: "Cybersecurity and access control; cloud hosting and backup; business systems and data management; automation and AI workflows; website technical operation; digital learning platform; digital health systems support; data protection compliance (Kenya DPA); IT helpdesk and devices; digital transformation roadmap.",
  },
  {
    name: "Partnerships, Projects & Operations",
    art: "A: links needs to resources and delivery. R: ensures commitments are met. T: builds lasting institutional relationships.",
    text: "Business development pipeline; tenders and proposal writing; institutional partnerships; corporate social investment matchmaking; project management office; procurement and supplier management; logistics and operations; group risk and business continuity; insurance coordination with licensed brokers; quality assurance and impact reporting.",
  },
];

export const pillars = [
  {
    number: "10",
    title: "Ten Divisions, Ten Values, Ten Founding Roles",
    text: "The ten operating divisions, ten core values and ten founding roles form the operating foundation of LE GRAND MEDART.",
  },
  {
    number: "11",
    title: "Leadership — MD & Partnering Directors",
    text: "Pillar 11 is the Managing Director & CEO with the founding partnering directors: the leadership that builds the institution and governs the excellence of its success.",
  },
  {
    number: "12",
    title: "Le Grand Global Health Assurance",
    text: "Pillar 12 is the group-wide insurance and protection pillar safeguarding the future of the institution and its clients.",
  },
];

export const trademarkRegister = [
  { no: 1, mark: "LE GRAND MEDART", division: "Parent company" },
  { no: 2, mark: "LE GRAND HEALTHCARE", division: "Division 1" },
  { no: 3, mark: "FRANÇAIS CONNECT KENYA", division: "Division 2" },
  { no: 4, mark: "LE GRAND CORPORATE WELLNESS", division: "Division 3" },
  { no: 5, mark: "LE GRAND INSTITUTE OF MEDICAL & PROFESSIONAL EXCELLENCE", division: "Division 4" },
  { no: 6, mark: "LE GRAND AEROMEDICAL INTERNATIONAL", division: "Division 5" },
  { no: 7, mark: "MOSAIC NETWORKS", division: "Division 6" },
  { no: 8, mark: "LE GRAND FINANCE", division: "Division 7" },
  { no: 9, mark: "LE GRAND ARTEMIS", division: "Division 8" },
  { no: 10, mark: "LE GRAND REGIONAL HUMANITARIAN ACTION HUB", division: "Division 9" },
  { no: 11, mark: "LE GRAND GLOBAL SUSTAINABLE DEVELOPMENT HUB", division: "Division 10" },
  { no: 12, mark: "LE GRAND GLOBAL HEALTH ASSURANCE", division: "Pillar 12" },
];