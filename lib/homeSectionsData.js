/* -------------------------------------------------------------------------- */
/*  ArkMED Main Website (arkmed.az) — 4-Language Content (EN, AZ, RU, AR)     */
/* -------------------------------------------------------------------------- */

export const ARKMED_CONTACT = {
  phonePrimary: "+994 50 212 48 90",
  phoneOffice: "+994 12 404 28 90",
  whatsappNumber: "994502124890",
  whatsappDisplay: "+994 50 212 48 90",
  email: "info@arkmed.az",
  procurementEmail: "procurement@arkmed.az",
  address: "Heydar Aliyev Ave 118, Baku, Azerbaijan",
  socials: [
    { name: "Instagram", handle: "@arkmed.az", href: "https://instagram.com/arkmed.az" },
    { name: "LinkedIn", handle: "ArkMED Global", href: "https://linkedin.com/company/arkmed-global" },
    { name: "Facebook", handle: "ArkMED Global", href: "https://facebook.com/arkmedglobal" },
    { name: "YouTube", handle: "@arkmedglobal", href: "https://youtube.com/@arkmedglobal" },
  ],
};

/* Partner Showcase for Main Website ("ArkMED Partners" area) */
export const FEATURED_BUSINESS_PARTNERS = [
  {
    id: "bp-1",
    initials: "CM",
    type: "Hospital",
    name: "Caspian International Medical Center",
    country: "Azerbaijan",
    flag: "🇦🇿",
    city: "Baku",
    specialization: "Multi-Specialty Tertiary Hospital, Oncology & Diagnostics",
    website: "https://caspianmed.az",
  },
  {
    id: "bp-2",
    initials: "BH",
    type: "Physician / Clinic",
    name: "Baku Heart & Interventional Institute",
    country: "Azerbaijan",
    flag: "🇦🇿",
    city: "Baku",
    specialization: "Cardiology, Cardiac Surgery & Preventive Diagnostics",
    website: "https://bakuheart.az",
  },
  {
    id: "bp-3",
    initials: "BS",
    type: "Clinic",
    name: "Bosphorus Smile & Aesthetic Clinic",
    country: "Türkiye",
    flag: "🇹🇷",
    city: "Istanbul",
    specialization: "Digital Dentistry, Implants & Facial Aesthetics",
    website: "https://bosphorussmile.tr",
  },
  {
    id: "bp-4",
    initials: "NF",
    type: "Medical Resort",
    name: "Naftalan Medical Wellness & Spa Center",
    country: "Azerbaijan",
    flag: "🇦🇿",
    city: "Naftalan",
    specialization: "Naftalan Oil Therapy, Dermatology & Joint Rehabilitation",
    website: "https://naftalanmedical.az",
  },
  {
    id: "bp-5",
    initials: "CN",
    type: "Hospital",
    name: "Charité Partner Spine & Neuro Institute",
    country: "Germany",
    flag: "🇩🇪",
    city: "Berlin",
    specialization: "Neurosurgery, Spine Microsurgery & Robotic Rehab",
    website: "https://berlinneuro.de",
  },
  {
    id: "bp-6",
    initials: "EF",
    type: "Laboratory & Clinic",
    name: "Emirates Fertility & Embryology Lab",
    country: "UAE",
    flag: "🇦🇪",
    city: "Dubai",
    specialization: "IVF, ICSI, PGT-A Genetic Screening & Reproductive Care",
    website: "https://emiratesivf.ae",
  },
];

/* 9 Medical Procurement Categories with Product Catalog highlights */
export const PROCUREMENT_CATEGORIES = [
  {
    id: "equipment",
    icon: "Cpu",
    leadTime: "2–4 weeks",
    cert: "CE · ISO 13485",
    samples: ["Patient Monitors", "Anesthesia Workstations", "Surgical Lighting", "ICU Ventilators"],
  },
  {
    id: "devices",
    icon: "Stethoscope",
    leadTime: "1–3 weeks",
    cert: "CE · FDA",
    samples: ["Infusion Pumps", "ECG Machines", "Defibrillators", "Endoscopy Towers"],
  },
  {
    id: "consumables",
    icon: "Syringe",
    leadTime: "5–10 days",
    cert: "ISO 13485 · Sterile",
    samples: ["Surgical Sutures", "IV Catheters", "Sterile Dressing Kits", "Personal Protective Gear"],
  },
  {
    id: "laboratory",
    icon: "FlaskConical",
    leadTime: "1–3 weeks",
    cert: "IVDR · CE",
    samples: ["Biochemistry Analyzers", "PCR Thermal Cyclers", "Centrifuges", "Reagents & Test Kits"],
  },
  {
    id: "hospital-supplies",
    icon: "Building2",
    leadTime: "1–2 weeks",
    cert: "CE · ISO 9001",
    samples: ["CSSD Sterilization Supplies", "Operating Room Packs", "Medical Gas Accessories", "Ward Disposables"],
  },
  {
    id: "diagnostics",
    icon: "ScanLine",
    leadTime: "3–6 weeks",
    cert: "CE · OEM Direct",
    samples: ["3T MRI & CT Systems", "4D Ultrasound Scanners", "Digital X-Ray / CBCT", "Mammography Units"],
  },
  {
    id: "rehabilitation",
    icon: "Accessibility",
    leadTime: "2–4 weeks",
    cert: "CE · Medical Grade",
    samples: ["Robotic Gait Trainers", "Electrotherapy & Laser Units", "Hydrotherapy Tubs", "Mobility Aids"],
  },
  {
    id: "furniture",
    icon: "BedDouble",
    leadTime: "2–4 weeks",
    cert: "ISO 13485 · EN 60601",
    samples: ["Electric ICU Beds", "Examination Tables", "Operating Tables", "Medical Carts & Cabinets"],
  },
  {
    id: "pharma",
    icon: "Pill",
    leadTime: "1–3 weeks",
    cert: "GMP · Cold-Chain",
    samples: ["Hospital Formularies", "Fertility & Endocrine Supplies", "Medical Aesthetics", "Clinical Nutrition"],
  },
];

export const HOME_SECTIONS = {
  /* ====================================================================== */
  /*  ENGLISH (Primary)                                                     */
  /* ====================================================================== */
  en: {
    hero: {
      badge: "International Medical Tourism & Healthcare Coordination",
      titleTop: ["World-Class", "Medical", "Tourism"],
      titlePrefix: "Centered in",
      rotatingWords: ["Azerbaijan", "Excellence", "Trust", "Care"],
      subtitle:
        "ArkMED connects international patients with accredited clinics and hospitals across Azerbaijan and global healthcare hubs—combining seamless medical tourism, hospital consulting, healthcare marketing, and certified medical procurement.",
      btnExplore: "Explore Medical Services",
      btnConsult: "Get a Free Consultation",
      btnPartner: "Become Our Partner",
    },
    medicalTourism: {
      eyebrow: "Medical Tourism",
      title: "Specialized Care.",
      titleHighlight: "Coordinated End-to-End.",
      subtitle:
        "Select any medical specialty below to explore procedures, step-by-step treatment timelines, accredited partner clinics, and direct booking options.",
      viewDetails: "Explore Service",
      proceduresWord: "procedures",
    },
    whyChoose: {
      eyebrow: "Why Choose ArkMED?",
      title: "Built Around Patient",
      titleHighlight: "Trust & Precision.",
      subtitle:
        "Every medical journey is guided by dedicated clinical coordinators who remove uncertainty from cross-border care.",
      items: [
        {
          title: "Personalized Medical Coordination",
          desc: "One dedicated ArkMED coordinator manages your records, appointments, and clinical schedule from first inquiry to recovery.",
        },
        {
          title: "Trusted Clinics & Hospitals",
          desc: "We partner exclusively with vetted, licensed hospitals, clinics, laboratories, and board-certified specialists.",
        },
        {
          title: "Multilingual Patient Support",
          desc: "Seamless communication and medical translation in English, Azerbaijani, Russian, Arabic, and Turkish.",
        },
        {
          title: "Transfers & Accommodation",
          desc: "End-to-end coordination of airport pickups, private clinic transfers, and recovery-friendly partner hotels.",
        },
        {
          title: "Transparent Pricing",
          desc: "Clear, itemized treatment estimates upfront with zero hidden fees or surprise hospital charges.",
        },
        {
          title: "Post-Treatment Coordination",
          desc: "Translated medical dossiers, recovery check-ins, and ongoing remote physician follow-up after you return home.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "How It Works",
      title: "Your Medical Journey,",
      titleHighlight: "Step by Step.",
      subtitle:
        "A clear, transparent patient engagement workflow designed so you feel supported at every clinical and travel milestone.",
      stageLabel: "Stage",
      cta: "Start Your Free Inquiry",
      stages: [
        {
          num: "01",
          title: "Initial Inquiry",
          desc: "Submit your treatment goal, preferred dates, and questions through our secure inquiry form or WhatsApp.",
        },
        {
          num: "02",
          title: "Medical Assessment",
          desc: "Evaluation of your medical records, lab results, and scans by specialists at our accredited partner clinics.",
        },
        {
          num: "03",
          title: "Telemedicine",
          desc: "Online video consultation directly with your treating doctor to review options and ask every question.",
        },
        {
          num: "04",
          title: "Treatment Proposal",
          desc: "Receive a written, personalized treatment plan, timeline, and transparent all-inclusive cost estimate.",
        },
        {
          num: "05",
          title: "Travel Coordination",
          desc: "Full arrangement of medical travel logistics, airport VIP transfers, accommodation, and interpreter support.",
        },
        {
          num: "06",
          title: "Medical Treatment",
          desc: "Execution of your medical procedures at vetted hospitals with zero waiting lists and personal bedside coordination.",
        },
        {
          num: "07",
          title: "Follow-up Support",
          desc: "Structured post-treatment care, translated discharge summaries, and remote doctor check-ins once you are home.",
        },
      ],
    },
    partners: {
      eyebrow: "Our Partners & Global Network",
      title: "ArkMED Partners &",
      titleHighlight: "ArkMED Network.",
      subtitle:
        "Two distinct pillars powering cross-border healthcare: direct institutional partnerships and our searchable international medical network.",
      partnersBoxTitle: "ArkMED Partners",
      partnersBoxSub:
        "Strategic collaboration with accredited clinics, hospitals, diagnostic laboratories, physicians, and healthcare business partners.",
      visitWebsite: "Official Website",
      becomePartnerBtn: "Become Our Partner",
      networkBoxTitle: "ArkMED Network",
      networkBoxSub:
        "Our dedicated international medical partnership network—a live database of countries, verified doctors, clinics, and medical institutions with custom partner profiles and patient reviews.",
      networkHighlightLabel: "Featured Inside ArkMED Network",
      networkCta: "Open Dedicated ArkMED Network Page",
      networkStats: [
        { value: "14+", label: "Countries" },
        { value: "265+", label: "Clinics & Hospitals" },
        { value: "100%", label: "Verified Profiles" },
      ],
    },
    destinations: {
      eyebrow: "Destinations",
      title: "Azerbaijan — Your Premier",
      titleHighlight: "Medical Tourism Hub.",
      subtitle:
        "Combining modern international hospitals, world-unique Naftalan therapeutic resorts, direct flight connectivity, and renowned hospitality.",
      badge: "Primary Destination · Azerbaijan",
      exploreCta: "Plan Care in Azerbaijan",
      places: [
        {
          id: "baku",
          name: "Baku",
          tagline: "Medical Tourism & Advanced Healthcare",
          desc: "Azerbaijan's capital and flagship clinical hub—home to JCI-level tertiary hospitals, IVF centers, digital dentistry, aesthetic surgery, ophthalmology, and 1-day executive diagnostics.",
          highlights: ["Tertiary Hospitals", "IVF & Dentistry", "Direct Int'l Flights"],
          gradient: "from-ark-950 via-ark-800 to-sea-700",
        },
        {
          id: "ganja",
          name: "Ganja",
          tagline: "Healthcare, Rehabilitation & Wellness",
          desc: "Western Azerbaijan's historic regional healthcare center offering modern medical clinics, structured post-operative rehabilitation, and tranquil wellness recovery.",
          highlights: ["Regional Clinics", "Rehabilitation", "Wellness Stays"],
          gradient: "from-sea-900 via-ark-900 to-sea-600",
        },
        {
          id: "naftalan",
          name: "Naftalan",
          tagline: "Medical Wellness & Oil Therapy",
          desc: "World-renowned healing destination exclusive to Azerbaijan—famous for medically supervised Naftalan oil baths treating joint disorders, psoriasis, spine pain, and dermatological conditions.",
          highlights: ["Naftalan Oil Baths", "5★ Medical Resorts", "Joint & Skin Care"],
          gradient: "from-amber-950 via-ark-900 to-sea-800",
        },
        {
          id: "goygol",
          name: "Goygol",
          tagline: "Nature, Relaxation & Wellness Tourism",
          desc: "Pristine alpine lakes, mountain air, and serene eco-resorts ideal for post-treatment recovery, restorative wellness retreats, and stress-free convalescence.",
          highlights: ["Alpine Recovery", "Wellness Retreats", "Nature Therapy"],
          gradient: "from-emerald-950 via-ark-900 to-sea-700",
        },
      ],
    },
    concierge: {
      eyebrow: "ArkMED Concierge",
      comingSoonBadge: "Coming Soon",
      title: "Personalized Patient Support —",
      titleHighlight: "Launching Soon.",
      subtitle:
        "We are building a dedicated ArkMED Concierge experience to elevate every detail of your medical stay, combining human care with next-generation AI assistance.",
      notActiveNote:
        "This service module is currently in development and not active yet. In the meantime, our coordinators assist you directly via the Contact form below.",
      whatsappRoadTitle: "WhatsApp Integration",
      whatsappRoadDesc: "Instant real-time itinerary updates, clinic reminders, and direct coordinator chat.",
      aiRoadTitle: "Smart Medical Concierge (AI)",
      aiRoadDesc: "Upcoming AI-powered medical triage, multilingual guidance, and personalized care companion.",
      features: [
        "Coordinating consultations",
        "Liaising with doctors & clinics",
        "Scheduling appointments",
        "Arranging transfers & hotel stays",
        "Professional translation services",
        "Dedicated post-treatment support",
      ],
      disabledBtn: "ArkMED Concierge · Coming Soon",
    },
    consultingMarketing: {
      eyebrow: "B2B Healthcare Growth",
      title: "Medical Consulting &",
      titleHighlight: "Healthcare Marketing.",
      subtitle:
        "Two specialized B2B service lines empowering hospitals, clinics, and medical brands to scale internationally.",
      consulting: {
        badge: "01 · Advisory & Operations",
        title: "Medical Consulting",
        desc: "Strategic management, international relations, and operational consulting tailored for hospitals, specialty clinics, and healthcare investors.",
        points: [
          "Hospital & clinic operational management consulting",
          "International relations & cross-border clinical partnerships",
          "International patient department (IPD) setup & workflow design",
          "Accreditation readiness (JCI / ISO) & quality governance",
        ],
        cta: "Request Consulting Proposal",
      },
      marketing: {
        badge: "02 · Brand & Patient Acquisition",
        title: "Healthcare Marketing",
        desc: "Compliant healthcare marketing, SMM (social media marketing), brand strategy, and multilingual campaigns engineered to attract international patients.",
        points: [
          "Medical brand strategy & positioning across target countries",
          "Healthcare SMM (Social Media Marketing) & medical content studios",
          "Multilingual search, performance & international patient funnels",
          "Doctor personal branding & digital reputation management",
        ],
        cta: "Grow Your Clinic Globally",
      },
    },
    procurement: {
      eyebrow: "Second Core Business Area",
      title: "Medical",
      titleHighlight: "Procurement.",
      subtitle:
        "Direct-from-OEM sourcing, regulatory compliance, and reliable supply chain delivery of certified equipment, devices, consumables, and hospital infrastructure.",
      catalogTitle: "Product Catalog (9 Core Categories)",
      catalogHint: "Click any category to inspect catalog lines and pre-fill your Request a Quote (RFQ).",
      tabRfq: "Request a Quote (RFQ)",
      tabSupplier: "Contact Suppliers / Sourcing Desk",
      categories: {
        equipment: {
          title: "Medical Equipment",
          desc: "ICU monitors, anesthesia systems, surgical lights, and clinical infrastructure.",
        },
        devices: {
          title: "Medical Devices",
          desc: "Certified diagnostic, surgical, infusion, and point-of-care medical devices.",
        },
        consumables: {
          title: "Medical Consumables",
          desc: "Sterile single-use clinical, surgical, and daily high-volume consumables.",
        },
        laboratory: {
          title: "Laboratory Equipment & Supplies",
          desc: "Analyzers, PCR platforms, centrifuges, reagents, and diagnostic test kits.",
        },
        "hospital-supplies": {
          title: "Hospital Supplies",
          desc: "End-to-end ward, CSSD sterilization, and operating room supply packages.",
        },
        diagnostics: {
          title: "Diagnostic Technologies",
          desc: "MRI, CT, digital X-ray, CBCT, and high-definition ultrasound imaging systems.",
        },
        rehabilitation: {
          title: "Rehabilitation Equipment",
          desc: "Physiotherapy, robotic neuro-rehab, hydrotherapy, and mobility solutions.",
        },
        furniture: {
          title: "Medical Furniture",
          desc: "Electric ICU beds, operating tables, exam chairs, and hospital ward cabinetry.",
        },
        pharma: {
          title: "Pharmaceutical & Healthcare Products",
          desc: "GMP-certified clinical pharmaceuticals, cold-chain products, and wellness lines.",
        },
      },
      rfq: {
        title: "Request a Quote (RFQ)",
        sub: "Tell us what your clinic or hospital needs. Our procurement engineers respond within 24 hours with OEM specifications and pricing.",
        orgLabel: "Hospital / Clinic / Company Name *",
        contactLabel: "Contact Person *",
        emailLabel: "Business Email *",
        phoneLabel: "Phone / WhatsApp *",
        catLabel: "Product Category *",
        qtyLabel: "Quantity / Specifications *",
        qtyPh: "Specify models, target quantities, delivery country, and timeline...",
        submit: "Submit RFQ",
        sentTitle: "RFQ Logged Successfully!",
        sentDesc: "has been assigned to the ArkMED Procurement Desk.",
      },
      supplier: {
        title: "Contact Certified Suppliers & Manufacturers",
        sub: "Are you a clinic seeking direct OEM introductions or an international manufacturer wanting to distribute through ArkMED?",
        roleClinic: "Hospital / Buyer Seeking Suppliers",
        roleManufacturer: "Manufacturer / OEM Supplier",
        msgPh: "Describe the product lines, certifications (CE/FDA/ISO), or target markets...",
        submit: "Connect with Sourcing Desk",
        sentTitle: "Supplier Inquiry Received!",
        sentDesc: "Our B2B procurement & supplier relations team will reply within 1 business day.",
        directEmailLabel: "Direct Procurement Desk:",
      },
    },
    faq: {
      eyebrow: "Frequently Asked Questions",
      title: "Clear Answers for",
      titleHighlight: "Patients & Partners.",
      categories: [
        "All",
        "Medical Services",
        "Pricing",
        "Treatment Process",
        "Accommodation & Transfers",
        "Translation",
        "Partnerships",
      ],
      items: [
        {
          cat: "Medical Services",
          q: "Which medical specialties and treatments does ArkMED coordinate?",
          a: "ArkMED coordinates 11 core categories—including IVF & Fertility, Dentistry, Hair Transplantation, Body Contouring & Aesthetic Surgery, Endocrinology, Gynecology, Azerbaijan's unique Naftalan Oil Therapy, Ophthalmology, Physiotherapy & Rehabilitation, Executive Diagnostics & Check-ups, plus Cardiology, Oncology, Orthopedics, and Neurosurgery.",
        },
        {
          cat: "Pricing",
          q: "How does pricing work, and are there hidden fees?",
          a: "Initial medical record evaluation and written treatment proposals are 100% free. Before you travel, you receive a transparent, itemized quote directly from the partner hospital or clinic with zero hidden commissions.",
        },
        {
          cat: "Treatment Process",
          q: "How long does it take to receive a medical assessment and online consultation?",
          a: "Once you submit your inquiry and medical documents, our partner specialists review your records within 24–48 hours and arrange an online telemedicine consultation with your treating physician before you book flights.",
        },
        {
          cat: "Accommodation & Transfers",
          q: "Does ArkMED arrange airport transfers and hotel accommodation?",
          a: "Yes. We coordinate private airport pickups, daily clinic-to-hotel transfers, and stays at vetted recovery-friendly hotels or medical sanatoriums in Baku, Ganja, Naftalan, Goygol, and international hubs.",
        },
        {
          cat: "Translation",
          q: "Will I have language and medical translation support during treatment?",
          a: "Absolutely. Our multilingual team provides full support and certified medical document translation in English, Azerbaijani, Russian, Arabic, and Turkish throughout consultations, procedures, and discharge.",
        },
        {
          cat: "Partnerships",
          q: "How can clinics, doctors, or equipment suppliers partner with ArkMED?",
          a: "Clinics, hospitals, and individual physicians can apply directly via our dedicated ArkMED Network portal (/network) or contact our partnerships team. Medical equipment manufacturers and B2B partners can reach us through the Procurement or Contact section.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact Us",
      title: "Start Your Medical Journey",
      titleHighlight: "or Partnership Today.",
      subtitle:
        "Reach our headquarters in Baku directly or submit your inquiry with medical records for a confidential specialist review.",
      phoneLabel: "Official Phone",
      emailLabel: "Company Email",
      whatsappLabel: "WhatsApp Direct",
      whatsappAction: "Chat on WhatsApp",
      addressLabel: "Office Address",
      socialLabel: "Follow ArkMED",
      formTitle: "Patient Inquiry Form",
      formSub:
        "For patients seeking medical care. Select your medical service and optionally upload scans, lab reports, or prescriptions securely — all submissions go directly to the ArkMED Super Admin medical board.",
      networkLoginTitle: "ArkMed Network Patient Account",
      networkLoginSub: "Follow doctors, track consultations & earn rewards.",
      networkLoginBtn: "User Login / Sign Up",
      nameLabel: "Full Name *",
      emailField: "Email Address *",
      phoneField: "Phone / WhatsApp *",
      serviceLabel: "Select Medical Service *",
      servicePlaceholder: "Choose a medical service...",
      messageLabel: "Your Message / Clinical Details *",
      messagePh: "Tell us about your symptoms, treatment goals, or preferred travel dates...",
      uploadTitle: "Secure Medical Document Upload (Optional)",
      uploadSub: "Encrypted transfer · PDF, JPG, PNG, DOC (up to 4 files, 10 MB max each)",
      uploadBtn: "Choose Medical Files",
      privacyNote: "All uploaded medical records are strictly confidential and reviewed only by the ArkMED Super Admin medical board.",
      submitBtn: "Send Patient Inquiry",
      submittingBtn: "Sending to ArkMED...",
      sentTitle: "Thank You — Sent to ArkMED Super Admin!",
      sentSub: "has been securely delivered to the ArkMED Super Admin medical board. Our coordinator will respond within 24 hours.",
      sendAnother: "Send Another Inquiry",
    },
  },

  /* ====================================================================== */
  /*  AZERBAIJANI (AZ)                                                      */
  /* ====================================================================== */
  az: {
    hero: {
      badge: "Beynəlxalq Tibbi Turizm və Səhiyyə Koordinasiyası",
      titleTop: ["Dünya Səviyyəli", "Tibbi", "Turizm"],
      titlePrefix: "Mərkəzi",
      rotatingWords: ["Azərbaycan", "Keyfiyyət", "Güvən", "Qayğı"],
      subtitle:
        "ArkMED beynəlxalq pasiyentləri Azərbaycanın və dünyanın akkreditasiyalı klinika və xəstəxanaları ilə birləşdirir — tibbi turizm, tibbi konsaltinq, səhiyyə marketinqi və tibbi təchizatı vahid platformada təqdim edir.",
      btnExplore: "Tibbi Xidmətlərə Bax",
      btnConsult: "Pulsuz Konsultasiya Al",
      btnPartner: "Tərəfdaşımız Olun",
    },
    medicalTourism: {
      eyebrow: "Tibbi Turizm",
      title: "İxtisaslaşmış Müalicə.",
      titleHighlight: "Başdan-Sona Koordinasiya.",
      subtitle:
        "Prosedurlar, müalicə mərhələləri, tərəfdaş klinikalar və müraciət imkanları ilə tanış olmaq üçün istənilən tibbi xidmətə klikləyin.",
      viewDetails: "Ətraflı Bax",
      proceduresWord: "prosedur",
    },
    whyChoose: {
      eyebrow: "Niyə ArkMED?",
      title: "Pasiyent Güvəni və",
      titleHighlight: "Dəqiqlik Üzərində Qurulub.",
      subtitle:
        "Hər bir tibbi səfər peşəkar koordinatorlarımız tərəfindən şəffaf və təhlükəsiz şəkildə idarə olunur.",
      items: [
        {
          title: "Fərdi Tibbi Koordinasiya",
          desc: "İlk müraciətdən bərpaya qədər bütün tibbi sənədlərinizi və klinika qrafikinizi bir şəxsi koordinator idarə edir.",
        },
        {
          title: "Etibarlı Klinika və Xəstəxanalar",
          desc: "Yalnız yoxlanılmış, lisenziyalı xəstəxanalar, klinikalar, laboratoriyalar və aparıcı həkimlərlə əməkdaşlıq edirik.",
        },
        {
          title: "Çoxdilli Pasiyent Dəstəyi",
          desc: "Azərbaycan, İngilis, Rus, Ərəb və Türk dillərində peşəkar ünsiyyət və tibbi tərcümə dəstəyi.",
        },
        {
          title: "Transfer və Yerləşdirmə",
          desc: "Hava limanı qarşılanması, klinika transferləri və bərpa üçün rahat tərəfdaş otellərin təşkili.",
        },
        {
          title: "Şəffaf Qiymətləndirmə",
          desc: "Gizli ödəniş olmadan əvvəlcədən dəqiq və detallı müalicə smetası.",
        },
        {
          title: "Müalicədən Sonrakı Koordinasiya",
          desc: "Tərcümə olunmuş tibbi çıxarışlar və vətənə qayıtdıqdan sonra davamlı onlayn həkim nəzarəti.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Necə İşləyir",
      title: "Müalicə Səyahətiniz,",
      titleHighlight: "Mərhələ-Mərhələ.",
      subtitle:
        "Hər klinik və səyahət addımında özünüzü güvəndə hiss etməyiniz üçün qurulmuş şəffaf proses.",
      stageLabel: "Mərhələ",
      cta: "Pulsuz Müraciətə Başla",
      stages: [
        {
          num: "01",
          title: "İlkin Müraciət",
          desc: "Müalicə məqsədinizi, tarixləri və suallarınızı təhlükəsiz forma və ya WhatsApp vasitəsilə göndərin.",
        },
        {
          num: "02",
          title: "Tibbi Qiymətləndirmə",
          desc: "Tibbi sənədləriniz, analizlər və görüntülər tərəfdaş klinikaların mütəxəssisləri tərəfindən dəyərləndirilir.",
        },
        {
          num: "03",
          title: "Telemedisina",
          desc: "Müalicə edəcək həkimlə birbaşa onlayn video konsultasiya.",
        },
        {
          num: "04",
          title: "Müalicə Təklifi",
          desc: "Yazılı müalicə planı, müddət və şəffaf qiymət smetası təqdim olunur.",
        },
        {
          num: "05",
          title: "Səyahət Koordinasiyası",
          desc: "Uçuş, transfer, otel yerləşdirməsi və tərcüməçi xidmətinin tam təşkili.",
        },
        {
          num: "06",
          title: "Tibbi Müalicə",
          desc: "Növbə gözləmədən seçilmiş xəstəxanada müalicə prosedurlarının icrası.",
        },
        {
          num: "07",
          title: "Müalicə Sonrası Dəstək",
          desc: "Bərpa dövründə həkim nəzarəti və uzaqdan davamlı tibbi təqib.",
        },
      ],
    },
    partners: {
      eyebrow: "Tərəfdaşlarımız və Qlobal Şəbəkə",
      title: "ArkMED Tərəfdaşlar və",
      titleHighlight: "ArkMED Network.",
      subtitle:
        "Sərhədsiz səhiyyəni gücləndirən iki ayrı istiqamət: birbaşa institusional tərəfdaşlıqlar və beynəlxalq tibbi şəbəkə bazamız.",
      partnersBoxTitle: "ArkMED Partners",
      partnersBoxSub:
        "Klinikalar, xəstəxanalar, laboratoriyalar, həkimlər və digər biznes tərəfdaşları ilə strateji əməkdaşlıq.",
      visitWebsite: "Rəsmi Vebsayt",
      becomePartnerBtn: "Tərəfdaşımız Olun",
      networkBoxTitle: "ArkMED Network",
      networkBoxSub:
        "Ölkələr, klinikalar, həkimlər və tibb müəssisələrinin vahid bazasını təqdim edən beynəlxalq tibbi tərəfdaşlıq şəbəkəsi.",
      networkHighlightLabel: "ArkMED Network-dən Seçilmişlər",
      networkCta: "ArkMED Network Səhifəsinə Keç",
      networkStats: [
        { value: "14+", label: "Ölkə" },
        { value: "265+", label: "Klinika və Xəstəxana" },
        { value: "100%", label: "Təsdiqlənmiş Profil" },
      ],
    },
    destinations: {
      eyebrow: "İstiqamətlər",
      title: "Azərbaycan — Aparıcı",
      titleHighlight: "Tibbi Turizm Mərkəzi.",
      subtitle:
        "Müasir xəstəxanalar, dünyada unikal Naftalan müalicəvi kurortları, əlverişli uçuşlar və yüksək qonaqpərvərlik bir arada.",
      badge: "Əsas İstiqamət · Azərbaycan",
      exploreCta: "Azərbaycanda Müalicə Planla",
      places: [
        {
          id: "baku",
          name: "Bakı",
          tagline: "Tibbi Turizm və Müasir Səhiyyə",
          desc: "Azərbaycanın paytaxtı və əsas klinik mərkəzi — çoxprofilli xəstəxanalar, IVF, stomatologiya, estetik cərrahiyyə, oftalmologiya və 1 günlük VIP check-up.",
          highlights: ["Çoxprofilli Xəstəxanalar", "IVF və Stomatologiya", "Birbaşa Uçuşlar"],
          gradient: "from-ark-950 via-ark-800 to-sea-700",
        },
        {
          id: "ganja",
          name: "Gəncə",
          tagline: "Səhiyyə, Reabilitasiya və Wellness",
          desc: "Qərbi Azərbaycanın müasir klinika, əməliyyat sonrası reabilitasiya və sağlamlıq istirahəti mərkəzi.",
          highlights: ["Regional Klinikalar", "Reabilitasiya", "Wellness İstirahət"],
          gradient: "from-sea-900 via-ark-900 to-sea-600",
        },
        {
          id: "naftalan",
          name: "Naftalan",
          tagline: "Tibbi Wellness və Neft Müalicəsi",
          desc: "Yalnız Azərbaycana məxsus dünyaca məşhur Naftalan neft vannaları ilə oynaq, onurğa və dəri xəstəliklərinin müalicəsi.",
          highlights: ["Naftalan Vannaları", "5★ Tibbi Kurortlar", "Oynaq və Dəri Müalicəsi"],
          gradient: "from-amber-950 via-ark-900 to-sea-800",
        },
        {
          id: "goygol",
          name: "Göygöl",
          tagline: "Təbiət, İstirahət və Wellness Turizmi",
          desc: "Saf dağ havası, göl mənzərəsi və müalicə sonrası rahat bərpa üçün ideal ekoturizm və wellness mühiti.",
          highlights: ["Dağ Havası", "Wellness İstirahət", "Təbiət Terapiyası"],
          gradient: "from-emerald-950 via-ark-900 to-sea-700",
        },
      ],
    },
    concierge: {
      eyebrow: "ArkMED Concierge",
      comingSoonBadge: "Tezliklə",
      title: "Fərdi Pasiyent Dəstəyi —",
      titleHighlight: "Tezliklə İstifadəyə Verilir.",
      subtitle:
        "Tibbi səfərinizin hər detalını rahatlaşdıracaq xüsusi ArkMED Concierge və gələcək süni intellekt əsaslı Smart Medical Concierge sistemini hazırlayırıq.",
      notActiveNote:
        "Bu bölmə hələ aktiv deyil və yaxın zamanda istifadəyə veriləcək. Hazırda komandamızla aşağıdakı Əlaqə forması vasitəsilə əlaqə saxlaya bilərsiniz.",
      whatsappRoadTitle: "WhatsApp İnteqrasiyası",
      whatsappRoadDesc: "Real vaxt qrafik yeniləmələri, klinika xatırlatmaları və birbaşa koordinator çat dəstəyi.",
      aiRoadTitle: "Smart Medical Concierge (AI)",
      aiRoadDesc: "Gələcək süni intellekt əsaslı tibbi yönləndirmə və çoxdilli pasiyent köməkçisi.",
      features: [
        "Konsultasiyaların koordinasiyası",
        "Həkim və klinikalarla əlaqə",
        "Görüşlərin planlaşdırılması",
        "Transfer və otel təşkili",
        "Peşəkar tərcümə xidmətləri",
        "Müalicədən sonrakı dəstək",
      ],
      disabledBtn: "ArkMED Concierge · Tezliklə",
    },
    consultingMarketing: {
      eyebrow: "B2B Səhiyyə İnkişafı",
      title: "Tibbi Konsaltinq və",
      titleHighlight: "Səhiyyə Marketinqi.",
      subtitle:
        "Klinika, xəstəxana və tibbi brendlərin beynəlxalq böyüməsi üçün iki ixtisaslaşmış xidmət sahəsi.",
      consulting: {
        badge: "01 · İdarəetmə və Əməliyyatlar",
        title: "Tibbi Konsaltinq",
        desc: "Tibb müəssisələri üçün idarəetmə, beynəlxalq əlaqələr və əməliyyat konsaltinqi.",
        points: [
          "Klinika və xəstəxana idarəetmə konsaltinqi",
          "Beynəlxalq əlaqələr və klinik tərəfdaşlıqların qurulması",
          "Beynəlxalq pasiyent şöbəsinin (IPD) yaradılması",
          "JCI / ISO akkreditasiyasına hazırlıq və keyfiyyət sistemləri",
        ],
        cta: "Konsaltinq Təklifi Al",
      },
      marketing: {
        badge: "02 · Brend və Pasiyent Cəlbi",
        title: "Səhiyyə Marketinqi",
        desc: "Səhiyyə marketinqi, SMM, brend strategiyası və beynəlxalq pasiyentlərin cəlb olunması.",
        points: [
          "Hədəf ölkələr üzrə tibbi brend strategiyası",
          "Səhiyyə SMM (Sosial Media Marketinqi) və kontent istehsalı",
          "Çoxdilli rəqəmsal reklam və beynəlxalq pasiyent cəlbi",
          "Həkim şəxsi brendinqi və onlayn reputasiya idarəçiliyi",
        ],
        cta: "Klinikanızı Qlobal Böyüdün",
      },
    },
    procurement: {
      eyebrow: "İkinci Əsas Fəaliyyət Sahəsi",
      title: "Tibbi",
      titleHighlight: "Təchizat.",
      subtitle:
        "Sertifikatlı tibbi avadanlıq, cihazlar, sərf materialları və xəstəxana təchizatının birbaşa istehsalçılardan təmini.",
      catalogTitle: "Məhsul Kataloqu (9 Əsas Kateqoriya)",
      catalogHint: "Məhsullara baxmaq və qiymət sorğusunu (RFQ) avtomatik seçmək üçün kateqoriyaya klikləyin.",
      tabRfq: "Qiymət Sorğusu (RFQ)",
      tabSupplier: "Təchizatçılarla Əlaqə",
      categories: {
        equipment: {
          title: "Tibbi Avadanlıqlar",
          desc: "Reanimasiya monitorları, anesteziya sistemləri, cərrahi işıqlar və klinik avadanlıqlar.",
        },
        devices: {
          title: "Tibbi Cihazlar",
          desc: "İnfuziya nasosları, EKQ, defibrilyatorlar və endoskopiya cihazları.",
        },
        consumables: {
          title: "Tibbi Sərf Materialları",
          desc: "Steril cərrahi tikişlər, kateterlər, sarğı dəstləri və qoruyucu vasitələr.",
        },
        laboratory: {
          title: "Laboratoriya Avadanlıqları və Ləvazimatları",
          desc: "Biokimyəvi analizatorlar, PZR cihazları, sentrifuqalar və reagentlər.",
        },
        "hospital-supplies": {
          title: "Xəstəxana Təchizatı",
          desc: "Sterilizasiya, əməliyyatxana və şöbə üzrə tam xəstəxana təminatı.",
        },
        diagnostics: {
          title: "Diaqnostik Texnologiyalar",
          desc: "3T MRT, KT, rəqəmsal rentgen, CBCT və 4D USM görüntüləmə sistemləri.",
        },
        rehabilitation: {
          title: "Reabilitasiya Avadanlıqları",
          desc: "Fizioterapiya, robotlaşdırılmış reabilitasiya və hidroterapiya sistemləri.",
        },
        furniture: {
          title: "Tibbi Mebel",
          desc: "Elektrikli reanimasiya çarpayıları, əməliyyat masaları və tibbi dolablar.",
        },
        pharma: {
          title: "Əczaçılıq və Sağlamlıq Məhsulları",
          desc: "GMP sertifikatlı preparatlar, soyuq zəncir və klinik səhiyyə məhsulları.",
        },
      },
      rfq: {
        title: "Qiymət Sorğusu (RFQ)",
        sub: "Klinikanızın ehtiyaclarını qeyd edin. Təchizat mütəxəssislərimiz 24 saat ərzində texniki göstəricilər və qiymət təklifi göndərəcək.",
        orgLabel: "Xəstəxana / Klinika / Şirkət Adı *",
        contactLabel: "Əlaqəli Şəxs *",
        emailLabel: "İş E-poçtu *",
        phoneLabel: "Telefon / WhatsApp *",
        catLabel: "Məhsul Kateqoriyası *",
        qtyLabel: "Say / Texniki Tələblər *",
        qtyPh: "Model, miqdar, çatdırılma ölkəsi və müddəti qeyd edin...",
        submit: "Qiymət Sorğusu Göndər",
        sentTitle: "RFQ Sorğunuz Qeydə Alındı!",
        sentDesc: "nömrəli sorğunuz ArkMED Təchizat şöbəsinə ötürüldü.",
      },
      supplier: {
        title: "Təchizatçı və İstehsalçılarla Əlaqə",
        sub: "Birbaşa OEM təchizatçısı axtaran klinika və ya ArkMED vasitəsilə məhsul təqdim etmək istəyən istehsalçısınız?",
        roleClinic: "Təchizatçı Axtaran Klinika / Alıcı",
        roleManufacturer: "İstehsalçı / OEM Təchizatçı",
        msgPh: "Məhsul xətləri, sertifikatlar (CE/FDA/ISO) və ya hədəf bazarları qeyd edin...",
        submit: "Təchizat Şöbəsi ilə Əlaqə",
        sentTitle: "Təchizatçı Sorğusu Qəbul Edildi!",
        sentDesc: "B2B təchizat komandamız 1 iş günü ərzində sizinlə əlaqə saxlayacaq.",
        directEmailLabel: "Birbaşa Təchizat E-poçtu:",
      },
    },
    faq: {
      eyebrow: "Tez-tez Verilən Suallar",
      title: "Pasiyent və Tərəfdaşlar Üçün",
      titleHighlight: "Aydın Cavablar.",
      categories: [
        "Hamısı",
        "Tibbi Xidmətlər",
        "Qiymətlər",
        "Müalicə Prosesi",
        "Otel və Transfer",
        "Tərcümə",
        "Tərəfdaşlıq",
      ],
      items: [
        {
          cat: "Tibbi Xidmətlər",
          q: "ArkMED hansı tibbi xidmətləri koordinasiya edir?",
          a: "ArkMED IVF, Stomatologiya, Saç Əkimi, Estetik Cərrahiyyə, Endokrinologiya, Ginekologiya, Naftalan Neft Müalicəsi, Oftalmologiya, Fizioterapiya, VIP Check-up və digər ixtisaslaşmış müalicələri koordinasiya edir.",
        },
        {
          cat: "Qiymətlər",
          q: "Qiymətləndirmə necə aparılır və gizli ödəniş varmı?",
          a: "İlkin tibbi sənəd təhlili və yazılı müalicə planı tamamilə pulsuzdur. Səfərdən əvvəl klinikadan birbaşa şəffaf və detallı qiymət smetası təqdim olunur.",
        },
        {
          cat: "Müalicə Prosesi",
          q: "Tibbi qiymətləndirmə və onlayn konsultasiya nə qədər vaxt aparır?",
          a: "Sənədləriniz göndərildikdən sonra 24–48 saat ərzində mütəxəssislər rəy verir və uçuşdan əvvəl həkimlə onlayn video görüş təşkil olunur.",
        },
        {
          cat: "Otel və Transfer",
          q: "Hava limanı transferi və otel yerləşdirməsi təşkil olunurmu?",
          a: "Bəli. Bakı, Gəncə, Naftalan, Göygöl və beynəlxalq mərkəzlərdə hava limanı qarşılanması, klinika transferləri və tərəfdaş otel/sanatoriya rezervasiyaları tam koordinasiya edilir.",
        },
        {
          cat: "Tərcümə",
          q: "Müalicə zamanı tərcümə dəstəyi təqdim olunurmu?",
          a: "Bəli, Azərbaycan, İngilis, Rus, Ərəb və Türk dillərində konsultasiya müşayiəti və tibbi sənədlərin tərcüməsi təmin edilir.",
        },
        {
          cat: "Tərəfdaşlıq",
          q: "Klinikalar, həkimlər və ya təchizatçılar ArkMED ilə necə tərəfdaş ola bilər?",
          a: "Həkimlər və klinikalar birbaşa ArkMED Network (/network) bölməsindən müraciət edə, təchizatçı və biznes tərəfdaşları isə Tibbi Təchizat və ya Əlaqə bölməsindən yazaraq qoşula bilərlər.",
        },
      ],
    },
    contact: {
      eyebrow: "Bizimlə Əlaqə",
      title: "Tibbi Səyahətinizə və ya",
      titleHighlight: "Tərəfdaşlığa Bu Gün Başlayın.",
      subtitle:
        "Bakıdakı baş ofisimizlə birbaşa əlaqə saxlayın və ya tibbi sənədlərinizi yükləyərək məxfi mütəxəssis rəyi alın.",
      phoneLabel: "Rəsmi Telefon",
      emailLabel: "Şirkət E-poçtu",
      whatsappLabel: "Birbaşa WhatsApp",
      whatsappAction: "WhatsApp-da Yaz",
      addressLabel: "Ofis Ünvanı",
      socialLabel: "Sosial Media",
      formTitle: "Pasiyent Müraciət Forması",
      formSub:
        "Yalnız pasiyentlər üçün. Tibbi xidməti seçin və analiz və ya çıxarışları təhlükəsiz yükləyin — bütün müraciətlər birbaşa ArkMED Super Admin tibbi şurasına göndərilir.",
      networkLoginTitle: "ArkMed Network Pasiyent Hesabı",
      networkLoginSub: "Həkimləri izləyin, konsultasiyaları təqib edin və xal qazanın.",
      networkLoginBtn: "İstifadəçi Girişi / Qeydiyyat",
      nameLabel: "Ad və Soyad *",
      emailField: "E-poçt Ünvanı *",
      phoneField: "Telefon / WhatsApp *",
      serviceLabel: "Tibbi Xidməti Seçin *",
      servicePlaceholder: "Tibbi xidmət seçin...",
      messageLabel: "Mesajınız / Tibbi Məlumatlar *",
      messagePh: "Şikayətləriniz, müalicə məqsədiniz və ya uyğun səyahət tarixlərinizi qeyd edin...",
      uploadTitle: "Tibbi Sənədlərin Təhlükəsiz Yüklənməsi (İstəyə bağlı)",
      uploadSub: "Şifrəli ötürmə · PDF, JPG, PNG, DOC (maks. 4 fayl, hər biri 10 MB)",
      uploadBtn: "Tibbi Faylları Seç",
      privacyNote: "Yüklənən bütün tibbi sənədlər tam məxfidir və yalnız ArkMED Super Admin tibbi şurası tərəfindən baxılır.",
      submitBtn: "Pasiyent Sorğusu Göndər",
      submittingBtn: "ArkMED-ə göndərilir...",
      sentTitle: "Təşəkkür Edirik — Super Admin-ə Göndərildi!",
      sentSub: "nömrəli sorğunuz birbaşa ArkMED Super Admin tibbi şurasına çatdırıldı. Koordinatorumuz 24 saat ərzində cavab verəcək.",
      sendAnother: "Yeni Sorğu Göndər",
    },
  },

  /* ====================================================================== */
  /*  RUSSIAN (RU)                                                          */
  /* ====================================================================== */
  ru: {
    hero: {
      badge: "Международный медицинский туризм и координация лечения",
      titleTop: ["Медицинский", "туризм", "мирового"],
      titlePrefix: "уровня в",
      rotatingWords: ["Азербайджане", "клиниках", "доверии", "заботе"],
      subtitle:
        "ArkMED соединяет иностранных пациентов с проверенными клиниками и госпиталями Азербайджана и мира — объединяя медицинский туризм, консалтинг, маркетинг клиник и медицинские закупки.",
      btnExplore: "Медицинские услуги",
      btnConsult: "Бесплатная консультация",
      btnPartner: "Стать партнёром",
    },
    medicalTourism: {
      eyebrow: "Медицинский туризм",
      title: "Профильное лечение.",
      titleHighlight: "Координация под ключ.",
      subtitle:
        "Выберите медицинское направление, чтобы узнать о процедурах, этапах лечения, клиниках-партнёрах и записаться на консультацию.",
      viewDetails: "Подробнее",
      proceduresWord: "процедур",
    },
    whyChoose: {
      eyebrow: "Почему ArkMED?",
      title: "Доверие, прозрачность",
      titleHighlight: "и точная координация.",
      subtitle:
        "Каждый этап лечения за рубежом сопровождают персональные медицинские координаторы.",
      items: [
        {
          title: "Персональная координация",
          desc: "Личный координатор ведёт документы, записи и график лечения от первого запроса до восстановления.",
        },
        {
          title: "Проверенные клиники и госпитали",
          desc: "Сотрудничаем только с лицензированными медицинскими центрами, лабораториями и ведущими врачами.",
        },
        {
          title: "Многоязычная поддержка",
          desc: "Общение и медицинский перевод на русском, английском, азербайджанском, арабском и турецком языках.",
        },
        {
          title: "Трансферы и проживание",
          desc: "Организация встречи в аэропорту, трансферов в клинику и комфортного размещения в отелях.",
        },
        {
          title: "Прозрачное ценообразование",
          desc: "Понятная смета лечения заранее без скрытых комиссий и доплат.",
        },
        {
          title: "Поддержка после лечения",
          desc: "Переведённые выписки и дистанционное наблюдение врача после возвращения домой.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Как это работает",
      title: "Путь пациента,",
      titleHighlight: "шаг за шагом.",
      subtitle:
        "Понятный и прозрачный процесс сопровождения на каждом клиническом и организационном этапе.",
      stageLabel: "Этап",
      cta: "Оставить бесплатную заявку",
      stages: [
        {
          num: "01",
          title: "Первичный запрос",
          desc: "Отправьте цель лечения, желаемые даты и вопросы через защищённую форму или WhatsApp.",
        },
        {
          num: "02",
          title: "Медицинская оценка",
          desc: "Изучение медицинских документов, анализов и снимков профильными врачами.",
        },
        {
          num: "03",
          title: "Телемедицина",
          desc: "Онлайн-консультация напрямую с лечащим врачом до поездки.",
        },
        {
          num: "04",
          title: "План и смета лечения",
          desc: "Персональная программа лечения, сроки и прозрачная стоимость.",
        },
        {
          num: "05",
          title: "Организация поездки",
          desc: "Трансферы, подбор отеля, визовая поддержка и переводчик.",
        },
        {
          num: "06",
          title: "Проведение лечения",
          desc: "Выполнение процедур в проверенной клинике без очередей.",
        },
        {
          num: "07",
          title: "Постлечебная поддержка",
          desc: "Контроль восстановления и дистанционное сопровождение врача.",
        },
      ],
    },
    partners: {
      eyebrow: "Партнёры и глобальная сеть",
      title: "ArkMED Partners и",
      titleHighlight: "ArkMED Network.",
      subtitle:
        "Два самостоятельных направления: прямые партнёрства с клиниками и международная база врачей и учреждений.",
      partnersBoxTitle: "ArkMED Partners",
      partnersBoxSub:
        "Сотрудничество с клиниками, госпиталями, лабораториями, врачами и бизнес-партнёрами.",
      visitWebsite: "Официальный сайт",
      becomePartnerBtn: "Стать партнёром",
      networkBoxTitle: "ArkMED Network",
      networkBoxSub:
        "Международная сеть медицинского партнёрства — интерактивная база стран, врачей, клиник и госпиталей с профилями и отзывами.",
      networkHighlightLabel: "Избранные партнёры ArkMED Network",
      networkCta: "Перейти в ArkMED Network",
      networkStats: [
        { value: "14+", label: "Стран" },
        { value: "265+", label: "Клиник и госпиталей" },
        { value: "100%", label: "Проверенные профили" },
      ],
    },
    destinations: {
      eyebrow: "Направления",
      title: "Азербайджан — центр",
      titleHighlight: "медицинского туризма.",
      subtitle:
        "Современные клиники, уникальные курорты Нафталана, удобные прямые перелёты и гостеприимство.",
      badge: "Основное направление · Азербайджан",
      exploreCta: "Спланировать лечение в Азербайджане",
      places: [
        {
          id: "baku",
          name: "Баку",
          tagline: "Медицинский туризм и передовая медицина",
          desc: "Столица и главный клинический центр — многопрофильные госпитали, ЭКО, стоматология, эстетическая хирургия, офтальмология и чекапы.",
          highlights: ["Передовые госпитали", "ЭКО и стоматология", "Прямые рейсы"],
          gradient: "from-ark-950 via-ark-800 to-sea-700",
        },
        {
          id: "ganja",
          name: "Гянджа",
          tagline: "Здравоохранение, реабилитация и велнес",
          desc: "Региональный медицинский центр западного Азербайджана для восстановительной терапии, реабилитации и спокойного оздоровления.",
          highlights: ["Клиники", "Реабилитация", "Велнес"],
          gradient: "from-sea-900 via-ark-900 to-sea-600",
        },
        {
          id: "naftalan",
          name: "Нафталан",
          tagline: "Лечебный велнес и нафталанотерапия",
          desc: "Уникальный мировой курорт целебной нафталановой нефти для лечения суставов, позвоночника, псориаза и кожных заболеваний.",
          highlights: ["Нафталановые ванны", "5★ санатории", "Суставы и кожа"],
          gradient: "from-amber-950 via-ark-900 to-sea-800",
        },
        {
          id: "goygol",
          name: "Гёйгёль",
          tagline: "Природа, релакс и оздоровительный туризм",
          desc: "Чистый горный воздух, озёра и уединённые эко-курорты для восстановления сил после лечения.",
          highlights: ["Горный климат", "Релакс-ретриты", "Эко-восстановление"],
          gradient: "from-emerald-950 via-ark-900 to-sea-700",
        },
      ],
    },
    concierge: {
      eyebrow: "ArkMED Concierge",
      comingSoonBadge: "Скоро",
      title: "Персональный консьерж-сервис —",
      titleHighlight: "скоро запуск.",
      subtitle:
        "Мы создаём выделенный сервис ArkMED Concierge с поддержкой WhatsApp и будущим ИИ-ассистентом «Smart Medical Concierge».",
      notActiveNote:
        "Модуль консьержа находится в разработке и пока не активен. Сейчас вы можете связаться с координаторами через форму контактов ниже.",
      whatsappRoadTitle: "Интеграция с WhatsApp",
      whatsappRoadDesc: "Мгновенные уведомления о приёмах, трансферах и прямой чат с координатором.",
      aiRoadTitle: "Smart Medical Concierge (ИИ)",
      aiRoadDesc: "Будущий интеллектуальный медицинский помощник и многоязычная навигация.",
      features: [
        "Координация консультаций",
        "Взаимодействие с врачами и клиниками",
        "Запись на приёмы",
        "Организация трансферов и отелей",
        "Услуги медицинского перевода",
        "Постлечебное сопровождение",
      ],
      disabledBtn: "ArkMED Concierge · Скоро",
    },
    consultingMarketing: {
      eyebrow: "B2B-решения для клиник",
      title: "Медицинский консалтинг и",
      titleHighlight: "маркетинг здравоохранения.",
      subtitle:
        "Два профильных направления для развития клиник, госпиталей и привлечения иностранных пациентов.",
      consulting: {
        badge: "01 · Управление и операции",
        title: "Медицинский консалтинг",
        desc: "Управление, международные связи и операционный консалтинг для медицинских учреждений.",
        points: [
          "Операционный и управленческий консалтинг клиник",
          "Развитие международных отношений и партнёрств",
          "Построение отделов по работе с иностранными пациентами",
          "Подготовка к международной аккредитации (JCI / ISO)",
        ],
        cta: "Запросить предложение",
      },
      marketing: {
        badge: "02 · Бренд и пациенты",
        title: "Маркетинг здравоохранения",
        desc: "Медицинский маркетинг, SMM, бренд-стратегия и привлечение международных пациентов.",
        points: [
          "Бренд-стратегия и позиционирование клиники",
          "SMM для медицины и экспертный контент",
          "Мультиязычное привлечение иностранных пациентов",
          "Личный бренд врачей и управление репутацией",
        ],
        cta: "Привлечь пациентов",
      },
    },
    procurement: {
      eyebrow: "Второе ключевое направление",
      title: "Медицинские",
      titleHighlight: "закупки.",
      subtitle:
        "Прямые поставки сертифицированного оборудования, приборов, расходных материалов и оснащения клиник.",
      catalogTitle: "Каталог продукции (9 категорий)",
      catalogHint: "Нажмите на категорию, чтобы увидеть позиции и подставить её в форму запроса цены (RFQ).",
      tabRfq: "Запросить цену (RFQ)",
      tabSupplier: "Связь с поставщиками",
      categories: {
        equipment: {
          title: "Медицинское оборудование",
          desc: "Мониторы пациента, наркозные аппараты, операционные лампы и ИВЛ.",
        },
        devices: {
          title: "Медицинские приборы",
          desc: "Инфузоматы, ЭКГ, дефибрилляторы и эндоскопические стойки.",
        },
        consumables: {
          title: "Медицинские расходные материалы",
          desc: "Стерильные шовные материалы, катетеры, перевязочные наборы и СИЗ.",
        },
        laboratory: {
          title: "Лабораторное оборудование и расходники",
          desc: "Анализаторы, ПЦР-системы, центрифуги и реагенты.",
        },
        "hospital-supplies": {
          title: "Больничное снабжение",
          desc: "Комплексное оснащение отделений, ЦСО и операционных блоков.",
        },
        diagnostics: {
          title: "Диагностические технологии",
          desc: "МРТ, КТ, цифровой рентген, КЛКТ и УЗИ-сканеры экспертного класса.",
        },
        rehabilitation: {
          title: "Оборудование для реабилитации",
          desc: "Физиотерапия, роботизированная нейрореабилитация и гидротерапия.",
        },
        furniture: {
          title: "Медицинская мебель",
          desc: "Функциональные кровати, операционные столы и медицинские шкафы.",
        },
        pharma: {
          title: "Фармацевтическая и медицинская продукция",
          desc: "Сертифицированные GMP-препараты и продукция с соблюдением холодовой цепи.",
        },
      },
      rfq: {
        title: "Запрос коммерческого предложения (RFQ)",
        sub: "Опишите потребности клиники — инженеры по закупкам подготовят спецификации и цены в течение 24 часов.",
        orgLabel: "Клиника / Госпиталь / Компания *",
        contactLabel: "Контактное лицо *",
        emailLabel: "Рабочий Email *",
        phoneLabel: "Телефон / WhatsApp *",
        catLabel: "Категория продукции *",
        qtyLabel: "Количество и спецификация *",
        qtyPh: "Укажите модели, объём, страну доставки и сроки...",
        submit: "Отправить RFQ",
        sentTitle: "Запрос RFQ зарегистрирован!",
        sentDesc: "передан в отдел медицинских закупок ArkMED.",
      },
      supplier: {
        title: "Связь с поставщиками и производителями",
        sub: "Ищете прямого OEM-поставщика или хотите поставлять продукцию через ArkMED?",
        roleClinic: "Клиника / Покупатель",
        roleManufacturer: "Производитель / Поставщик",
        msgPh: "Опишите линейку продукции, сертификаты (CE/FDA/ISO) или регион...",
        submit: "Связаться с отделом закупок",
        sentTitle: "Обращение принято!",
        sentDesc: "Команда по работе с поставщиками ответит в течение 1 рабочего дня.",
        directEmailLabel: "Почта отдела закупок:",
      },
    },
    faq: {
      eyebrow: "Частые вопросы",
      title: "Ответы для",
      titleHighlight: "пациентов и партнёров.",
      categories: [
        "Все",
        "Услуги",
        "Цены",
        "Процесс лечения",
        "Проживание и трансфер",
        "Перевод",
        "Партнёрство",
      ],
      items: [
        {
          cat: "Услуги",
          q: "Какие медицинские услуги организует ArkMED?",
          a: "Мы координируем ЭКО, стоматологию, пересадку волос, эстетическую хирургию, эндокринологию, гинекологию, нафталанотерапию, офтальмологию, реабилитацию, чекапы и узкопрофильное лечение.",
        },
        {
          cat: "Цены",
          q: "Сколько стоит оценка и есть ли скрытые комиссии?",
          a: "Первичная оценка документов и смета бесплатны. Вы получаете прозрачное предложение клиники заранее без скрытых платежей.",
        },
        {
          cat: "Процесс лечения",
          q: "Как быстро проходит медицинская оценка и онлайн-консультация?",
          a: "В течение 24–48 часов специалисты изучают документы и организуют видеоконсультацию с врачом до покупки билетов.",
        },
        {
          cat: "Проживание и трансфер",
          q: "Организует ли ArkMED трансферы и отель?",
          a: "Да, мы полностью координируем встречу в аэропорту, трансферы в клинику и размещение в Баку, Гяндже, Нафталане, Гёйгёле и зарубежных центрах.",
        },
        {
          cat: "Перевод",
          q: "Предоставляется ли медицинский переводчик?",
          a: "Да, доступна поддержка и перевод документов на русском, английском, азербайджанском, арабском и турецком языках.",
        },
        {
          cat: "Партнёрство",
          q: "Как клинике или поставщику стать партнёром ArkMED?",
          a: "Врачи и клиники могут подать заявку в ArkMED Network (/network), а производители и B2B-партнёры — через раздел закупок или контакты.",
        },
      ],
    },
    contact: {
      eyebrow: "Связаться с нами",
      title: "Начните лечение или",
      titleHighlight: "партнёрство сегодня.",
      subtitle:
        "Свяжитесь с головным офисом ArkMED в Баку или отправьте медицинские документы на конфиденциальную оценку.",
      phoneLabel: "Официальный телефон",
      emailLabel: "Email компании",
      whatsappLabel: "WhatsApp",
      whatsappAction: "Написать в WhatsApp",
      addressLabel: "Адрес офиса",
      socialLabel: "Социальные сети",
      formTitle: "Форма обращения пациента",
      formSub:
        "Только для пациентов. Выберите медицинскую услугу и при желании прикрепите снимки или анализы — все заявки поступают напрямую Суперадмину ArkMED.",
      networkLoginTitle: "Личный кабинет пациента ArkMed Network",
      networkLoginSub: "Подписывайтесь на врачей, отслеживайте консультации и получайте бонусы.",
      networkLoginBtn: "Вход / Регистрация",
      nameLabel: "Имя и фамилия *",
      emailField: "Email *",
      phoneField: "Телефон / WhatsApp *",
      serviceLabel: "Выберите медицинскую услугу *",
      servicePlaceholder: "Выберите услугу...",
      messageLabel: "Сообщение / Медицинские детали *",
      messagePh: "Опишите симптомы, цель лечения или желаемые даты поездки...",
      uploadTitle: "Безопасная загрузка медицинских документов",
      uploadSub: "Зашифрованная передача · PDF, JPG, PNG, DOC (до 4 файлов, до 10 МБ)",
      uploadBtn: "Выбрать файлы",
      privacyNote: "Все медицинские документы строго конфиденциальны и рассматриваются только Суперадмином ArkMED.",
      submitBtn: "Отправить запрос пациента",
      submittingBtn: "Отправка в ArkMED...",
      sentTitle: "Спасибо — отправлено Суперадмину ArkMED!",
      sentSub: "передан Суперадмину ArkMED на рассмотрение. Координатор ответит в течение 24 часов.",
      sendAnother: "Отправить ещё запрос",
    },
  },

  /* ====================================================================== */
  /*  ARABIC (AR — RTL)                                                     */
  /* ====================================================================== */
  ar: {
    hero: {
      badge: "السياحة العلاجية الدولية وتنسيق الرعاية الصحية",
      titleTop: ["سياحة", "علاجية", "عالمية"],
      titlePrefix: "في قلب",
      rotatingWords: ["أذربيجان", "التميز", "الثقة", "الرعاية"],
      subtitle:
        "تربط ArkMED المرضى الدوليين بأفضل العيادات والمستشفيات المعتمدة في أذربيجان والمراكز العالمية، وتجمع بين السياحة العلاجية والاستشارات والتسويق الطبي والتوريد الطبي المعتمد.",
      btnExplore: "استكشف الخدمات الطبية",
      btnConsult: "احصل على استشارة مجانية",
      btnPartner: "كن شريكنا",
    },
    medicalTourism: {
      eyebrow: "السياحة العلاجية",
      title: "رعاية طبية متخصصة.",
      titleHighlight: "بتنسيق متكامل.",
      subtitle:
        "اختر أي تخصص طبي أدناه للاطلاع على الإجراءات ومراحل العلاج والعيادات الشريكة وخيارات الحجز المباشر.",
      viewDetails: "تفاصيل الخدمة",
      proceduresWord: "إجراءات",
    },
    whyChoose: {
      eyebrow: "لماذا تختار ArkMED؟",
      title: "ثقة المريض",
      titleHighlight: "ودقة التنسيق أولاً.",
      subtitle:
        "يرافقك منسقون طبيون مختصون في كل خطوة لجعل رحلتك العلاجية واضحة وآمنة ومريحة.",
      items: [
        {
          title: "تنسيق طبي مخصص",
          desc: "منسق واحد مخصص يتابع تقاريرك ومواعيدك وجدولك الطبي من أول استفسار حتى التعافي.",
        },
        {
          title: "عيادات ومستشفيات موثوقة",
          desc: "نتعاون حصرياً مع مستشفيات وعيادات ومختبرات مرخصة وأطباء معتمدين.",
        },
        {
          title: "دعم متعدد اللغات للمرضى",
          desc: "تواصل سلس وترجمة طبية باللغات العربية والإنجليزية والأذربيجانية والروسية والتركية.",
        },
        {
          title: "تنسيق المواصلات والإقامة",
          desc: "استقبال من المطار وتنقلات خاصة وإقامة فندقية مريحة ومناسبة للتعافي.",
        },
        {
          title: "تسعير شفاف وواضح",
          desc: "تقديرات تكلفة مفصلة مسبقاً بدون أي رسوم خفية أو مفاجآت.",
        },
        {
          title: "تنسيق ما بعد العلاج",
          desc: "تقارير طبية مترجمة ومتابعة طبية مستمرة عن بُعد بعد العودة إلى الوطن.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "كيف نعمل",
      title: "رحلتك العلاجية",
      titleHighlight: "خطوة بخطوة.",
      subtitle:
        "آلية واضحة ومنظمة لتجربة مريض مريحة ومدعومة في كل مرحلة طبية ولوجستية.",
      stageLabel: "المرحلة",
      cta: "ابدأ استفسارك المجاني",
      stages: [
        {
          num: "01",
          title: "الاستفسار الأولي",
          desc: "أرسل هدفك العلاجي والتواريخ المفضلة عبر نموذج التواصل الآمن أو واتساب.",
        },
        {
          num: "02",
          title: "التقييم الطبي",
          desc: "مراجعة التقارير والفحوصات والأشعة من قبل أطباء عياداتنا الشريكة.",
        },
        {
          num: "03",
          title: "التطبيب عن بُعد",
          desc: "استشارة فيديو مباشرة مع الطبيب المعالج لمناقشة الخيارات.",
        },
        {
          num: "04",
          title: "مقترح العلاج والتكلفة",
          desc: "خطة علاجية مكتوبة وواضحة مع تقدير شفاف للتكاليف والمدة.",
        },
        {
          num: "05",
          title: "تنسيق السفر والإقامة",
          desc: "ترتيب الاستقبال من المطار والفندق والترجمة وكافة تفاصيل الإقامة.",
        },
        {
          num: "06",
          title: "تنفيذ العلاج الطبي",
          desc: "إجراء العلاج في مستشفيات معتمدة بدون قوائم انتظار وبمرافقة شخصية.",
        },
        {
          num: "07",
          title: "دعم ما بعد العلاج",
          desc: "متابعة التعافي واستشارات عن بُعد بعد العودة إلى بلدك.",
        },
      ],
    },
    partners: {
      eyebrow: "شركاؤنا والشبكة العالمية",
      title: "شركاء ArkMED و",
      titleHighlight: "شبكة ArkMED.",
      subtitle:
        "ركيزتان مستقلتان: شراكات مؤسسية مباشرة وشبكة طبية دولية قابلة للبحث.",
      partnersBoxTitle: "شركاء ArkMED",
      partnersBoxSub:
        "تعاون استراتيجي مع العيادات والمستشفيات والمختبرات والأطباء والشركاء التجاريين.",
      visitWebsite: "الموقع الرسمي",
      becomePartnerBtn: "كن شريكنا",
      networkBoxTitle: "شبكة ArkMED",
      networkBoxSub:
        "شبكة شراكة طبية دولية تضم قاعدة بيانات للدول والأطباء والعيادات والمؤسسات الطبية بملفات مخصصة وتقييمات.",
      networkHighlightLabel: "مختارات من شبكة ArkMED",
      networkCta: "انتقل إلى صفحة شبكة ArkMED",
      networkStats: [
        { value: "+14", label: "دولة" },
        { value: "+265", label: "عيادة ومستشفى" },
        { value: "100%", label: "ملفات معتمدة" },
      ],
    },
    destinations: {
      eyebrow: "الوجهات العلاجية",
      title: "أذربيجان — وجهتك الأولى",
      titleHighlight: "للسياحة العلاجية.",
      subtitle:
        "مستشفيات حديثة ومنتجعات نفتالان العلاجية الفريدة عالمياً ورحلات مباشرة وضيافة راقية.",
      badge: "الوجهة الرئيسية · أذربيجان",
      exploreCta: "خطط لعلاجك في أذربيجان",
      places: [
        {
          id: "baku",
          name: "باكو",
          tagline: "السياحة العلاجية والرعاية المتقدمة",
          desc: "العاصمة والمركز الطبي الأول — مستشفيات متطورة، أطفال الأنابيب، طب الأسنان، التجميل، العيون والفحوصات الشاملة.",
          highlights: ["مستشفيات متقدمة", "خصوبة وأسنان", "رحلات دولية مباشرة"],
          gradient: "from-ark-950 via-ark-800 to-sea-700",
        },
        {
          id: "ganja",
          name: "كنجه",
          tagline: "الرعاية الصحية والتأهيل والعافية",
          desc: "مركز إقليمي متميز في غرب أذربيجان للعيادات الحديثة وإعادة التأهيل والاستشفاء الهادئ.",
          highlights: ["عيادات إقليمية", "إعادة التأهيل", "برامج العافية"],
          gradient: "from-sea-900 via-ark-900 to-sea-600",
        },
        {
          id: "naftalan",
          name: "نفتالان",
          tagline: "الاستشفاء الطبي والعلاج بالزيت الطبيعي",
          desc: "وجهة استشفاء عالمية فريدة في أذربيجان لعلاج المفاصل والعمود الفقري والصدفية بحمامات زيت نفتالان الطبي.",
          highlights: ["حمامات نفتالان", "منتجعات 5 نجوم", "المفاصل والجلدية"],
          gradient: "from-amber-950 via-ark-900 to-sea-800",
        },
        {
          id: "goygol",
          name: "غويغول",
          tagline: "الطبيعة والاسترخاء والسياحة الصحية",
          desc: "بحيرات جبلية نقية وهواء عليل ومنتجعات هادئة مثالية للنقاهة والاستجمام بعد العلاج.",
          highlights: ["نقاهة جبلية", "منتجعات استشفاء", "علاج بالطبيعة"],
          gradient: "from-emerald-950 via-ark-900 to-sea-700",
        },
      ],
    },
    concierge: {
      eyebrow: "كونسيرج ArkMED",
      comingSoonBadge: "قريباً",
      title: "دعم شخصي متكامل للمريض —",
      titleHighlight: "ينطلق قريباً.",
      subtitle:
        "نعمل على إطلاق خدمة ArkMED Concierge مع تكامل واتساب ومساعد الذكاء الاصطناعي المستقبلي «Smart Medical Concierge».",
      notActiveNote:
        "هذه الخدمة قيد التطوير وليست مفعّلة بعد. يمكنك التواصل مع منسقينا حالياً عبر نموذج الاتصال أدناه.",
      whatsappRoadTitle: "تكامل واتساب",
      whatsappRoadDesc: "تحديثات فورية للمواعيد وتذكيرات العيادة ومحادثة مباشرة مع المنسق.",
      aiRoadTitle: "الكونسيرج الطبي الذكي (AI)",
      aiRoadDesc: "مساعد طبي ذكي قادم لتوجيه المرضى ودعمهم بعدة لغات.",
      features: [
        "تنسيق الاستشارات الطبية",
        "التواصل مع الأطباء والعيادات",
        "جدولة المواعيد",
        "ترتيب المواصلات والإقامة الفندقية",
        "خدمات الترجمة الطبية",
        "دعم ما بعد العلاج",
      ],
      disabledBtn: "ArkMED Concierge · قريباً",
    },
    consultingMarketing: {
      eyebrow: "نمو المؤسسات الصحية (B2B)",
      title: "الاستشارات الطبية و",
      titleHighlight: "التسويق الصحي.",
      subtitle:
        "خدمتان متخصصتان لتمكين المستشفيات والعيادات من التوسع الدولي واستقطاب المرضى.",
      consulting: {
        badge: "01 · الإدارة والعمليات",
        title: "الاستشارات الطبية",
        desc: "استشارات الإدارة والعلاقات الدولية والعمليات التشغيلية للمؤسسات الطبية.",
        points: [
          "استشارات إدارة المستشفيات والعيادات",
          "تطوير العلاقات الدولية والشراكات الطبية",
          "تأسيس أقسام المرضى الدوليين (IPD)",
          "التأهيل للاعتمادات الدولية (JCI / ISO)",
        ],
        cta: "اطلب عرض استشارات",
      },
      marketing: {
        badge: "02 · العلامة التجارية والمرضى",
        title: "التسويق الصحي",
        desc: "التسويق الطبي وإدارة منصات التواصل (SMM) واستراتيجية العلامة واستقطاب المرضى الدوليين.",
        points: [
          "استراتيجية العلامة التجارية الطبية",
          "التسويق عبر السوشيال ميديا (SMM) وصناعة المحتوى",
          "حملات متعددة اللغات لاستقطاب المرضى الدوليين",
          "بناء العلامة الشخصية للأطباء والسمعة الرقمية",
        ],
        cta: "نمّ عيادتك عالمياً",
      },
    },
    procurement: {
      eyebrow: "مجال العمل الأساسي الثاني",
      title: "التوريد",
      titleHighlight: "الطبي.",
      subtitle:
        "توريد مباشر ومعتمد للمعدات والأجهزة والمستهلكات وتجهيزات المستشفيات والمختبرات.",
      catalogTitle: "كتالوج المنتجات (9 فئات رئيسية)",
      catalogHint: "انقر على أي فئة لاستعراض المنتجات وتحديدها تلقائياً في نموذج طلب عرض السعر (RFQ).",
      tabRfq: "طلب عرض سعر (RFQ)",
      tabSupplier: "التواصل مع الموردين",
      categories: {
        equipment: {
          title: "المعدات الطبية",
          desc: "شاشات العناية المركزة وأجهزة التخدير وإضاءة العمليات وأجهزة التنفس.",
        },
        devices: {
          title: "الأجهزة الطبية",
          desc: "مضخات الحقن وتخطيط القلب وأجهزة الصدمات الكهربائية والمناظير.",
        },
        consumables: {
          title: "المستهلكات الطبية",
          desc: "الخيوط الجراحية المعقمة والقساطر ومستلزمات التضميد والوقاية.",
        },
        laboratory: {
          title: "معدات ومستلزمات المختبرات",
          desc: "أجهزة التحليل الحيوي وPCR وأجهزة الطرد المركزي والكواشف.",
        },
        "hospital-supplies": {
          title: "مستلزمات المستشفيات",
          desc: "توريدات التعقيم المركزي وغرف العمليات والأقسام الداخلية.",
        },
        diagnostics: {
          title: "تقنيات التشخيص",
          desc: "أجهزة الرنين المغناطيسي والأشعة المقطعية والرقمية والموجات فوق الصوتية.",
        },
        rehabilitation: {
          title: "معدات إعادة التأهيل",
          desc: "أجهزة العلاج الطبيعي والتأهيل الروبوتي والعلاج المائي.",
        },
        furniture: {
          title: "الأثاث الطبي",
          desc: "أسرة العناية المركزة الكهربائية وطاولات العمليات وكراسي الفحص.",
        },
        pharma: {
          title: "المنتجات الدوائية والصحية",
          desc: "منتجات صيدلانية معتمدة وفق GMP بسلسلة تبريد موثوقة.",
        },
      },
      rfq: {
        title: "طلب عرض سعر (RFQ)",
        sub: "أخبرنا باحتياجات مستشفاك أو عيادتك وسيرد فريق التوريد خلال 24 ساعة.",
        orgLabel: "اسم المستشفى / العيادة / الشركة *",
        contactLabel: "اسم مسؤول التواصل *",
        emailLabel: "البريد الإلكتروني للعمل *",
        phoneLabel: "الهاتف / واتساب *",
        catLabel: "فئة المنتجات *",
        qtyLabel: "الكميات والمواصفات *",
        qtyPh: "حدد الموديلات والكميات وبلد التسليم والجدول الزمني...",
        submit: "إرسال طلب عرض السعر",
        sentTitle: "تم تسجيل طلب عرض السعر!",
        sentDesc: "تم تحويله إلى قسم التوريد الطبي في ArkMED.",
      },
      supplier: {
        title: "التواصل مع الموردين والمصنّعين",
        sub: "هل تبحث عن موردين مباشرين لعيادتك أو ترغب في التوزيع عبر ArkMED؟",
        roleClinic: "مستشفى / مشتري يبحث عن موردين",
        roleManufacturer: "مصنّع / مورد أجهزة طبية",
        msgPh: "اذكر خطوط المنتجات والشهادات (CE/FDA/ISO) والأسواق المستهدفة...",
        submit: "تواصل مع قسم التوريد",
        sentTitle: "تم استلام طلب المورد!",
        sentDesc: "سيتواصل فريق علاقات الموردين معك خلال يوم عمل واحد.",
        directEmailLabel: "البريد المباشر للتوريد:",
      },
    },
    faq: {
      eyebrow: "الأسئلة الشائعة",
      title: "إجابات واضحة",
      titleHighlight: "للمرضى والشركاء.",
      categories: [
        "الكل",
        "الخدمات الطبية",
        "الأسعار",
        "مراحل العلاج",
        "الإقامة والمواصلات",
        "الترجمة",
        "الشراكات",
      ],
      items: [
        {
          cat: "الخدمات الطبية",
          q: "ما التخصصات والخدمات الطبية التي تنسقها ArkMED؟",
          a: "ننسق 11 فئة رئيسية تشمل أطفال الأنابيب، الأسنان، زراعة الشعر، التجميل ونحت الجسم، الغدد الصماء، النساء، علاج زيت نفتالان، العيون، العلاج الطبيعي، الفحوصات الشاملة، إضافة إلى القلب والأورام والعظام.",
        },
        {
          cat: "الأسعار",
          q: "كيف يتم التسعير وهل توجد رسوم خفية؟",
          a: "التقييم الطبي الأولي ومقترح العلاج مجانيان بالكامل، وتستلم عرض سعر شفافاً ومفصلاً من العيادة قبل السفر دون أي رسوم خفية.",
        },
        {
          cat: "مراحل العلاج",
          q: "كم يستغرق التقييم الطبي والاستشارة عن بُعد؟",
          a: "يراجع الأطباء تقاريرك خلال 24–48 ساعة ويتم ترتيب استشارة فيديو مع الطبيب قبل حجز السفر.",
        },
        {
          cat: "الإقامة والمواصلات",
          q: "هل ترتب ArkMED المواصلات من المطار والإقامة الفندقية؟",
          a: "نعم، ننسق الاستقبال من المطار والتنقلات اليومية وحجوزات الفنادق والمنتجعات الصحية في باكو وكنجه ونفتالان وغويغول.",
        },
        {
          cat: "الترجمة",
          q: "هل تتوفر خدمات الترجمة أثناء العلاج؟",
          a: "بالتأكيد، نقدم دعماً وترجمة طبية باللغات العربية والإنجليزية والأذربيجانية والروسية والتركية.",
        },
        {
          cat: "الشراكات",
          q: "كيف يمكن للعيادات أو الأطباء أو الموردين الشراكة مع ArkMED؟",
          a: "يمكن للأطباء والعيادات التقديم مباشرة عبر بوابة شبكة ArkMED (/network)، وللموردين عبر قسم التوريد الطبي أو نموذج الاتصال.",
        },
      ],
    },
    contact: {
      eyebrow: "تواصل معنا",
      title: "ابدأ رحلتك العلاجية أو",
      titleHighlight: "شراكتك معنا اليوم.",
      subtitle:
        "تواصل مباشرة مع مقرنا الرئيسي في باكو أو أرسل استفسارك وتقاريرك الطبية لتقييم سري من المختصين.",
      phoneLabel: "الهاتف الرسمي",
      emailLabel: "البريد الإلكتروني للشركة",
      whatsappLabel: "واتساب مباشر",
      whatsappAction: "تواصل عبر واتساب",
      addressLabel: "عنوان المكتب",
      socialLabel: "تابع ArkMED",
      formTitle: "نموذج استفسار المريض",
      formSub:
        "للمرضى فقط. اختر الخدمة الطبية ويمكنك إرفاق الأشعة أو التحاليل بشكل آمن — تصل جميع الطلبات مباشرة إلى المشرف العام في ArkMED.",
      networkLoginTitle: "حساب المريض في شبكة ArkMed",
      networkLoginSub: "تابع الأطباء، وتابع حالة استشاراتك، واكسب نقاط المكافآت.",
      networkLoginBtn: "دخول / تسجيل المستخدمين",
      nameLabel: "الاسم الكامل *",
      emailField: "البريد الإلكتروني *",
      phoneField: "الهاتف / واتساب *",
      serviceLabel: "اختر الخدمة الطبية *",
      servicePlaceholder: "اختر خدمة طبية...",
      messageLabel: "رسالتك / التفاصيل الطبية *",
      messagePh: "أخبرنا عن الأعراض أو أهداف العلاج أو تواريخ السفر المفضلة...",
      uploadTitle: "رفع آمن للمستندات الطبية (اختياري)",
      uploadSub: "نقل مشفر · PDF, JPG, PNG, DOC (حتى 4 ملفات، 10 ميغابايت لكل ملف)",
      uploadBtn: "اختر الملفات الطبية",
      privacyNote: "جميع المستندات الطبية المرفوعة سرية تماماً وتُراجع فقط من قبل المشرف العام في ArkMED.",
      submitBtn: "إرسال استفسار المريض",
      submittingBtn: "جارٍ الإرسال إلى ArkMED...",
      sentTitle: "شكراً لك — تم الإرسال إلى المشرف العام!",
      sentSub: "وصل بأمان إلى المشرف العام في ArkMED وسيرد المنسق الطبي خلال 24 ساعة.",
      sendAnother: "إرسال استفسار آخر",
    },
  },
};

export function getHomeSectionsT(lang = "en") {
  return HOME_SECTIONS[lang] || HOME_SECTIONS.en;
}

