// src/data/site.ts

import manifest from "@/data/image-manifest.json";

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
  valueDefinitions: [
    { name: "Excellence", desc: "We set high standards across every division, measure outcomes honestly, and continuously improve our clinical, educational, commercial and community services." },
    { name: "Integrity", desc: "We act honestly, transparently and accountably. Every donor shilling, client payment and institutional decision is handled with clear governance and record-keeping." },
    { name: "Compassion", desc: "We serve patients, learners, clients and communities with empathy, dignity and respect, recognising the human needs behind every request." },
    { name: "Innovation", desc: "We apply digital health, creative media, technology systems and enterprise thinking to solve practical problems and move services forward." },
    { name: "Professionalism", desc: "We deliver competent, licensed, ethical and reliable services through qualified people, clear scopes and approved operating procedures." },
    { name: "Creativity", desc: "We bring imagination and original thinking to education, communication, arts, media, branding and service design." },
    { name: "Collaboration", desc: "We work across our ten divisions and with external partners so that expertise is shared and impact is multiplied." },
    { name: "Accessibility", desc: "We make healthcare, training, language, wellness, finance and development services reachable and inclusive for communities and organisations." },
    { name: "Learning", desc: "We build knowledge, skills and professional capability through accredited courses, CPD, mentoring and continuous institutional development." },
    { name: "Impact", desc: "We measure results and focus on lasting change for individuals, families, enterprises, institutions and communities." },
  ],
  philosophy:
    "10 builds the institution. 11 is the leadership that builds and governs the excellence of its success. 12 protects its future.",
  philosophyDetail:
    "10 is the ten divisions, ten core values and ten founding roles. 11 is the Managing Director and CEO with the partnering directors: the leadership that builds the institution and governs the excellence of its success. 12 is the group-wide insurance and protection pillar.",
  overview:
    "LE GRAND MEDART LTD is a Kenyan multidisciplinary institution bringing together ten specialised divisions under one governance, financial and shared-service framework. Our divisions cover healthcare delivery, French language and cultural exchange, corporate occupational wellness, accredited professional education, international aeromedical coordination, professional networking and marketplace enterprise, responsible enterprise finance, arts and creative studios, regional humanitarian and community action, and global sustainable development. We exist to deliver practical, ethical, high-quality services while equipping people with relevant knowledge, building meaningful partnerships and developing specialised institutions that respond to real human and organisational needs across Kenya and the wider region.",
  whatWeDoDetail:
    "Through our ten divisions, LE GRAND MEDART provides licensed outpatient and home-based healthcare, telemedicine and chronic care; French language training, DELF/DALF preparation, translation and Le Petit Café cultural experiences; occupational health assessments, workplace wellness and first-aid training; accredited clinical, workplace and aviation short courses and CPD; domestic and international patient transfer coordination and clinical escort services; professional memberships, ethical matchmaking and cyber training through Mosaic Networks; responsible enterprise loans, financial literacy and insurance linkage through Le Grand Finance; stage, music, film, festival and studio productions through Le Grand Artemis and Le Grand Studios; agribusiness, poultry, food processing, connectivity and charitable field delivery through the Regional Humanitarian Action Hub; and donor-funded public health, county contracts, evaluation and sustainability programmes through the Global Sustainable Development Hub.",
  website: "www.legrandmedart.com",
  email: "info@legrandmedart.com",
  postalAddress: "P.O BOX 7394-00100, Nairobi, Kenya.",
  phone: "188379949",
  location: "Nairobi, Kenya",
  mottoShort: "Care · Excellence · Innovation",
};

export const mainLogo = "/images/logos/main-logo.png";
export const heroImage = manifest.hero?.["hero-main"] || "";
export const pageHeroes = manifest.hero || {};
export const teamPhoto = (slug: string) => `/images/team/${slug}.jpg`;
export const divisionLogo = (slug: string) => `/images/logos/divisions/${slug}.png`;

export const palette = [
  { name: "Burgundy", hex: "#800020", role: "Primary, dominant", use: "Cover bands, main headings, table headers, motto and identity lines" },
  { name: "Gold", hex: "#C9A227", role: "Signature accent", use: "Rules and dividers, highlights, cover details, emblem accents" },
  { name: "Royal Blue", hex: "#1F4E9C", role: "Secondary", use: "Sub-headings, directory labels, links, Divisions 4 and 6 accents" },
  { name: "Jungle Green", hex: "#2E7D4F", role: "Secondary", use: "ART statements, growth and sustainability content, Divisions 9 and 10 accents" },
  { name: "White", hex: "#FFFFFF", role: "Support, background", use: "Page background, reversed text on burgundy, breathing space" },
  { name: "Black", hex: "#111111", role: "Support, text", use: "Body text and tables; never a large background block" },
];

export type IncomeRow = { stream: string; how: string; basis: string; payer: string };
export type ServiceGroup = { group: string; services: { name: string; desc: string }[] };
export type RoleRow = { role: string; desc: string };
export type DivisionProject = { title: string; status: "ongoing" | "planned" | "completed"; desc: string };
export type GalleryItem = { src: string; caption: string };

export type Division = {
  slug: string;
  number: string;
  name: string;
  shortName?: string;
  accent: string;
  badgeBg: string;
  lead: string;
  leadRole: string;
  leadPhoto: string;
  logo: string;
  promise?: string;
  focus: string;
  art: { a: string; r: string; t: string };
  summary: string;
  mandate: string;
  objectives: string[];
  vision: string;
  mission: string;
  tags: string[];
  activities: string[];
  income: IncomeRow[];
  portfolio: ServiceGroup[];
  projects: DivisionProject[];
  partnerships: string[];
  gallery: GalleryItem[];
  roles: RoleRow[];
  opportunities: string[];
  enquiryEmail: string;
};

function getDivisionGallery(slug: string): GalleryItem[] {
  const fromManifest = (manifest.divisions as Record<string, GalleryItem[]>)?.[slug];
  return fromManifest && fromManifest.length > 0 ? fromManifest : [];
}

export const generalGallery: GalleryItem[] = manifest.general || [];

export const divisions: Division[] = [
  {
    slug: "healthcare",
    number: "Division 01",
    name: "Le Grand Healthcare",
    accent: "#800020",
    badgeBg: "#f9ecef",
    lead: "Director, Le Grand Healthcare",
    leadRole: "Group Director, Technology, Systems & Innovation · Director, Le Grand Healthcare & Aeromedical International",
    leadPhoto: "",
    logo: divisionLogo("healthcare"),
    promise: "Care That Makes Sense.",
    focus: "Healthcare delivery and medical services",
    art: {
      a: "Applies clinical knowledge to everyday health needs.",
      r: "Practises within professional and facility approvals.",
      t: "Improves health outcomes and access.",
    },
    summary:
      "Le Grand Healthcare delivers safe, ethical and accessible outpatient and primary care, diagnostics, licensed pharmacy services, home-based nursing, chronic disease and wound management, telemedicine, electronic medical records, community screening and patient education. It also prepares future hospital development under approved clinical governance.",
    mandate:
      "To deliver safe, ethical and accessible healthcare through licensed facilities, clinical governance, compliance registers and continuous patient education across clinic, home and digital settings.",
    objectives: [
      "Provide licensed outpatient, primary, home-based and chronic disease care with clear clinical protocols.",
      "Maintain clinical governance, patient safety records, drug licensing and facility compliance registers.",
      "Expand telemedicine, electronic medical records and remote monitoring to improve access.",
      "Build community preventive care, screening camps and school health education programmes.",
    ],
    vision: "Quality care that makes sense to every patient and reaches communities beyond the clinic walls through compassionate, licensed and accountable medical services.",
    mission: "To apply clinical knowledge within approved standards and improve health outcomes through accessible, dignified, affordable and well-governed care.",
    tags: ["Outpatient", "Home care", "Telemedicine", "Pharmacy", "Screening"],
    activities: [
      "Outpatient consultations, primary care and specialist referral coordination",
      "Home-based nursing, chronic disease management and chronic wound care",
      "Telemedicine consultations, electronic records and remote monitoring pilots",
      "Community screening camps, school health checks and patient education",
    ],
    income: [
      { stream: "Patient fees", how: "Consultations, diagnostics, procedures and pharmacy paid at point of care", basis: "Per service", payer: "Patients, cash or mobile money" },
      { stream: "Insurance reimbursements", how: "Claims under insurer contracts for covered care", basis: "Per claim", payer: "Insurers" },
      { stream: "SHA reimbursements", how: "Claims for services covered by the Social Health Authority", basis: "Per claim, under approval", payer: "Social Health Authority" },
      { stream: "Corporate & school retainers", how: "Fixed fee for staff clinics, school health and on-site cover", basis: "Monthly contract", payer: "Employers and schools" },
      { stream: "Home care & telemedicine", how: "Nursing visits and remote consultations", basis: "Per visit or consultation", payer: "Patients and families" },
      { stream: "Pharmacy & supplies margin", how: "Margin on licensed dispensing and medical supplies", basis: "Per sale", payer: "Patients and clinics" },
      { stream: "French for healthcare", how: "Language courses for clinicians and health workers", basis: "Per course", payer: "Learners and employers" },
    ],
    portfolio: [
      {
        group: "Outpatient and primary care",
        services: [
          { name: "General outpatient care", desc: "Walk-in and scheduled care for common illnesses, minor procedures and follow-up reviews." },
          { name: "Primary healthcare", desc: "Continuous first-contact care for individuals and families, including health risk checks." },
          { name: "Medical consultations", desc: "Doctor-led assessment, diagnosis, treatment planning and referral where needed." },
          { name: "Diagnostics", desc: "In-house and referred laboratory tests interpreted by qualified clinicians." },
          { name: "Pharmacy", desc: "Dispensing of prescribed and over-the-counter medicines under valid pharmacy licensing." },
          { name: "Preventive healthcare", desc: "Immunisation guidance, routine screening, lifestyle advice and wellness checks." },
          { name: "Specialist referrals", desc: "Onward referral coordination with patient consent and shared clinical records." },
        ],
      },
      {
        group: "Home, chronic and wound care",
        services: [
          { name: "Home-based care", desc: "Nursing and clinical support delivered at the patient's home with clear care plans." },
          { name: "Chronic disease management", desc: "Structured follow-up for conditions such as diabetes, hypertension and asthma." },
          { name: "Chronic wound management", desc: "Dressing, infection monitoring and healing plans for slow-healing wounds." },
          { name: "Post-operative home care", desc: "Wound care, drain management, mobility support and recovery monitoring after discharge." },
          { name: "Palliative and supportive care", desc: "Comfort care, symptom relief and practical support for patients and families." },
        ],
      },
      {
        group: "Digital health & telemedicine",
        services: [
          { name: "Telemedicine", desc: "Remote consultations by video, phone or secure messaging with documented advice." },
          { name: "Electronic medical records", desc: "Secure patient records with access control, audit trails and confidentiality safeguards." },
          { name: "Remote monitoring pilots", desc: "Blood pressure and glucose tracking with scheduled clinician review." },
          { name: "Future hospital development", desc: "Planning and partnerships for a future hospital facility, subject to approvals." },
        ],
      },
      {
        group: "Health education & patient experience",
        services: [
          { name: "French for healthcare", desc: "French language training tailored for clinicians, nurses and health workers." },
          { name: "The Le Grand Explanation", desc: "Plain-language explanation of diagnosis, medication and treatment at every visit." },
          { name: "Patient Education Studio", desc: "Visual anatomy, models and digital illustrations to help patients understand care." },
          { name: "Community screening camps", desc: "Blood pressure, glucose and BMI screening with clear referral pathways." },
          { name: "School health programmes", desc: "Health checks and education delivered with schools and parents." },
        ],
      },
    ],
    projects: [
      { title: "Community Screening Programme", status: "ongoing", desc: "Blood pressure, glucose and BMI screening camps with clear referral pathways into licensed care." },
      { title: "Telemedicine Pilot", status: "planned", desc: "Remote consultations and follow-up for underserved communities." },
    ],
    partnerships: ["Accredited diagnostic laboratories", "Hospital and specialist referral networks", "Schools and corporate employers"],
    gallery: getDivisionGallery("healthcare"),
    roles: [
      { role: "Director, Le Grand Healthcare", desc: "Sets clinical strategy; approves service launches; holds clinical accountability; reports weekly to the Managing Director & CEO." },
      { role: "Medical Director", desc: "Approves diagnoses and treatment protocols; supervises doctors; leads clinical audit." },
      { role: "Nursing Services Manager", desc: "Manages nursing rosters, clinical supervision and home/facility nurse quality." },
      { role: "Pharmacy and Supplies Lead", desc: "Manages pharmacy licensing, dispensing, procurement and cold chain." },
      { role: "Home and Chronic Care Lead", desc: "Runs home-based, chronic disease and wound care programmes." },
      { role: "Digital Health and Telemedicine Lead", desc: "Runs telemedicine, electronic records and data protection compliance." },
      { role: "Clinical Quality and Compliance Officer", desc: "Maintains compliance registers and prepares facilities for inspections." },
      { role: "Divisional Finance and Billing Officer", desc: "Manages billing, insurance claims and receivables; reports to Group Finance." },
    ],
    opportunities: [
      "Health insurance and hospital networks",
      "Home-care demand for ageing families",
      "Telemedicine for underserved areas",
      "School and workplace health contracts",
      "Medical travel health support",
      "Health education content",
    ],
    enquiryEmail: "healthcare@legrandmedart.com",
  },
  {
    slug: "francais-connect",
    number: "Division 02",
    name: "Français Connect Kenya",
    accent: "#1F4E9C",
    badgeBg: "#edf2fb",
    lead: "Director, Français Connect Kenya",
    leadRole: "Group Director, Executive Office & Brand Coordination",
    leadPhoto: "",
    logo: divisionLogo("francais-connect"),
    promise: "Come for the coffee. Discover the French. Stay for the experience.",
    focus: "French language, education and cultural exchange",
    art: {
      a: "Applies language to real life.",
      r: "Teaches to recognised standards.",
      t: "Opens education, work and travel to learners.",
    },
    summary:
      "Français Connect Kenya provides structured French language training from beginner to advanced levels, corporate and professional French courses, DELF and DALF examination preparation, professional translation and interpretation, conversation clubs, cultural immersion, Le Petit Café hospitality experiences, and French-language drama, music, film and entertainment.",
    mandate:
      "To deliver recognised French language education, professional translation and cultural exchange while maintaining academic standards, confidentiality and vibrant cultural experiences.",
    objectives: [
      "Deliver structured French courses and DELF/DALF pathways with clear academic assessment.",
      "Provide corporate, professional, aviation, hospitality and school language contracts.",
      "Offer certified translation and interpretation services for institutions and events.",
      "Host cultural immersion, conversation clubs and Le Petit Café events.",
    ],
    vision: "Making French language and Francophone culture a practical gateway for careers, education, travel and cultural appreciation.",
    mission: "To teach to recognised standards, connect cultures and create real-world opportunities for learners, clients and partners.",
    tags: ["Language training", "DELF / DALF", "Translation", "Le Petit Café", "Arts"],
    activities: [
      "French language training, school programmes and corporate courses",
      "DELF and DALF examination preparation and academic assessment",
      "English-French translation, interpretation and confidentiality management",
      "Conversation clubs, Le Petit Café events and French cultural performances",
    ],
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
          { name: "French language training", desc: "Structured beginner to advanced courses with progress assessment." },
          { name: "Corporate French", desc: "Tailored French courses for company teams and front-line staff." },
          { name: "French for professionals", desc: "Role-specific French for aviation, hospitality, healthcare and administration." },
          { name: "Online tutoring", desc: "Live remote lessons with qualified French tutors." },
          { name: "French for schools", desc: "Curriculum-aligned French programmes for schools." },
          { name: "School and community French programmes", desc: "Open programmes for children, youth and adults." },
        ],
      },
      {
        group: "Examinations",
        services: [
          { name: "DELF preparation", desc: "Targeted preparation for DELF diploma assessments." },
          { name: "DALF preparation", desc: "Advanced preparation for DALF diploma assessments." },
        ],
      },
      {
        group: "Translation and interpretation",
        services: [
          { name: "Translation", desc: "English–French and French–English document translation with quality checks." },
          { name: "Interpretation", desc: "Spoken interpretation for meetings, conferences, events and consultations." },
        ],
      },
      {
        group: "Culture, café and conversation",
        services: [
          { name: "Conversation clubs", desc: "Regular speaking practice sessions for learners at all levels." },
          { name: "Cultural immersion", desc: "Immersive French cultural activities, film afternoons and themed evenings." },
          { name: "Le Petit Café", desc: "Café and lounge space for French conversation, events and community gatherings, part of this division." },
        ],
      },
      {
        group: "French drama, music, film and entertainment",
        services: [
          { name: "French drama and music training", desc: "Acting, singing and music training in French." },
          { name: "French films", desc: "Screenings, discussions and productions in French." },
          { name: "French entertainment", desc: "Francophone shows, cultural showcases and events." },
        ],
      },
    ],
    projects: [
      { title: "Corporate French Rollout", status: "ongoing", desc: "Tailored language contracts for employers, schools and universities." },
      { title: "Le Petit Café Cultural Nights", status: "ongoing", desc: "Monthly conversation, film and cultural immersion evenings." },
    ],
    partnerships: ["Schools and universities", "Aviation and hospitality employers", "Francophone cultural institutions"],
    gallery: getDivisionGallery("francais-connect"),
    roles: [
      { role: "Director, Français Connect Kenya", desc: "Leads division strategy; approves programmes; maintains French standards; reports weekly to the Managing Director & CEO." },
      { role: "Academic Director", desc: "Designs curricula; sets level standards; approves assessments." },
      { role: "Lead French Teacher", desc: "Plans lessons, trains teachers and supports learner progress." },
      { role: "Translation and Interpretation Coordinator", desc: "Assigns translators; checks quality; protects confidentiality." },
      { role: "Examination Coordinator", desc: "Manages DELF and DALF registrations, timetables and exam centres." },
      { role: "Le Petit Café Manager", desc: "Runs the café, events and food safety standards." },
      { role: "Cultural Programmes Coordinator", desc: "Plans conversation clubs, film afternoons and cultural events." },
      { role: "Divisional Finance Officer", desc: "Manages fees, receivables and reporting to Group Finance." },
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
    enquiryEmail: "francais@legrandmedart.com",
  },
  {
    slug: "corporate-wellness",
    number: "Division 03",
    name: "Le Grand Corporate Wellness",
    accent: "#2E7D4F",
    badgeBg: "#ebf6f0",
    lead: "Director, Corporate Wellness & Institute",
    leadRole: "Group Director, Business Development & Partnerships",
    leadPhoto: "",
    logo: divisionLogo("corporate-wellness"),
    focus: "Occupational health and corporate wellness solutions",
    art: {
      a: "Applies occupational health to real workplaces.",
      r: "Protects workers within the law.",
      t: "Reduces illness and injury at work.",
    },
    summary:
      "Le Grand Corporate Wellness protects workforce health and legal compliance for employers of all sizes. Services include pre-employment and periodic medical assessments, occupational health surveillance, wellness programmes, workplace safety audits, first-aid and emergency preparedness training, HIV testing and counselling, workplace supplies and corporate medical consultancy.",
    mandate:
      "To protect workforce health and employer legal compliance through workplace medical assessments, multi-month wellness programmes, safety audits, first-aid certification and practical corporate consultancy.",
    objectives: [
      "Deliver pre-employment, periodic and fitness-for-work medical assessments.",
      "Run multi-month corporate wellness and health education programmes for employers.",
      "Provide workplace safety audits, first-aid certification and emergency preparedness.",
      "Advise employers on occupational health compliance and workplace risk reduction.",
    ],
    vision: "Healthier, safer and more productive workplaces across Kenya and the East African region.",
    mission: "To apply occupational health knowledge and practical workplace programmes that reduce illness, injury and absenteeism while improving productivity.",
    tags: ["Occupational health", "Assessments", "First aid", "Wellness", "Safety audits"],
    activities: [
      "Employee medical assessments, screening and fitness-for-work checks",
      "Workplace wellness, health talks and lifestyle education programmes",
      "Safety audits, risk assessments and emergency preparedness planning",
      "First-aid certification and corporate medical consultancy",
    ],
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
          { name: "Employee medical assessments", desc: "Pre-employment, periodic and fitness-for-work medical checks." },
          { name: "Occupational health surveillance", desc: "Records and health monitoring for hazardous or high-risk work." },
          { name: "Medical screenings", desc: "Blood pressure, glucose, BMI and general wellness checks." },
          { name: "HIV testing and counselling", desc: "Confidential testing, counselling and referral services." },
          { name: "Corporate medical consultancy", desc: "Medical advice to management on workforce health and compliance." },
        ],
      },
      {
        group: "Wellness and health education",
        services: [
          { name: "Workplace wellness programmes", desc: "Multi-month programmes covering fitness, nutrition, stress and chronic disease prevention." },
          { name: "Health education", desc: "Workplace talks, materials and awareness campaigns." },
          { name: "First aid and emergency preparedness", desc: "Certified first-aid courses, drills and emergency response planning." },
        ],
      },
    ],
    projects: [
      { title: "SME Workplace Health Retainers", status: "ongoing", desc: "Affordable retainer model for small and mid-sized employers." },
    ],
    partnerships: ["Corporate employers across sectors", "Licensed safety trainers", "Insurance and risk partners"],
    gallery: getDivisionGallery("corporate-wellness"),
    roles: [
      { role: "Director, Corporate Wellness", desc: "Leads the division; signs client contracts; approves programmes; reports weekly to the Managing Director & CEO." },
      { role: "Occupational Health Lead", desc: "Designs and runs workplace health assessments and surveillance." },
      { role: "Wellness Programme Manager", desc: "Manages multi-month employer wellness programmes." },
      { role: "Safety Audit Consultant", desc: "Leads workplace safety audits and compliance advice." },
    ],
    opportunities: [
      "Corporate health retainers",
      "Manufacturing and construction safety audits",
      "First-aid certification contracts",
      "Online occupational health training",
    ],
    enquiryEmail: "wellness@legrandmedart.com",
  },
  {
    slug: "institute",
    number: "Division 04",
    name: "Le Grand Institute of Medical & Professional Excellence",
    accent: "#1F4E9C",
    badgeBg: "#edf2fb",
    lead: "Director, Institute of Medical & Professional Excellence",
    leadRole: "Group Director, Business Development & Partnerships",
    leadPhoto: "",
    logo: divisionLogo("institute"),
    focus: "Medical education and professional development",
    art: {
      a: "Turns knowledge into competence.",
      r: "Keeps accreditation and assessment credible.",
      t: "Raises professional capability in health, workplace and aviation.",
    },
    summary:
      "Le Grand Institute of Medical & Professional Excellence provides accredited short courses, CPD modules, emergency and first-aid certification, digital health and telemedicine training, occupational health training, aviation medicine awareness and custom institutional in-service training contracts for hospitals, schools and companies.",
    mandate:
      "To provide accredited, assessment-based training and continuing professional development that raises competence, career mobility and institutional standards.",
    objectives: [
      "Deliver accredited medical, clinical, workplace and professional courses.",
      "Maintain credible assessment, CPD records and certification processes.",
      "Partner with hospitals, schools and employers for in-service training.",
      "Expand digital learning and aviation medicine training.",
    ],
    vision: "A centre of professional excellence equipping health and workplace teams with verified, recognised competence.",
    mission: "To turn knowledge into credible, recognised capability through structured education, practical assessment and continuous professional development.",
    tags: ["Medical education", "CPD", "Accreditation", "Certification", "Aviation training"],
    activities: [
      "Clinical short courses, CPD modules and professional lectures",
      "Emergency, first-aid and workplace safety certification",
      "Digital health, telemedicine and aviation medicine training",
      "Institutional in-service training contracts and custom programmes",
    ],
    income: [
      { stream: "Course and certification fees", how: "Fees for accredited courses and exams", basis: "Per course or exam", payer: "Learners and employers" },
      { stream: "Institutional training contracts", how: "Contracted training for hospitals, schools and companies", basis: "Contract", payer: "Institutions" },
      { stream: "CPD and professional lectures", how: "Continuing professional development sessions", basis: "Per session or series", payer: "Professionals and employers" },
    ],
    portfolio: [
      {
        group: "Medical & health training",
        services: [
          { name: "Clinical short courses", desc: "Practical courses for nurses, clinicians and health workers." },
          { name: "Continuing professional development (CPD)", desc: "Structured CPD modules, lectures and refresher training." },
          { name: "Emergency and first aid certification", desc: "Certified first aid, CPR and emergency response courses." },
          { name: "Digital health & telemedicine training", desc: "Skills for remote consultations, records and health technology." },
        ],
      },
      {
        group: "Workplace & aviation training",
        services: [
          { name: "Occupational health training", desc: "Workplace health, safety and compliance competence courses." },
          { name: "Aviation medicine awareness", desc: "Aeromedical and aviation safety awareness training." },
          { name: "Institutional training contracts", desc: "Custom courses delivered for partner hospitals, schools and companies." },
        ],
      },
    ],
    projects: [
      { title: "Accredited CPD Catalogue", status: "ongoing", desc: "Structured professional modules for health workers and institutions." },
    ],
    partnerships: ["Hospitals and clinics", "Professional accreditation bodies", "Aviation and workplace training partners"],
    gallery: getDivisionGallery("institute"),
    roles: [
      { role: "Director, Institute", desc: "Leads training strategy; approves courses; manages accreditation relationships; reports weekly to the Managing Director & CEO." },
      { role: "Academic & Accreditation Lead", desc: "Maintains accreditation and assessment credibility." },
      { role: "Course Coordinators", desc: "Manage course delivery, trainers and learner progress." },
      { role: "Assessment & Certification Officer", desc: "Oversees assessment integrity and certificate issuance." },
    ],
    opportunities: [
      "Accredited CPD courses for health workers",
      "Hospital and clinic in-service training contracts",
      "Aviation and workplace medicine short courses",
      "Digital learning platform subscriptions",
    ],
    enquiryEmail: "institute@legrandmedart.com",
  },
  {
    slug: "aeromedical",
    number: "Division 05",
    name: "Le Grand Aeromedical International",
    accent: "#1F4E9C",
    badgeBg: "#edf2fb",
    lead: "Director, Aeromedical International",
    leadRole: "Group Director, Technology, Systems & Innovation · Director, Le Grand Healthcare & Aeromedical International",
    leadPhoto: "",
    logo: divisionLogo("aeromedical"),
    focus: "International patient transfers and aviation medicine",
    art: {
      a: "Applies clinical knowledge to patient mobility.",
      r: "Meets aviation, clinical and patient-safety rules.",
      t: "Makes international care safer and reachable.",
    },
    summary:
      "Le Grand Aeromedical International coordinates safe domestic and international patient transfers, clinical escort services, medical clearance and fitness-to-fly checks, and partnerships with airlines, receiving hospitals, air ambulance operators and medical assistance companies.",
    mandate:
      "To coordinate safe domestic and international patient transfers under strict aviation, clinical and patient-safety rules.",
    objectives: [
      "Coordinate international and regional patient transfers end to end.",
      "Provide qualified clinical escort services during air and ground travel.",
      "Maintain aviation, clinical and patient-safety compliance.",
      "Build durable airline, hospital, insurer and assistance company partnerships.",
    ],
    vision: "Making international care safer, smoother and reachable for patients across borders.",
    mission: "To apply clinical knowledge and aviation coordination standards to patient mobility, ensuring dignity and safety at every stage of travel.",
    tags: ["Air ambulance", "Escort", "Transfer coordination", "Aviation medicine"],
    activities: [
      "International and regional patient transfer coordination",
      "Clinical escort services by qualified medical escorts",
      "Aviation, hospital and assistance company partnership management",
      "Medical clearance and fitness-to-fly safety checks",
    ],
    income: [
      { stream: "Per-transfer coordination fees", how: "Coordination of patient transfers and logistics", basis: "Per case", payer: "Families, insurers and assistance companies" },
      { stream: "Escort service fees", how: "Clinical escort services during travel", basis: "Per case or mission", payer: "Families, insurers and partners" },
      { stream: "Airline and partner retainers", how: "Retainers for ongoing aeromedical coordination", basis: "Contract", payer: "Airlines and assistance partners" },
    ],
    portfolio: [
      {
        group: "Patient mobility & aviation medicine",
        services: [
          { name: "International transfer coordination", desc: "End-to-end planning for domestic and international patient transfers including ground and air legs." },
          { name: "Clinical escort services", desc: "Qualified medical escorts providing monitoring and care during transport." },
          { name: "Aviation and hospital partnerships", desc: "Coordinated pathways with airlines, receiving hospitals and assistance companies." },
          { name: "Medical clearance and safety checks", desc: "Fitness-to-fly assessment and aviation safety protocol compliance." },
        ],
      },
    ],
    projects: [
      { title: "Regional Transfer Partner Network", status: "ongoing", desc: "Agreements with airlines, hospitals and assistance companies across East Africa." },
    ],
    partnerships: ["Airlines and air ambulance operators", "Receiving and referring hospitals", "Medical assistance companies and insurers"],
    gallery: getDivisionGallery("aeromedical"),
    roles: [
      { role: "Director, Aeromedical International", desc: "Leads strategy; approves transfer protocols; manages aviation and hospital partnerships; reports weekly to the Managing Director & CEO." },
      { role: "Transfer Coordination Lead", desc: "Manages each transfer case, logistics and partner communication." },
      { role: "Clinical Escort Lead", desc: "Assigns and supervises qualified medical escorts." },
    ],
    opportunities: [
      "Insurer and assistance company partnerships",
      "International medical travel coordination",
      "Airline medical desk support",
      "Regional aeromedical transfers",
    ],
    enquiryEmail: "aeromedical@legrandmedart.com",
  },
  {
    slug: "mosaic-networks",
    number: "Division 06",
    name: "Mosaic Networks",
    accent: "#2E7D4F",
    badgeBg: "#ebf6f0",
    lead: "Director, Mosaic Networks",
    leadRole: "Assistant Group Operations Lead",
    leadPhoto: "",
    logo: divisionLogo("mosaic-networks"),
    focus: "Professional networking, enterprise and business development",
    art: {
      a: "Connects professionals to real work and to each other.",
      r: "Keeps membership, matchmaking and marketplace ethical and lawful.",
      t: "Builds a trusted professional community that sustains itself.",
    },
    summary:
      "Mosaic Networks is a commercial professional network providing memberships for professionals and enterprises, ethical vetting, matchmaking and provider listings, a transparent marketplace with disclosed commissions, and practical cyber awareness and security training.",
    mandate:
      "To build a trusted commercial professional network with transparent matchmaking, marketplace rules, provider vetting and enterprise development.",
    objectives: [
      "Grow professional and enterprise memberships.",
      "Run ethical vetting, matchmaking and provider listings.",
      "Operate a transparent marketplace with disclosed commissions.",
      "Deliver practical cyber awareness training for members and SMEs.",
    ],
    vision: "A trusted professional community connecting people to real work, partnerships and business opportunities.",
    mission: "To sustain a lawful, transparent and commercially viable professional network supported by ethical matchmaking and cyber safety.",
    tags: ["Professional network", "Membership", "Marketplace", "Cyber training"],
    activities: [
      "Member onboarding, vetting and professional community events",
      "Provider vetting, ethical matchmaking and listings",
      "Disclosed-commission marketplace transactions",
      "Cyber awareness and security training for members and enterprises",
    ],
    income: [
      { stream: "Professional and business memberships", how: "Annual or monthly membership fees", basis: "Annual or monthly", payer: "Professionals and businesses" },
      { stream: "Matchmaking and listing fees", how: "Ethical matchmaking and provider listings", basis: "Per listing or subscription", payer: "Members and providers" },
      { stream: "Marketplace commission", how: "Disclosed commission on marketplace transactions", basis: "Per transaction", payer: "Buyers/sellers" },
      { stream: "Cyber training", how: "Cyber awareness and security training", basis: "Per course", payer: "Individuals and employers" },
    ],
    portfolio: [
      {
        group: "Network, marketplace & training",
        services: [
          { name: "Professional memberships", desc: "Membership tiers for professionals, consultants and enterprises." },
          { name: "Ethical matchmaking & listings", desc: "Vetted professional connections, referrals and provider listings." },
          { name: "Marketplace with disclosed commissions", desc: "Transparent commercial marketplace with clear terms and disclosed fees." },
          { name: "Cyber training", desc: "Practical cyber awareness, data safety and security training." },
        ],
      },
    ],
    projects: [
      { title: "Verified Provider Directory", status: "ongoing", desc: "Vetting workflow for marketplace providers and member listings." },
    ],
    partnerships: ["SME associations", "Professional bodies", "Cyber security training providers"],
    gallery: getDivisionGallery("mosaic-networks"),
    roles: [
      { role: "Director, Mosaic Networks", desc: "Leads membership strategy; approves listings and provider vetting; manages revenue and partnerships; reports weekly to the Managing Director & CEO." },
      { role: "Membership & Community Manager", desc: "Runs member onboarding and community activities." },
      { role: "Marketplace & Vetting Officer", desc: "Vets providers, listings and marketplace compliance." },
    ],
    opportunities: [
      "Professional membership growth",
      "Enterprise matchmaking and listings",
      "Cyber training for SMEs",
      "Trusted marketplace expansion",
    ],
    enquiryEmail: "mosaic@legrandmedart.com",
  },
  {
    slug: "finance",
    number: "Division 07",
    name: "Le Grand Finance",
    accent: "#C9A227",
    badgeBg: "#fbf6e8",
    lead: "Director, Le Grand Finance",
    leadRole: "Group Director, Projects, Operations & Administration",
    leadPhoto: "",
    logo: divisionLogo("finance"),
    focus: "Financial inclusion and enterprise financing",
    art: {
      a: "Finances enterprise responsibly.",
      r: "Lends only within the licence and regulatory framework.",
      t: "Grows small enterprises into employers.",
    },
    summary:
      "Le Grand Finance provides responsible enterprise loans within regulatory limits, financial literacy and business readiness programmes, and linkage to licensed insurance and finance partners, helping small enterprises grow into sustainable employers.",
    mandate:
      "To provide responsible financial access, enterprise loans and financial literacy that grow small enterprises into employers while protecting client trust.",
    objectives: [
      "Lend responsibly within the approved licence and credit policy.",
      "Deliver practical financial literacy and enterprise readiness programmes.",
      "Link borrowers and enterprises to licensed insurance and finance partners.",
    ],
    vision: "Responsible enterprise finance that turns small businesses into sustainable employers.",
    mission: "To grow enterprise finance within the regulatory framework while protecting client funds and institutional trust.",
    tags: ["Enterprise finance", "Financial literacy", "Insurance linkage"],
    activities: [
      "Enterprise loan assessment, approval and disbursement",
      "Financial literacy, record-keeping and business training programmes",
      "Insurance and partner linkage referrals",
    ],
    income: [
      { stream: "Interest and fees on loans", how: "Responsible lending within licence", basis: "Recurring; regulated", payer: "Borrowers" },
      { stream: "Financial literacy programme contracts", how: "Training and literacy programmes", basis: "Per programme or contract", payer: "Enterprises and partners" },
      { stream: "Partner and insurance linkage fees", how: "Referral and linkage fees", basis: "Per agreement", payer: "Partners and insurers" },
    ],
    portfolio: [
      {
        group: "Enterprise finance",
        services: [
          { name: "Responsible business loans", desc: "Lending to small enterprises within regulatory limits and credit policy." },
          { name: "Financial literacy programmes", desc: "Practical money management, bookkeeping and business skills for borrowers." },
          { name: "Insurance and partner linkage", desc: "Connecting enterprises to licensed insurance and finance partners." },
        ],
      },
    ],
    projects: [
      { title: "Enterprise Readiness Programme", status: "planned", desc: "Combining responsible credit access with financial literacy training." },
    ],
    partnerships: ["Licensed insurers", "Business development partners", "SME groups and cooperatives"],
    gallery: getDivisionGallery("finance"),
    roles: [
      { role: "Director, Le Grand Finance", desc: "Leads the division; approves credit policy; oversees the licence route; reports weekly to the Managing Director & CEO." },
      { role: "Credit & Risk Officer", desc: "Assesses loan applications and portfolio risk." },
      { role: "Financial Literacy Lead", desc: "Runs financial literacy programmes for borrowers." },
    ],
    opportunities: [
      "Small enterprise lending",
      "Financial literacy contracts",
      "Insurance linkage partnerships",
      "Responsible finance expansion",
    ],
    enquiryEmail: "finance@legrandmedart.com",
  },
  {
    slug: "artemis",
    number: "Division 08",
    name: "Le Grand Artemis",
    shortName: "Includes Le Grand Studios",
    accent: "#800020",
    badgeBg: "#f9ecef",
    lead: "Director, Le Grand Artemis",
    leadRole: "Group Director, Creative Media, Communications & Brand",
    leadPhoto: "",
    logo: divisionLogo("artemis"),
    focus: "Arts, culture, creative industries and entertainment",
    art: {
      a: "Applies creative arts to public life.",
      r: "Respects performers, rights and audiences.",
      t: "Builds cultural pride and creative careers.",
    },
    summary:
      "Le Grand Artemis develops arts, culture, creative industries and entertainment — stage, music, film, festivals, showcases, commissioned productions, sponsorships and media production through Le Grand Studios.",
    mandate:
      "To develop cultural productions and creative services that respect performers, intellectual property and audiences while building creative careers.",
    objectives: [
      "Produce stage, music, film and cultural events.",
      "Grow Le Grand Studios for commissioned media and production.",
      "Manage sponsorships, cultural partnerships and commissioned productions.",
    ],
    vision: "Building cultural pride and creative careers through public arts and Le Grand Studios.",
    mission: "To apply creative arts to public life with respect for performers, rights and audiences while creating professional opportunities.",
    tags: ["Productions", "Le Grand Studios", "Festivals", "Sponsorship"],
    activities: [
      "Stage, music and cultural productions",
      "Le Grand Studios media production and commissioning",
      "Festivals, showcases and corporate cultural events",
    ],
    income: [
      { stream: "Ticket sales", how: "Admissions to shows and festivals", basis: "Per show or festival", payer: "Audiences" },
      { stream: "Sponsorship and partnerships", how: "Brand sponsorship and cultural partnerships", basis: "Contract", payer: "Sponsors and partners" },
      { stream: "Commissioned productions and events", how: "Commissioned creative work", basis: "Per project", payer: "Clients and institutions" },
    ],
    portfolio: [
      {
        group: "Creative arts & Le Grand Studios",
        services: [
          { name: "Productions and events", desc: "Stage, music, dance and cultural productions." },
          { name: "Le Grand Studios", desc: "Creative production studio within Division 8 for media and commissioned work." },
          { name: "Festivals and showcases", desc: "Public festivals, showcases and cultural celebrations." },
          { name: "Commissioned creative work", desc: "Events, media, photography and productions commissioned by partners." },
        ],
      },
    ],
    projects: [
      { title: "Annual Cultural Showcase", status: "planned", desc: "Flagship festival bringing together stage, film and music." },
    ],
    partnerships: ["Cultural institutions", "Corporate sponsors", "Performing arts groups"],
    gallery: getDivisionGallery("artemis"),
    roles: [
      { role: "Director, Le Grand Artemis", desc: "Leads strategy; approves productions; manages budgets and sponsors; reports weekly to the Managing Director & CEO." },
      { role: "Creative Producer", desc: "Manages productions and cultural events." },
      { role: "Studio Lead (Le Grand Studios)", desc: "Runs studio operations and commissioned work." },
    ],
    opportunities: [
      "Cultural festivals and productions",
      "Sponsorship partnerships",
      "Commissioned creative projects",
      "Le Grand Studios growth",
    ],
    enquiryEmail: "artemis@legrandmedart.com",
  },
  {
    slug: "humanitarian-hub",
    number: "Division 09",
    name: "Le Grand Regional Humanitarian Action Hub",
    accent: "#2E7D4F",
    badgeBg: "#ebf6f0",
    lead: "Director in charge, Division 9",
    leadRole: "Group Director of Finance · Director in charge of Divisions 9 & 10",
    leadPhoto: "",
    logo: divisionLogo("humanitarian-hub"),
    focus: "Humanitarian assistance and community development",
    art: {
      a: "Applies humanitarian field delivery to real need.",
      r: "Keeps every donor and public-benefit shilling accounted for.",
      t: "Builds resilient communities and productive enterprise.",
    },
    summary:
      "The Regional Humanitarian Action Hub delivers community development and humanitarian field programmes — agribusiness, poultry, food produce, processing contracts, community connectivity services and charitable programmes — with strict ring-fencing of donor and restricted public-benefit funds.",
    mandate:
      "To deliver humanitarian field programmes and productive community enterprise while keeping every donor and public-benefit shilling fully accounted for.",
    objectives: [
      "Run agribusiness, poultry and food processing initiatives.",
      "Deliver community connectivity and charitable field programmes.",
      "Ring-fence donor and restricted public-benefit funds in separate accounts.",
    ],
    vision: "Resilient communities built through accountable humanitarian action and productive local enterprise.",
    mission: "To apply field delivery and development finance to real community need while protecting donor and public trust.",
    tags: ["Humanitarian action", "Agribusiness", "Community development"],
    activities: [
      "Farm, poultry and food produce initiatives",
      "Agribusiness and food processing contracts",
      "Community connectivity services",
      "Charitable and humanitarian field programmes",
    ],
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
          { name: "Agribusiness and poultry", desc: "Farm, poultry and food produce programmes supporting local livelihoods." },
          { name: "Processing contracts", desc: "Food processing, packaging and value addition." },
          { name: "Connectivity services", desc: "Community connectivity projects and digital access." },
          { name: "Charitable community programmes", desc: "Community and humanitarian field projects run with accountability." },
        ],
      },
    ],
    projects: [
      { title: "Community Connectivity Pilot", status: "planned", desc: "Expanding connectivity and enterprise access in partner communities." },
    ],
    partnerships: ["County governments", "Development partners", "Community-based organisations"],
    gallery: getDivisionGallery("humanitarian-hub"),
    roles: [
      { role: "Director in charge, Division 9", desc: "Oversees finance, procurement and donor accountability; approves field budgets; reports weekly to the Managing Director & CEO." },
      { role: "Programme Leads", desc: "Run field programmes when appointed." },
      { role: "Field Finance Officer", desc: "Tracks restricted funds and field budgets." },
    ],
    opportunities: [
      "Agribusiness and food processing contracts",
      "Community connectivity projects",
      "Donor-funded humanitarian programmes",
      "Regional partnerships",
    ],
    enquiryEmail: "humanitarian@legrandmedart.com",
  },
  {
    slug: "sustainable-development",
    number: "Division 10",
    name: "Le Grand Global Sustainable Development Hub",
    accent: "#1F4E9C",
    badgeBg: "#edf2fb",
    lead: "Director in charge, Division 10",
    leadRole: "Group Director of Finance · Director in charge of Divisions 9 & 10",
    leadPhoto: "",
    logo: divisionLogo("sustainable-development"),
    focus: "Global sustainability, public health and international development",
    art: {
      a: "Applies evidence to population health and sustainability.",
      r: "Keeps grants compliant and research ethical.",
      t: "Lasting health and development outcomes for communities and institutions.",
    },
    summary:
      "The Global Sustainable Development Hub delivers public health programmes, donor-funded grants, government and county programme contracts, monitoring, evaluation, impact reporting, consultancy and long-term sustainability initiatives under strict grant compliance and ethical research rules.",
    mandate:
      "To deliver evidence-based public health and sustainability programmes under compliant grant management and ethical research standards.",
    objectives: [
      "Deliver donor, government and county programme contracts.",
      "Maintain grant compliance, ethical evaluation and transparent reporting.",
      "Provide monitoring, evaluation and impact assessment services.",
    ],
    vision: "Lasting health and development outcomes for communities and institutions across Kenya and beyond.",
    mission: "To apply evidence and compliant programme delivery to population health, environmental sustainability and institutional capacity.",
    tags: ["Public health", "Sustainability", "Donor programmes", "Evaluation"],
    activities: [
      "Public health programme design and delivery",
      "County and government programme contracts",
      "Monitoring, evaluation, research and impact consultancy",
      "Sustainability and community resilience projects",
    ],
    income: [
      { stream: "Donor grants and programme contracts", how: "Restricted grants and programme contracts", basis: "Per project; restricted", payer: "Donors and funders" },
      { stream: "Government and county contracts", how: "Public health and development contracts", basis: "Per contract", payer: "Government and counties" },
      { stream: "Evaluation and consultancy fees", how: "Monitoring, evaluation and advisory", basis: "Per project", payer: "Institutions and funders" },
    ],
    portfolio: [
      {
        group: "Public health, sustainability & development",
        services: [
          { name: "Donor-funded programmes", desc: "Restricted public health and development projects with compliant reporting." },
          { name: "Government & county contracts", desc: "Public health programme delivery and community interventions." },
          { name: "Evaluation and consultancy", desc: "Monitoring, evaluation, research and impact reporting." },
          { name: "Sustainability programmes", desc: "Long-term development, resilience and capacity-building." },
        ],
      },
    ],
    projects: [
      { title: "County Public Health Evaluation", status: "planned", desc: "Framework for monitoring and reporting public health outcomes." },
    ],
    partnerships: ["County governments", "Development partners", "Research and evaluation institutions"],
    gallery: getDivisionGallery("sustainable-development"),
    roles: [
      { role: "Director in charge, Division 10", desc: "Oversees grant finance, donor compliance and evaluation budgets; approves bids and budgets; reports weekly to the Managing Director & CEO." },
      { role: "Programme Leads", desc: "Run public health and development programmes when appointed." },
      { role: "Grants & Compliance Officer", desc: "Manages restricted funds and donor reporting." },
    ],
    opportunities: [
      "Donor-funded public health programmes",
      "County and government contracts",
      "Evaluation and impact measurement",
      "International development partnerships",
    ],
    enquiryEmail: "development@legrandmedart.com",
  },
];

export type Leader = { name: string; role: string; photo: string; note?: string };

export const leadership: Leader[] = [
  {
    name: "Managing Director & CEO (Pillar 11)",
    role: "Chairs the board and oversees the institution as a whole: all ten divisions, the parent company and Pillar 12.",
    note: "Each divisional director reports weekly to the Managing Director & CEO on results, safety, licences and money.",
    photo: "",
  },
  { name: "Founding Partnering Director — Finance", role: "Group Director of Finance · Director in charge of Divisions 9 & 10", photo: "" },
  { name: "Founding Partnering Director — Projects & Operations", role: "Group Director, Projects, Operations & Administration · Director, Le Grand Finance", photo: "" },
  { name: "Founding Partnering Director — Creative & Brand", role: "Group Director, Creative Media, Communications & Brand · Director, Le Grand Artemis (including Le Grand Studios)", photo: "" },
  { name: "Founding Partnering Director — Business & Corporate", role: "Group Director, Business Development & Partnerships · Director, Corporate Wellness & Institute of Medical & Professional Excellence", photo: "" },
  { name: "Founding Partnering Director — Executive Office & Francophone", role: "Group Director, Executive Office & Brand Coordination · Director, Français Connect Kenya (including Le Petit Café)", photo: "" },
  { name: "Founding Partnering Director — Health & Technology", role: "Group Director, Technology, Systems & Innovation · Director, Le Grand Healthcare & Aeromedical International", photo: "" },
  { name: "Founding Partnering Director — Mosaic & Group Operations", role: "Director, Mosaic Networks (including cyber training) · Assistant Group Operations Lead", photo: "" },
];

export const additionalLeadershipRoles = [
  { role: "Founding Partnering Director: Insurance", who: "Director, Le Grand Global Health Assurance", oversees: "Pillar 12; group-wide insurance and protection" },
  { role: "Group Investment Director, Legal, Governance & Compliance Adviser, and Group Finance Manager", who: "Single appointment (to be made)", oversees: "Investment, legal, governance across all ten divisions; group finance management" },
  { role: "International Liaison & Chinese Language Relations Officer", who: "Vacant (interim cover: Managing Director & CEO)", oversees: "Cross-border relationships and partnerships" },
];

export const sharedServices = [
  {
    name: "Strategy, Governance & Legal",
    art: "A: turns the ten-year vision into annual plans. R: keeps the group lawful, transparent and accountable. T: builds an institution that outlasts its founders.",
    text: "Annual business plans, targets and 2027–2037 roadmap; board and company secretarial services; contract register; trademark and IP protection; brand licensing; regulatory compliance register; policy framework; conflict-of-interest register; shareholder relations; governance risk and audit coordination.",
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
  { number: "10", title: "Ten Divisions, Ten Values, Ten Founding Roles", text: "The ten operating divisions, ten core values and ten founding roles form the operating foundation of LE GRAND MEDART." },
  { number: "11", title: "Leadership — MD & Partnering Directors", text: "Pillar 11 is the Managing Director & CEO with the founding partnering directors: the leadership that builds the institution and governs the excellence of its success." },
  { number: "12", title: "Le Grand Global Health Assurance", text: "Pillar 12 is the group-wide insurance and protection pillar safeguarding the future of the institution and its clients." },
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
  { no: 13, mark: "LE PETIT CAFÉ", division: "Part of Division 2 (not separate entity)" },
  { no: 14, mark: "LE GRAND STUDIOS", division: "Part of Division 8 (not separate entity)" },
];

export const retiredNames = [
  { retired: "Le Grand Medical and Professional Training Hub", useInstead: "Le Grand Institute of Medical & Professional Excellence" },
  { retired: "Le Grand Sustainable Development, Community and Humanitarian Action Hub", useInstead: "Le Grand Regional Humanitarian Action Hub (Division 9) and Le Grand Global Sustainable Development Hub (Division 10)" },
  { retired: "Le Grand Global Public Health and International Development / Impact Network", useInstead: "Le Grand Global Sustainable Development Hub (public health sits inside Division 10)" },
  { retired: "Le Grand Microfinance", useInstead: "Le Grand Finance (Division 7)" },
  { retired: "Mosaic Networks with charitable or community functions", useInstead: "Mosaic Networks is a commercial professional network; charitable work sits in Division 9" },
  { retired: "The seven-division structure", useInstead: "The ten-division structure in the Operating Manual" },
  { retired: '"House" as the description of the institution', useInstead: '"Institution"' },
];

export const siteServices = [
  { slug: "healthcare-solutions", title: "Healthcare Solutions", color: "#800020", desc: "Licensed outpatient and primary care, diagnostics, pharmacy, home-based nursing, chronic disease and wound management, telemedicine and community screening through Le Grand Healthcare.", divisionSlug: "healthcare" },
  { slug: "corporate-wellness", title: "Corporate Wellness Solutions", color: "#2E7D4F", desc: "Occupational health retainers, employee medical assessments and screenings, multi-month wellness programmes, safety audits and first-aid certification for employers.", divisionSlug: "corporate-wellness" },
  { slug: "professional-training", title: "Professional Training & CPD", color: "#1F4E9C", desc: "Accredited clinical, workplace and aviation short courses, CPD modules, emergency certification and institutional in-service training contracts through the Institute.", divisionSlug: "institute" },
  { slug: "language-culture", title: "Language, Translation & Cultural Exchange", color: "#1F4E9C", desc: "French language training from beginner to advanced, corporate French, DELF/DALF preparation, English–French translation, interpretation and Le Petit Café cultural events.", divisionSlug: "francais-connect" },
  { slug: "aeromedical-transfer", title: "Aeromedical & Patient Mobility", color: "#1F4E9C", desc: "End-to-end international and regional patient transfer coordination, qualified clinical escort services, fitness-to-fly checks and airline-hospital partner networks.", divisionSlug: "aeromedical" },
  { slug: "financial-solutions", title: "Enterprise Finance & Financial Literacy", color: "#C9A227", desc: "Responsible business loans within regulatory limits, practical financial literacy and business readiness training, and linkage to licensed insurance and finance partners.", divisionSlug: "finance" },
  { slug: "consulting-advisory", title: "Consulting & Advisory", color: "#2E7D4F", desc: "Governance, compliance, project management, procurement, supplier vetting, cyber awareness and impact evaluation advisory across institutions.", divisionSlug: "mosaic-networks" },
  { slug: "technology-innovation", title: "Technology, Systems & Digital Innovation", color: "#1F4E9C", desc: "Cybersecurity, cloud systems, business automation, digital learning platforms, digital health support and data protection compliance.", divisionSlug: "mosaic-networks" },
  { slug: "sustainable-development-solutions", title: "Sustainable Development & Public Health", color: "#2E7D4F", desc: "Donor-funded public health programmes, county and government contracts, agribusiness, community connectivity, evaluation and long-term resilience projects.", divisionSlug: "sustainable-development" },
];

export const siteProjects = [
  { slug: "community-screening-programme", title: "Community Screening Programme", status: "Ongoing", color: "#800020", division: "Le Grand Healthcare", divisionSlug: "healthcare", desc: "Blood pressure, glucose and BMI screening camps with clear referral pathways into licensed outpatient and chronic care." },
  { slug: "corporate-french-rollout", title: "Corporate French Rollout", status: "Ongoing", color: "#1F4E9C", division: "Français Connect Kenya", divisionSlug: "francais-connect", desc: "Tailored French language contracts for employers, schools, universities and cultural institutions with measurable learner progress." },
  { slug: "regional-transfer-network", title: "Regional Aeromedical Transfer Network", status: "Ongoing", color: "#1F4E9C", division: "Le Grand Aeromedical International", divisionSlug: "aeromedical", desc: "Aviation, hospital and medical assistance company coordination pathways across East Africa." },
  { slug: "accredited-cpd-catalogue", title: "Accredited CPD Catalogue", status: "Ongoing", color: "#2E7D4F", division: "Le Grand Institute of Medical & Professional Excellence", divisionSlug: "institute", desc: "Structured clinical, workplace and aviation CPD modules with credible assessment and certification." },
  { slug: "enterprise-readiness-programme", title: "Enterprise Readiness Programme", status: "Planned", color: "#C9A227", division: "Le Grand Finance", divisionSlug: "finance", desc: "Pairing responsible enterprise credit with practical financial literacy and insurance linkage." },
  { slug: "community-connectivity-pilot", title: "Community Connectivity Pilot", status: "Planned", color: "#2E7D4F", division: "Le Grand Regional Humanitarian Action Hub", divisionSlug: "humanitarian-hub", desc: "Expanding community connectivity alongside agribusiness, poultry and accountable field programmes." },
];

export const siteTestimonials = [
  { name: "Employer Partner", role: "Manufacturing Sector", color: "#2E7D4F", quote: "Clear occupational health screening, safety audits and practical first-aid training that our staff can actually apply on the factory floor." },
  { name: "Institutional Client", role: "Education Sector", color: "#1F4E9C", quote: "Structured French programmes delivered reliably, with clear progress reporting and professional DELF/DALF pathways for our learners." },
  { name: "Community Partner", role: "County Programme", color: "#800020", quote: "Accountable field delivery, ring-fenced donor funds and transparent reporting throughout our joint public health and community initiatives." },
  { name: "Corporate Client", role: "Healthcare & Wellness", color: "#1F4E9C", quote: "Responsive home nursing, telemedicine coordination and clear communication for families and corporate staff alike." },
];

export const sitePartners = [
  "Hospital & diagnostic networks",
  "Airlines & assistance companies",
  "Schools & universities",
  "County governments",
  "Licensed insurers",
  "Development partners",
  "Professional & accreditation bodies",
  "Cultural & performing arts institutions",
];

export const siteNews = [
  { slug: "framework-launch", date: "December 2026", title: "Le Grand MedArt publishes the 2027–2037 institutional framework", excerpt: "Ten divisions, ten values and twelve pillars brought under one corporate identity, governance standard and shared-service model.", body: "Le Grand MedArt Ltd has consolidated its operating framework for 2027–2037, aligning ten specialist divisions and the 10-11-12 philosophy under one institutional standard. Each division operates with its own director, accounts, compliance registers and service portfolio while drawing on group shared services for strategy, finance, brand, technology and partnerships. The framework sets out clear accountability, ring-fenced donor and public-benefit funds, and weekly reporting to the Managing Director & CEO." },
  { slug: "aeromedical-partnerships", date: "December 2026", title: "Aeromedical International expands cross-border transfer coordination", excerpt: "New aviation, hospital and medical assistance partnerships strengthen regional patient mobility.", body: "Le Grand Aeromedical International is expanding its coordination network with airlines, receiving hospitals, air ambulance operators and medical assistance companies. Transfers are planned and executed under strict clinical, aviation and patient-safety protocols, with qualified clinical escorts and clear communication with families and insurers." },
  { slug: "francais-connect-intake", date: "December 2026", title: "Français Connect Kenya opens institutional intake and DELF/DALF pathways", excerpt: "Corporate French, school programmes, translation and Le Petit Café cultural events now open for enrolment.", body: "Français Connect Kenya is welcoming institutional partners for corporate French training, school and university programmes, DELF/DALF exam preparation, translation and interpretation services, and Le Petit Café cultural evenings. Programmes are delivered to recognised academic standards with continuous learner assessment." },
  { slug: "healthcare-digital-expansion", date: "December 2026", title: "Le Grand Healthcare expands telemedicine and community screening", excerpt: "Remote consultations, electronic records and school health programmes broaden access to preventive care.", body: "Le Grand Healthcare is scaling telemedicine consultations, electronic medical records and community screening camps covering blood pressure, glucose and BMI checks. The division continues to strengthen clinical governance, patient education through The Le Grand Explanation, and referrals into licensed specialist care." },
];

export const siteResources = [
  { title: "Corporate Profile", desc: "Comprehensive institutional overview covering the ten divisions, leadership structure, governance standards and service portfolios." },
  { title: "Operating Manual 2027–2037", desc: "Ten-year roadmap, twelve pillars, executive roles, shared services, compliance rules and institutional standards." },
  { title: "Policies & Frameworks", desc: "Governance, data protection, safeguarding, financial control, procurement and conflict-of-interest frameworks." },
  { title: "Annual Impact Summary", desc: "Measurable outcomes, programme milestones, community impact and verification reporting across divisions." },
];

export const siteFaqs = [
  { q: "How many divisions does LE GRAND MEDART operate?", a: "Ten specialist divisions under Le Grand MedArt Ltd, supported by group shared services and Pillar 12 (Le Grand Global Health Assurance)." },
  { q: "How do I contact a specific division?", a: "Open the division page under Our Divisions and use the division enquiry form, or contact us via info@legrandmedart.com or Tel: 188379949." },
  { q: "How does the group handle restricted donor funds?", a: "Restricted grants and public-benefit donations are ring-fenced in separate accounts and never used for commercial activity." },
  { q: "How can my organisation partner with LE GRAND MEDART?", a: "Use the Contact Us or Partners page to submit a partnership enquiry or request a consultation with the relevant division." },
];

export type LegalPage = { slug: string; title: string; summary: string; sections: { heading: string; body: string }[] };

export const legalPages: LegalPage[] = [
  { slug: "privacy-policy", title: "Privacy Policy", summary: "How LE GRAND MEDART LTD collects, uses and protects personal information.", sections: [ { heading: "Information we collect", body: "We collect contact details, enquiry messages, partnership submissions, career applications and service records submitted through our website or direct communications." }, { heading: "How we use information", body: "Information is used to respond to enquiries, deliver services, manage institutional partnerships, process applications and meet legal or regulatory obligations." }, { heading: "Data protection", body: "Personal data is handled in line with the Kenya Data Protection Act, with access control, confidentiality and secure retention practices." } ] },
  { slug: "terms", title: "Terms & Conditions", summary: "Terms governing use of the LE GRAND MEDART website and services.", sections: [ { heading: "Website use", body: "Content is provided for general institutional information. Regulated clinical, financial and aviation services are delivered only under applicable licences, approvals and written agreements." }, { heading: "Intellectual property", body: "The LE GRAND MEDART name, logos, emblems, division marks and website content are protected and may not be reproduced without written permission." } ] },
  { slug: "cookies", title: "Cookie Policy", summary: "How cookies and similar technologies are used on this website.", sections: [ { heading: "Essential cookies", body: "Basic cookies may be used to ensure site security, navigation stability and core functionality." }, { heading: "Analytics and preferences", body: "Where analytics or preference tools are enabled, they are used to understand site performance and improve user experience." } ] },
  { slug: "data-protection", title: "Data Protection Statement", summary: "Our commitment to lawful, fair and transparent handling of personal data under the Kenya Data Protection Act.", sections: [ { heading: "Lawful processing", body: "We process personal data with lawful basis, informed consent where required, confidentiality safeguards and clear retention periods." }, { heading: "Your rights", body: "Data subjects may request access, correction or clarification of personal information held by LE GRAND MEDART LTD through official contact channels." } ] },
  { slug: "disclaimer", title: "Website Disclaimer", summary: "General information notice regarding website content and regulated service scopes.", sections: [ { heading: "General information", body: "Website content does not replace professional medical advice, legal advice, aviation clearance or individual service agreements." }, { heading: "Service approvals", body: "Regulated activities operate strictly within facility, clinical, financial and aviation approvals and licences." } ] },
  { slug: "accessibility", title: "Accessibility Statement", summary: "Our aim to make the LE GRAND MEDART website clear, responsive and usable across devices.", sections: [ { heading: "Design standards", body: "We use semantic structure, readable typography, high-contrast colours and responsive layouts across desktop and mobile devices." }, { heading: "Feedback", body: "If you encounter accessibility barriers, please contact info@legrandmedart.com or Tel: 188379949 so we can improve the experience." } ] },
  { slug: "complaints", title: "Complaints & Feedback", summary: "How clients, partners and community members can submit feedback or complaints.", sections: [ { heading: "Submitting feedback", body: "Feedback and complaints may be submitted via our Contact page, by email to info@legrandmedart.com, or by phone on 188379949." }, { heading: "Handling and follow-up", body: "Each submission is logged, reviewed by the relevant division or group office and addressed with corrective action where needed." } ] },
  { slug: "safeguarding", title: "Safeguarding Policy", summary: "Our commitment to protecting children, vulnerable adults and communities across all programmes.", sections: [ { heading: "Zero tolerance", body: "LE GRAND MEDART maintains a zero-tolerance approach to abuse, exploitation, harassment and neglect across all divisions and partner activities." }, { heading: "Reporting and response", body: "Staff, partners and community members are expected to report safeguarding concerns immediately for confidential review and action." } ] },
  { slug: "code-of-conduct", title: "Code of Conduct", summary: "Professional, ethical and respectful conduct expected across all divisions and partner engagements.", sections: [ { heading: "Integrity and professionalism", body: "Directors, staff and representatives act with honesty, accountability, respect, confidentiality and compliance with applicable laws." }, { heading: "Conflicts of interest", body: "Related-party dealings, gifts and conflicts of interest must be declared and recorded transparently." } ] },
  { slug: "sitemap", title: "Global Sitemap", summary: "Directory of the main pages and ten division pages on this website.", sections: [ { heading: "Corporate pages", body: "Home, About Us, Our Divisions, Services & Solutions, Projects & Initiatives, Leadership & Governance, Testimonials, Partners & Collaborations, News & Insights, Careers, Resources & Publications, Contact Us, and Legal & Compliance pages." }, { heading: "Division pages", body: "Le Grand Healthcare, Français Connect Kenya, Le Grand Corporate Wellness, Le Grand Institute of Medical & Professional Excellence, Le Grand Aeromedical International, Mosaic Networks, Le Grand Finance, Le Grand Artemis, Le Grand Regional Humanitarian Action Hub, and Le Grand Global Sustainable Development Hub." } ] },
];

// ===== Image helpers =====
export function getAllImages(): GalleryItem[] {
  const out: GalleryItem[] = [];
  const seen = new Set<string>();
  const add = (item: GalleryItem) => {
    if (!item?.src || seen.has(item.src)) return;
    seen.add(item.src);
    out.push(item);
  };
  for (const g of generalGallery) add(g);
  for (const d of divisions) for (const g of d.gallery) add(g);
  return out;
}

export function getDivisionCover(slug: string): string {
  const d = divisions.find((x) => x.slug === slug);
  if (!d) return "";
  return d.gallery[0]?.src || "";
}

export function imageAt(pool: GalleryItem[], i: number): string {
  if (!pool.length) return "";
  return pool[i % pool.length].src;
}