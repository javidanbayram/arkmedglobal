/* -------------------------------------------------------------------------- */
/*  4-Language Copy for the New Two-Pillar ArkMED Platform:                   */
/*  - ArkMed Concierge (/concierge) -> Exclusively for Clients                */
/*  - ArkMed Network (/network + /network/doctors|clinics|hospitals|suppliers)*/
/*    -> Exclusively for Partners                                             */
/*  - Streamlined 3-Section Homepage (/) -> Concierge, Network, FAQ           */
/* -------------------------------------------------------------------------- */

export const PLATFORM_COPY = {
  en: {
    nav: {
      network: "ArkMed Network",
      concierge: "ArkMed Concierge",
      faq: "FAQ",
      clientAccount: "Client Account",
      partnerLogin: "Partner Login",
      mainHome: "Main Site",
    },
    home: {
      concierge: {
        badge: "For Patients & Clients · Exclusive Client Platform",
        title: "ArkMed",
        titleHighlight: "Concierge.",
        subtitle:
          "Your personal gateway to verified doctors, accredited clinics, hospitals, and medical suppliers. Create your client account, follow favorite specialists, request consultations, and earn loyalty bonus points on every interaction.",
        primaryCta: "Open ArkMed Concierge",
        secondaryCta: "Create Client Account",
        highlights: [
          {
            title: "Verified Partners Directory",
            desc: "Explore vetted doctors, clinics, hospitals, and medical suppliers with real patient reviews.",
          },
          {
            title: "Client Account & Bonus Points",
            desc: "Earn points when you follow, like, save, review, or request consultations and climb the leaderboard.",
          },
          {
            title: "Direct Consultations & Quotes",
            desc: "Submit consultation requests and supplier RFQs vetted directly by the ArkMED coordination board.",
          },
          {
            title: "Linktree Profiles & QR Access",
            desc: "Every approved partner has a dedicated profile page with full credentials and instant booking.",
          },
        ],
        stats: [
          { value: "100%", label: "Super-Admin Verified" },
          { value: "+10 pts", label: "Per Consultation" },
          { value: "24/7", label: "Client Access" },
        ],
      },
      network: {
        badge: "For Corporate & Medical Partners · B2B Partnership Hub",
        title: "ArkMed",
        titleHighlight: "Network.",
        subtitle:
          "Built exclusively for healthcare providers and medical institutions. Choose your partner category, explore dedicated partnership benefits, submit your registration to our Super Admin board, and go live on ArkMed Concierge.",
        primaryCta: "Explore ArkMed Network",
        secondaryCta: "Partner Portal Login",
        categoriesLabel: "Partner Categories",
        learnMore: "View Benefits & Apply",
        categories: [
          {
            id: "doctors",
            href: "/network/doctors",
            title: "Individual Doctors",
            tag: "Physicians & Specialists",
            desc: "Personal Linktree profile, branded QR card, international patient referrals & Partner Portal.",
          },
          {
            id: "clinics",
            href: "/network/clinics",
            title: "Clinics & Centers",
            tag: "Specialty & Polyclinics",
            desc: "Cross-border patient inflow, verified clinic showcase, reviews & multi-specialist visibility.",
          },
          {
            id: "hospitals",
            href: "/network/hospitals",
            title: "Hospitals",
            tag: "Tertiary & Multi-Specialty",
            desc: "Institutional visibility, bed & department showcase, international referrals & JCI/ISO trust.",
          },
          {
            id: "suppliers",
            href: "/network/suppliers",
            title: "Medical Supply Companies",
            tag: "Equipment & Provisioning",
            desc: "Direct hospital RFQs, downloadable PDF catalogs, CE/ISO verification & B2B reach.",
          },
        ],
      },
      faq: {
        eyebrow: "Frequently Asked Questions",
        title: "Everything About",
        titleHighlight: "Concierge & Network.",
        subtitle:
          "Quick answers on how clients use ArkMed Concierge and how doctors, clinics, hospitals, and supply companies join ArkMed Network.",
        items: [
          {
            cat: "ArkMed Concierge",
            q: "What is ArkMed Concierge and who is it for?",
            a: "ArkMed Concierge is our dedicated client platform. Patients and healthcare buyers can browse all Super-Admin-verified doctors, clinics, hospitals, and medical supply companies, open each partner's dedicated profile, leave reviews, submit consultation or quote requests, and earn bonus points through their personal client account.",
          },
          {
            cat: "Client Bonuses",
            q: "How do Client Accounts, bonus points, and the leaderboard work?",
            a: "Creating a free client account immediately awards welcome points. You earn additional bonus points every time you follow a partner (+5 pts), like (+5 pts), save (+5 pts), request a consultation (+10 pts), or publish a verified review (+15 pts), unlocking higher ranks on the ArkMed Concierge Leaderboard.",
          },
          {
            cat: "ArkMed Network",
            q: "What is ArkMed Network and how do partners join?",
            a: "ArkMed Network is exclusively for corporate and medical partners—Individual Doctors, Clinics, Hospitals, and Medical Supply Companies. Visit ArkMed Network, review your category's benefits, and submit the partner application form. Once reviewed and approved by the ArkMed Super Admin, your profile automatically publishes on ArkMed Concierge.",
          },
          {
            cat: "Approval Process",
            q: "How does Super Admin verification and Partner Portal access work?",
            a: "During registration on ArkMed Network, you create your Partner Portal credentials and sign the partner agreement. Our Super Admin verifies your credentials, sets commercial terms, and approves your listing. Once approved, you can log in anytime at /partner to download your branded QR card, manage profile updates, and review approved client requests.",
          },
          {
            cat: "Consultations",
            q: "Are consultation requests and medical data kept confidential?",
            a: "Yes. Every consultation and quote request submitted on ArkMed Concierge is first vetted by the ArkMed Super Admin team before being routed to the selected doctor, clinic, hospital, or supplier—ensuring quality, accuracy, and patient confidentiality.",
          },
          {
            cat: "Support",
            q: "How can I contact ArkMED headquarters directly?",
            a: "You can reach our Baku headquarters at info@arkmed.az or +994 50 212 48 90 (Heydar Aliyev Ave 118, Baku, Azerbaijan).",
          },
        ],
      },
    },
    concierge: {
      brandSub: "Concierge",
      heroBadge: "ArkMed Concierge · Verified Partners & Client Rewards",
      heroTitle: "Explore Verified Partners on",
      heroTitleHighlight: "ArkMed Concierge.",
      heroSub:
        "Discover Super-Admin-verified doctors, clinics, hospitals, and medical supply companies. Create your client account to follow, save, leave reviews, request consultations, and earn loyalty bonus points.",
      createAccountBtn: "Create Client Account",
      myAccountBtn: "My Client Profile",
      backToConcierge: "ArkMed Concierge",
      partnerCtaBadge: "For Doctors, Clinics, Hospitals & Medical Suppliers",
      partnerCtaTitle: "Would you like to become an ArkMed Partner?",
      partnerCtaSub:
        "Explore tailored partnership benefits for individual doctors, clinics, hospitals, and medical supply companies—and submit your official application via ArkMed Network.",
      partnerCtaBtn: "Apply via ArkMed Network",
    },
    networkHub: {
      brandSub: "Partner Network",
      heroBadge: "ArkMed Network · Corporate & Medical Partner Ecosystem",
      heroTitle: "Grow Your Practice & Institution with",
      heroTitleHighlight: "ArkMed Network.",
      heroSub:
        "Dedicated exclusively to healthcare partners. Select your partner category to explore tailored benefits, submit your registration form, and get featured to global clients on ArkMed Concierge after Super Admin approval.",
      jumpToForm: "Apply as a Partner",
      partnerPortal: "Partner Portal Login",
      categoriesEyebrow: "Choose Your Partner Category",
      categoriesTitle: "Dedicated Benefits for Every",
      categoriesHighlight: "Healthcare Partner.",
      categoriesSub:
        "Open your category's dedicated page to inspect tailored advantages, onboarding flow, and submit your partner registration.",
      openCategoryBtn: "Explore Benefits & Apply",
      howEyebrow: "Seamless Onboarding",
      howTitle: "From Application to",
      howHighlight: "Live on ArkMed Concierge.",
      steps: [
        {
          num: "01",
          title: "Choose Category & Apply",
          desc: "Select Individual Doctor, Clinic, Hospital, or Medical Supply Company and complete the verified application form with your credentials and media.",
        },
        {
          num: "02",
          title: "Super Admin Verification",
          desc: "The ArkMED Super Admin reviews your credentials, confirms partnership terms, and approves your official listing.",
        },
        {
          num: "03",
          title: "Published on ArkMed Concierge",
          desc: "Your dedicated Linktree profile, scannable QR code, and Partner Portal go live immediately—connecting you directly with clients worldwide.",
        },
      ],
      formEyebrow: "Direct Partner Registration",
      formTitle: "Apply to Join ArkMed Network",
      formSub:
        "Complete the official partner registration form below. All applications are reviewed by the ArkMED Super Admin before publishing on ArkMed Concierge.",
      backToNetwork: "All Partner Categories",
      whyJoinEyebrow: "Category Benefits",
      whyJoinTitle: "Why Join ArkMed Network?",
      applyNowBtn: "Proceed to Registration Form",
      categories: {
        doctors: {
          type: "doctor",
          slug: "doctors",
          badge: "Category 01 · Individual Physicians",
          title: "Individual Doctors",
          headline: "Build Your Global Medical Presence as an",
          headlineHighlight: "Individual Doctor.",
          subtitle:
            "Designed for board-certified specialists and surgeons seeking international patients, verified digital reputation, and seamless ArkMED coordination.",
          ctaText: "Apply as an Individual Doctor",
          metrics: [
            { value: "Custom URL", label: "arkmed.az/concierge/yourname" },
            { value: "Branded QR", label: "Printable ArkMed QR Card" },
            { value: "Pre-Vetted", label: "Admin-Approved Consultations" },
          ],
          benefits: [
            {
              title: "Personal Linktree Profile & Branded QR Card",
              desc: "Get your own dedicated profile page on ArkMed Concierge plus a downloadable high-resolution QR card with the ArkMed logo and your full name.",
            },
            {
              title: "Qualified International Patient Referrals",
              desc: "Receive pre-vetted consultation requests approved by the ArkMed Super Admin, saving clinical time and eliminating spam inquiries.",
            },
            {
              title: "Partner Portal & Full Profile Control",
              desc: "Log in anytime to update your biography, expertise tags, photos, and review requests—every update stays verified and accurate.",
            },
            {
              title: "Verified Reviews & Patient Trust",
              desc: "Build authentic social proof with verified patient ratings, followers, likes, and bookmarks inside ArkMed Concierge.",
            },
            {
              title: "Transparent Commission & Client Discount",
              desc: "Agree on clear commercial terms with ArkMed administration—offering referred clients an exclusive incentive while growing your practice.",
            },
            {
              title: "Multilingual Global Visibility",
              desc: "Your profile is presented in English, Azerbaijani, Russian, and Arabic across ArkMed Concierge without extra marketing costs.",
            },
          ],
        },
        clinics: {
          type: "clinic",
          slug: "clinics",
          badge: "Category 02 · Medical Clinics & Polyclinics",
          title: "Clinics & Medical Centers",
          headline: "Scale Cross-Border Patient Flow for Your",
          headlineHighlight: "Medical Clinic.",
          subtitle:
            "Ideal for specialty clinics—dentistry, IVF, hair transplant, aesthetics, diagnostics, and outpatient centers—ready to welcome international clients.",
          ctaText: "Apply as a Clinic",
          metrics: [
            { value: "4 Languages", label: "EN · AZ · RU · AR Reach" },
            { value: "Verified", label: "Accreditation & Facility Gallery" },
            { value: "Dashboard", label: "Dedicated Clinic Partner Portal" },
          ],
          benefits: [
            {
              title: "High-Intent Medical Tourism Inquiries",
              desc: "Connect with clients actively comparing procedures, ratings, and specialties on ArkMed Concierge.",
            },
            {
              title: "Facility Gallery & Procedure Showcase",
              desc: "Display your clinic logo, cover banner, treatment rooms, specialist count, and full list of procedures in one Linktree-style hub.",
            },
            {
              title: "Super-Admin Screened Consultations",
              desc: "Every incoming client inquiry is checked by ArkMed Super Admin before reaching your clinic coordinator.",
            },
            {
              title: "Client Loyalty & Discovery Engine",
              desc: "Clients earn points for following, saving, and reviewing your clinic—boosting repeat engagement and organic visibility.",
            },
            {
              title: "Dedicated Partner Portal & QR Assets",
              desc: "Manage profile updates, request review moderation, and download your clinic's branded QR code for reception desks and brochures.",
            },
            {
              title: "Zero Upfront Listing Fees",
              desc: "Work on a transparent performance-based partnership model aligned directly with ArkMed management.",
            },
          ],
        },
        hospitals: {
          type: "hospital",
          slug: "hospitals",
          badge: "Category 03 · Hospitals & Medical Institutes",
          title: "Hospitals",
          headline: "Connect Your Hospital to Global Clients via",
          headlineHighlight: "ArkMed Network.",
          subtitle:
            "Tailored for multi-specialty and tertiary hospitals featuring JCI/ISO accreditation, inpatient suites, surgical wings, and international patient departments.",
          ctaText: "Apply as a Hospital",
          metrics: [
            { value: "Tertiary Hub", label: "Beds, ICUs & Multi-Department" },
            { value: "JCI / ISO", label: "Verified Accreditation Badges" },
            { value: "IPD Ready", label: "Structured Patient Routing" },
          ],
          benefits: [
            {
              title: "Institutional Showcase on ArkMed Concierge",
              desc: "Highlight bed capacity, specialist count, JCI/ISO accreditations, surgical centers, and multi-department expertise on a dedicated hospital page.",
            },
            {
              title: "Structured International Patient Pipeline",
              desc: "Receive complete, Super-Admin-verified consultation dossiers tailored for your International Patient Department (IPD).",
            },
            {
              title: "Side-by-Side Comparison Visibility",
              desc: "Stand out when international clients compare accredited hospitals by specialty, country, languages, and verified reviews.",
            },
            {
              title: "Enterprise Partner Portal Governance",
              desc: "Authorized hospital administrators can submit controlled profile updates and review moderation requests directly to Super Admin.",
            },
            {
              title: "Branded Hospital QR & Shareable Profile",
              desc: "Share your custom arkmed.az/concierge/hospital link across international expos, embassies, and patient referral partners.",
            },
            {
              title: "Strategic Commercial Partnership",
              desc: "Establish transparent institutional commission and client benefit terms managed securely inside ArkMed Super Admin.",
            },
          ],
        },
        suppliers: {
          type: "supply_company",
          slug: "suppliers",
          badge: "Category 04 · Medical Equipment & Provisioning",
          title: "Medical Supply Companies",
          headline: "Supply Clinics & Hospitals Through",
          headlineHighlight: "ArkMed Network.",
          subtitle:
            "For medical equipment manufacturers, distributors, consumables providers, and laboratory & diagnostic technology companies seeking regional healthcare buyers.",
          ctaText: "Apply as a Medical Supply Company",
          metrics: [
            { value: "Direct RFQs", label: "Quote Form on Your Profile" },
            { value: "PDF Catalogs", label: "CE / ISO Docs & Presentations" },
            { value: "B2B Reach", label: "Hospitals & Clinics Network" },
          ],
          benefits: [
            {
              title: "Built-In Request a Quote (RFQ) Form",
              desc: "Approved supply companies receive a dedicated RFQ form directly on their ArkMed Concierge profile so hospitals and clinics can request quotes effortlessly.",
            },
            {
              title: "Downloadable Catalogs & Certificates",
              desc: "Showcase your CE, ISO 13485 certificates, product catalog PDF, company presentation, and international brands represented.",
            },
            {
              title: "Verified B2B Supplier Badge",
              desc: "Earn the 'Verified Medical Supplier' badge after Super Admin review of your registration documents and operational profile.",
            },
            {
              title: "Multi-Category Product Discovery",
              desc: "Be discovered across 11 medical equipment and consumables categories by clinics and hospitals across Azerbaijan and 14+ countries.",
            },
            {
              title: "Direct Website & Corporate Contact Display",
              desc: "Approved medical supply profiles feature your official website, corporate email, contact person, and social links.",
            },
            {
              title: "Super-Admin Vetted Buyer Inquiries",
              desc: "Every incoming RFQ is verified by ArkMed administration before reaching your export or sales desk.",
            },
          ],
        },
      },
    },
  },

  /* ======================================================================== */
  /*  AZERBAIJANI (AZ)                                                        */
  /* ======================================================================== */
  az: {
    nav: {
      network: "ArkMed Network",
      concierge: "ArkMed Concierge",
      faq: "FAQ",
      clientAccount: "Müştəri Hesabı",
      partnerLogin: "Tərəfdaş Girişi",
      mainHome: "Ana Səhifə",
    },
    home: {
      concierge: {
        badge: "Pasiyent və Müştərilər üçün · Xüsusi Müştəri Platforması",
        title: "ArkMed",
        titleHighlight: "Concierge.",
        subtitle:
          "Təsdiqlənmiş həkimlər, akkreditasiyalı klinikalar, xəstəxanalar və tibbi təchizatçılara birbaşa çıxış. Müştəri hesabınızı yaradın, həkimləri izləyin, konsultasiya sifariş edin və hər fəaliyyətə görə bonus xallar qazanın.",
        primaryCta: "ArkMed Concierge-ə Keç",
        secondaryCta: "Müştəri Hesabı Yarat",
        highlights: [
          {
            title: "Təsdiqlənmiş Tərəfdaşlar Bazası",
            desc: "Real pasiyent rəyləri olan yoxlanılmış həkimlər, klinikalar, xəstəxanalar və təchizatçıları kəşf edin.",
          },
          {
            title: "Müştəri Hesabı və Bonus Xalları",
            desc: "İzləmə, bəyənmə, yadda saxlama, rəy və konsultasiya müraciətləri ilə bonus xallar toplayın və liderlər cədvəlində yüksəlin.",
          },
          {
            title: "Birbaşa Konsultasiya və Qiymət Sorğusu",
            desc: "ArkMED koordinasiya şurası tərəfindən yoxlanılan konsultasiya və RFQ sorğuları göndərin.",
          },
          {
            title: "Fərdi Profillər və QR Kod",
            desc: "Hər təsdiqlənmiş tərəfdaşın tam məlumatlı fərdi səhifəsi və sürətli müraciət imkanı var.",
          },
        ],
        stats: [
          { value: "100%", label: "Super-Admin Təsdiqli" },
          { value: "+10 xal", label: "Hər Konsultasiyaya" },
          { value: "24/7", label: "Müştəri Çıxışı" },
        ],
      },
      network: {
        badge: "Korporativ və Tibbi Tərəfdaşlar üçün · B2B Tərəfdaşlıq Mərkəzi",
        title: "ArkMed",
        titleHighlight: "Network.",
        subtitle:
          "Yalnız tibb müəssisələri, həkimlər və korporativ tərəfdaşlar üçün yaradılıb. Kateqoriyanızı seçin, üstünlüklərlə tanış olun, qeydiyyat formunu doldurun və Super Admin təsdiqindən sonra ArkMed Concierge-də yer alın.",
        primaryCta: "ArkMed Network-ə Keç",
        secondaryCta: "Tərəfdaş Portalına Giriş",
        categoriesLabel: "Tərəfdaş Kateqoriyaları",
        learnMore: "Üstünlüklər və Qeydiyyat",
        categories: [
          {
            id: "doctors",
            href: "/network/doctors",
            title: "Fərdi Həkimlər",
            tag: "Mütəxəssis Həkimlər",
            desc: "Fərdi profil səhifəsi, brendli QR kart, beynəlxalq pasiyent yönləndirməsi və Tərəfdaş Portalı.",
          },
          {
            id: "clinics",
            href: "/network/clinics",
            title: "Klinikalar",
            tag: "İxtisaslaşmış Klinikalar",
            desc: "Beynəlxalq pasiyent axını, təsdiqlənmiş klinika profili, rəylər və çoxdilli təqdimat.",
          },
          {
            id: "hospitals",
            href: "/network/hospitals",
            title: "Xəstəxanalar",
            tag: "Çoxprofilli Xəstəxanalar",
            desc: "İnstitusional görünürlük, şöbə və çarpayı təqdimatı, JCI/ISO etibarı və qlobal yönləndirmə.",
          },
          {
            id: "suppliers",
            href: "/network/suppliers",
            title: "Tibbi Təchizat Şirkətləri",
            tag: "Avadanlıq və Təchizat",
            desc: "Birbaşa RFQ qiymət sorğuları, PDF kataloqlar, CE/ISO təsdiqi və B2B əməkdaşlıq.",
          },
        ],
      },
      faq: {
        eyebrow: "Tez-tez Verilən Suallar",
        title: "Concierge və Network haqqında",
        titleHighlight: "Əsas Suallar.",
        subtitle:
          "Müştərilərin ArkMed Concierge-dən istifadəsi və tərəfdaşların ArkMed Network-ə qoşulması barədə ətraflı cavablar.",
        items: [
          {
            cat: "ArkMed Concierge",
            q: "ArkMed Concierge nədir və kimlər üçündür?",
            a: "ArkMed Concierge yalnız müştərilər və pasiyentlər üçün nəzərdə tutulmuş platformadır. Burada Super Admin tərəfindən təsdiqlənmiş bütün həkimlər, klinikalar, xəstəxanalar və tibbi təchizatçılarla tanış ola, hesab yarada, rəy yaza, konsultasiya istəyə və bonus xallar toplaya bilərsiniz.",
          },
          {
            cat: "Bonus Sistemi",
            q: "Müştəri hesabı, bonus xalları və liderlər cədvəli necə işləyir?",
            a: "Pulsuz müştəri hesabı yaratdıqda xoş gəldin xalları qazanırsınız. Hər izləmə (+5 xal), bəyənmə (+5 xal), yadda saxlama (+5 xal), konsultasiya sorğusu (+10 xal) və rəy (+15 xal) sizə əlavə bonus xalları qazandırır.",
          },
          {
            cat: "ArkMed Network",
            q: "ArkMed Network nədir və tərəfdaşlar necə qoşulur?",
            a: "ArkMed Network yalnız korporativ və tibbi tərəfdaşlar (Fərdi Həkimlər, Klinikalar, Xəstəxanalar və Tibbi Təchizat Şirkətləri) üçündür. Kateqoriyanızın səhifəsində üstünlüklərlə tanış olub qeydiyyat formunu göndərirsiniz; Super Admin təsdiqindən sonra profiliniz avtomatik olaraq ArkMed Concierge-də yayımlanır.",
          },
          {
            cat: "Təsdiq Prosesi",
            q: "Super Admin yoxlaması və Tərəfdaş Portalı necə işləyir?",
            a: "Qeydiyyat zamanı Tərəfdaş Portalı giriş məlumatlarınızı yaradır və müqaviləni imzalayırsınız. Super Admin müraciətinizi təsdiqlədikdən sonra /partner ünvanından daxil olaraq profilinizi yeniləyə, QR kartınızı yükləyə və müraciətləri izləyə bilərsiniz.",
          },
          {
            cat: "Məxfilik",
            q: "Konsultasiya sorğuları və məlumatlar qorunurmu?",
            a: "Bəli. ArkMed Concierge vasitəsilə göndərilən bütün sorğular əvvəlcə ArkMed Super Admin komandası tərəfindən yoxlanılır və yalnız bundan sonra müvafiq həkim, klinika və ya təchizatçıya yönləndirilir.",
          },
          {
            cat: "Əlaqə",
            q: "ArkMED baş ofisi ilə necə əlaqə saxlaya bilərəm?",
            a: "Bakı baş ofisimizlə info@arkmed.az e-poçtu və ya +994 50 212 48 90 nömrəsi vasitəsilə əlaqə saxlaya bilərsiniz (Heydər Əliyev pr. 118, Bakı).",
          },
        ],
      },
    },
    concierge: {
      brandSub: "Concierge",
      heroBadge: "ArkMed Concierge · Təsdiqlənmiş Tərəfdaşlar və Bonuslar",
      heroTitle: "Təsdiqlənmiş Tərəfdaşları Kəşf Et —",
      heroTitleHighlight: "ArkMed Concierge.",
      heroSub:
        "Super Admin tərəfindən təsdiqlənmiş həkimlər, klinikalar, xəstəxanalar və təchizatçılarla tanış olun. Müştəri hesabınızı yaradın, izləyin, konsultasiya istəyin və bonus xallar qazanın.",
      createAccountBtn: "Müştəri Hesabı Yarat",
      myAccountBtn: "Müştəri Profilim",
      backToConcierge: "ArkMed Concierge",
      partnerCtaBadge: "Həkimlər, Klinikalar, Xəstəxanalar və Təchizatçılar üçün",
      partnerCtaTitle: "ArkMed tərəfdaşı olmaq istəyirsiniz?",
      partnerCtaSub:
        "Fərdi həkimlər, klinikalar, xəstəxanalar və tibbi təchizat şirkətləri üçün tərəfdaşlıq üstünlükləri ilə tanış olun və ArkMed Network vasitəsilə müraciət edin.",
      partnerCtaBtn: "ArkMed Network ilə Müraciət Et",
    },
    networkHub: {
      brandSub: "Tərəfdaş Şəbəkəsi",
      heroBadge: "ArkMed Network · Korporativ və Tibbi Tərəfdaş Ekosistemi",
      heroTitle: "Tibb Müəssisənizi və Praktikanızı",
      heroTitleHighlight: "ArkMed Network ilə Böyüdün.",
      heroSub:
        "Yalnız tərəfdaşlar üçün nəzərdə tutulmuş platforma. Kateqoriyanızı seçin, xüsusi üstünlükləri nəzərdən keçirin, qeydiyyat formunu göndərin və Super Admin təsdiqi ilə ArkMed Concierge-də yayımlanın.",
      jumpToForm: "Tərəfdaş Kimi Müraciət Et",
      partnerPortal: "Tərəfdaş Portalı Girişi",
      categoriesEyebrow: "Tərəfdaş Kateqoriyanızı Seçin",
      categoriesTitle: "Hər Tibbi Tərəfdaş Üçün",
      categoriesHighlight: "Xüsusi Üstünlüklər.",
      categoriesSub:
        "Kateqoriyanıza uyğun xüsusi səhifəni açaraq fayda və şərtlərlə tanış olun və dərhal qeydiyyatdan keçin.",
      openCategoryBtn: "Üstünlüklərə Bax və Müraciət Et",
      howEyebrow: "Sadə Qoşulma Prosesi",
      howTitle: "Müraciətdən",
      howHighlight: "ArkMed Concierge-də Yayımadək.",
      steps: [
        {
          num: "01",
          title: "Kateqoriya Seçin və Müraciət Edin",
          desc: "Fərdi Həkim, Klinika, Xəstəxana və ya Tibbi Təchizat Şirkəti kateqoriyasını seçin və rəsmi qeydiyyat formunu doldurun.",
        },
        {
          num: "02",
          title: "Super Admin Yoxlaması",
          desc: "ArkMED Super Admin məlumatlarınızı, sənədlərinizi və əməkdaşlıq şərtlərini yoxlayaraq müraciətinizi təsdiqləyir.",
        },
        {
          num: "03",
          title: "ArkMed Concierge-də Yayım",
          desc: "Təsdiqdən dərhal sonra profiliniz, QR kodunuz və Tərəfdaş Portalınız aktivləşir və qlobal müştərilər üçün görünür olur.",
        },
      ],
      formEyebrow: "Birbaşa Tərəfdaş Qeydiyyatı",
      formTitle: "ArkMed Network-ə Qoşulma Formu",
      formSub:
        "Aşağıdakı rəsmi tərəfdaş müraciət formunu doldurun. Bütün müraciətlər ArkMED Super Admin tərəfindən təsdiqləndikdən sonra ArkMed Concierge-də dərc olunur.",
      backToNetwork: "Bütün Kateqoriyalar",
      whyJoinEyebrow: "Kateqoriya Üstünlükləri",
      whyJoinTitle: "Niyə ArkMed Network-ə Qoşulmalısınız?",
      applyNowBtn: "Qeydiyyat Formuna Keç",
      categories: {
        doctors: {
          type: "doctor",
          slug: "doctors",
          badge: "Kateqoriya 01 · Fərdi Həkimlər",
          title: "Fərdi Həkimlər",
          headline: "Fərdi Həkim Kimi Qlobal",
          headlineHighlight: "Tibbi Nüfuzunuzu Yaradın.",
          subtitle:
            "Beynəlxalq pasiyentlər, təsdiqlənmiş onlayn reputasiya və peşəkar koordinasiya axtaran mütəxəssis həkimlər üçün xüsusi hazırlanıb.",
          ctaText: "Fərdi Həkim Kimi Müraciət Et",
          metrics: [
            { value: "Fərdi Link", label: "arkmed.az/concierge/adiniz" },
            { value: "Brendli QR", label: "Çap üçün ArkMed QR Kartı" },
            { value: "Yoxlanılmış", label: "Super-Admin Təsdiqli Sorğular" },
          ],
          benefits: [
            {
              title: "Şəxsi Linktree Profili və Brendli QR Kart",
              desc: "ArkMed Concierge-də öz fərdi profil səhifənizi və mərkəzində ArkMed loqosu olan yüksək keyfiyyətli QR kartınızı əldə edin.",
            },
            {
              title: "Keyfiyyətli Beynəlxalq Pasiyent Axını",
              desc: "Super Admin tərəfindən əvvəlcədən yoxlanılmış real pasiyent konsultasiya sorğuları qəbul edin.",
            },
            {
              title: "Şəxsi Tərəfdaş Portalı",
              desc: "İstənilən vaxt daxil olaraq bioqrafiya, prosedur siyahısı və fotolarınız üçün yeniləmə sorğusu göndərin.",
            },
            {
              title: "Təsdiqlənmiş Rəylər və Etibar",
              desc: "Pasiyent rəyləri, izləyicilər və bəyənmələrlə rəqəmsal etibarınızı gücləndirin.",
            },
            {
              title: "Şəffaf Komissiya və Müştəri Endirimi",
              desc: "ArkMed rəhbərliyi ilə razılaşdırılmış şəffaf əməkdaşlıq şərtləri əsasında işləyin.",
            },
            {
              title: "4 Dildə Qlobal Görünürlük",
              desc: "Profiliniz İngilis, Azərbaycan, Rus və Ərəb dillərində beynəlxalq müştərilərə təqdim olunur.",
            },
          ],
        },
        clinics: {
          type: "clinic",
          slug: "clinics",
          badge: "Kateqoriya 02 · Klinikalar və Tibb Mərkəzləri",
          title: "Klinikalar",
          headline: "Klinikanız Üçün Beynəlxalq",
          headlineHighlight: "Pasiyent Axınını Artırın.",
          subtitle:
            "Stomatologiya, IVF, saç əkimi, estetika, diaqnostika və ixtisaslaşmış klinikalar üçün ideal B2B tərəfdaşlıq.",
          ctaText: "Klinika Kimi Müraciət Et",
          metrics: [
            { value: "4 Dil", label: "EN · AZ · RU · AR Çıxış" },
            { value: "Qalereya", label: "Klinika və Sertifikat Təqdimatı" },
            { value: "Portal", label: "Klinika İdarəetmə Paneli" },
          ],
          benefits: [
            {
              title: "Hədəfli Tibbi Turizm Müraciətləri",
              desc: "ArkMed Concierge-də klinikaları və prosedurları aktiv axtaran müştərilərlə birbaşa görüşün.",
            },
            {
              title: "Klinika Qalereyası və Prosedurlar",
              desc: "Loqonuz, örtük şəkliniz, otaq fotolarınız, mütəxəssis sayınız və xidmətlərinizi vahid səhifədə göstərin.",
            },
            {
              title: "Super Admin Nəzarətli Sorğular",
              desc: "Bütün müraciətlər əvvəlcə ArkMed Super Admin tərəfindən yoxlanılıb klinikanıza yönləndirilir.",
            },
            {
              title: "Müştəri Sadiqliyi və Bonus Sistemi",
              desc: "Müştərilər klinikanızı izlədikcə və rəy yazdıqca xal qazanır, bu da üzvi görünürlüyünüzü artırır.",
            },
            {
              title: "Tərəfdaş Portalı və QR Kart",
              desc: "Resepşn və broşürlər üçün klinikanızın brendli QR kodunu yükləyin və profilinizi idarə edin.",
            },
            {
              title: "Öncədən Ödənişsiz Tərəfdaşlıq",
              desc: "Yalnız real nəticəyə əsaslanan şəffaf əməkdaşlıq modeli.",
            },
          ],
        },
        hospitals: {
          type: "hospital",
          slug: "hospitals",
          badge: "Kateqoriya 03 · Xəstəxanalar",
          title: "Xəstəxanalar",
          headline: "Xəstəxananızı Qlobal Müştərilərlə",
          headlineHighlight: "ArkMed Network-də Birləşdirin.",
          subtitle:
            "Çoxprofilli və JCI/ISO akkreditasiyalı xəstəxanalar, cərrahiyyə mərkəzləri və beynəlxalq pasiyent şöbələri üçün.",
          ctaText: "Xəstəxana Kimi Müraciət Et",
          metrics: [
            { value: "Çoxprofilli", label: "Çarpayı və Şöbə Təqdimatı" },
            { value: "JCI / ISO", label: "Akkreditasiya Nişanları" },
            { value: "IPD", label: "Beynəlxalq Pasiyent Axını" },
          ],
          benefits: [
            {
              title: "İnstitusional Profil Səhifəsi",
              desc: "Çarpayı sayı, həkim heyəti, JCI/ISO akkreditasiyaları və cərrahi imkanlarınızı peşəkar şəkildə təqdim edin.",
            },
            {
              title: "Beynəlxalq Pasiyent Şöbəsi (IPD) Dəstəyi",
              desc: "Super Admin tərəfindən yoxlanılmış tam pasiyent sorğularını strukturlaşdırılmış formada alın.",
            },
            {
              title: "Müqayisə Platformasında Ön Sıralar",
              desc: "Müştərilər ölkə, ixtisas və reytinq üzrə xəstəxanaları müqayisə edərkən fərqlənin.",
            },
            {
              title: "Korporativ Portal İdarəetməsi",
              desc: "Xəstəxana administratorları profil yeniləmələrini və rəy moderasiya sorğularını paneldən idarə edir.",
            },
            {
              title: "Rəsmi QR Kod və Paylaşım Linki",
              desc: "Beynəlxalq sərgilər və tərəfdaşlıqlar üçün xəstəxananızın xüsusi arkmed.az/concierge linkini paylaşın.",
            },
            {
              title: "Strateji Kommersiya Əməkdaşlığı",
              desc: "ArkMed rəhbərliyi ilə şəffaf korporativ komissiya və pasiyent üstünlüyü modeli.",
            },
          ],
        },
        suppliers: {
          type: "supply_company",
          slug: "suppliers",
          badge: "Kateqoriya 04 · Tibbi Avadanlıq və Təchizat",
          title: "Tibbi Təchizat Şirkətləri",
          headline: "Klinika və Xəstəxanalara Birbaşa",
          headlineHighlight: "Təchizat Həlləri Təqdim Edin.",
          subtitle:
            "Tibbi avadanlıq istehsalçıları, distribyutorlar, sərf materialları və laboratoriya texnologiyaları şirkətləri üçün.",
          ctaText: "Tibbi Təchizat Şirkəti Kimi Müraciət Et",
          metrics: [
            { value: "Birbaşa RFQ", label: "Profilinizdə Qiymət Formu" },
            { value: "PDF Kataloq", label: "CE / ISO Sənədləri" },
            { value: "B2B Bazar", label: "Klinika və Xəstəxana Şəbəkəsi" },
          ],
          benefits: [
            {
              title: "Profilinizdə Birbaşa Qiymət Sorğusu (RFQ) Formu",
              desc: "Təsdiqlənmiş təchizatçıların ArkMed Concierge profilində xəstəxanaların birbaşa qiymət istəməsi üçün RFQ formu aktivləşir.",
            },
            {
              title: "Yüklənə Bilən Kataloq və Sertifikatlar",
              desc: "CE, ISO 13485 sertifikatları, PDF məhsul kataloqu və şirkət təqdimatını birbaşa profilinizdə paylaşın.",
            },
            {
              title: "Təsdiqlənmiş Tibbi Təchizatçı Nişanı",
              desc: "Super Admin yoxlamasından sonra rəsmi 'Verified Medical Supplier' nişanı əldə edin.",
            },
            {
              title: "11 Məhsul Kateqoriyası üzrə Görünürlük",
              desc: "Azərbaycan və 14+ ölkənin tibb müəssisələri tərəfindən asanlıqla tapılın.",
            },
            {
              title: "Rəsmi Vebsayt və Korporativ Əlaqə",
              desc: "Profilinizdə rəsmi vebsaytınız, korporativ e-poçtunuz, məsul şəxs və sosial linklər göstərilir.",
            },
            {
              title: "Yoxlanılmış B2B Alıcı Sorğuları",
              desc: "Bütün RFQ sorğuları əvvəlcə ArkMed komandası tərəfindən yoxlanılır.",
            },
          ],
        },
      },
    },
  },

  /* ======================================================================== */
  /*  RUSSIAN (RU)                                                            */
  /* ======================================================================== */
  ru: {
    nav: {
      network: "ArkMed Network",
      concierge: "ArkMed Concierge",
      faq: "FAQ",
      clientAccount: "Кабинет клиента",
      partnerLogin: "Вход партнёра",
      mainHome: "Главная",
    },
    home: {
      concierge: {
        badge: "Для клиентов и пациентов · Клиентская платформа",
        title: "ArkMed",
        titleHighlight: "Concierge.",
        subtitle:
          "Единая платформа с проверенными врачами, клиниками, госпиталями и поставщиками медоборудования. Создайте аккаунт клиента, подписывайтесь на врачей, запрашивайте консультации и накапливайте бонусные баллы.",
        primaryCta: "Открыть ArkMed Concierge",
        secondaryCta: "Создать аккаунт клиента",
        highlights: [
          {
            title: "Проверенные партнёры",
            desc: "Врачи, клиники, госпитали и медпоставщики с реальными отзывами пациентов.",
          },
          {
            title: "Личный кабинет и бонусы",
            desc: "Получайте баллы за подписки, лайки, сохранения, отзывы и консультации и поднимайтесь в рейтинге.",
          },
          {
            title: "Консультации и запросы цен",
            desc: "Отправляйте заявки на консультации и RFQ под контролем медицинской службы ArkMED.",
          },
          {
            title: "Профили и QR-доступ",
            desc: "У каждого партнёра есть полноценная персональная страница с регалиями и быстрой записью.",
          },
        ],
        stats: [
          { value: "100%", label: "Проверка Super Admin" },
          { value: "+10 pts", label: "За консультацию" },
          { value: "24/7", label: "Доступ клиентов" },
        ],
      },
      network: {
        badge: "Для корпоративных и медицинских партнёров · B2B-платформа",
        title: "ArkMed",
        titleHighlight: "Network.",
        subtitle:
          "Создано исключительно для врачей, клиник, госпиталей и компаний медснабжения. Выберите категорию, изучите преимущества, подайте заявку на проверку Super Admin и выходите на аудиторию ArkMed Concierge.",
        primaryCta: "Перейти в ArkMed Network",
        secondaryCta: "Вход в портал партнёра",
        categoriesLabel: "Категории партнёров",
        learnMore: "Преимущества и заявка",
        categories: [
          {
            id: "doctors",
            href: "/network/doctors",
            title: "Индивидуальные врачи",
            tag: "Специалисты и хирурги",
            desc: "Персональный профиль, фирменный QR-код, международные пациенты и кабинет партнёра.",
          },
          {
            id: "clinics",
            href: "/network/clinics",
            title: "Клиники",
            tag: "Медицинские центры",
            desc: "Поток иностранных пациентов, витрина процедур, отзывы и многоязычное представление.",
          },
          {
            id: "hospitals",
            href: "/network/hospitals",
            title: "Госпитали",
            tag: "Многопрофильные центры",
            desc: "Институциональный профиль, отделения, аккредитации JCI/ISO и работа с IPD.",
          },
          {
            id: "suppliers",
            href: "/network/suppliers",
            title: "Компании медснабжения",
            tag: "Оборудование и поставки",
            desc: "Прямые RFQ-запросы от клиник, PDF-каталоги, сертификаты CE/ISO и B2B-охват.",
          },
        ],
      },
      faq: {
        eyebrow: "Частые вопросы",
        title: "Всё о платформах",
        titleHighlight: "Concierge и Network.",
        subtitle:
          "Ответы о работе клиентской платформы ArkMed Concierge и партнёрской экосистемы ArkMed Network.",
        items: [
          {
            cat: "ArkMed Concierge",
            q: "Что такое ArkMed Concierge и для кого он предназначен?",
            a: "ArkMed Concierge — это платформа исключительно для клиентов. Здесь представлены все одобренные врачи, клиники, госпитали и поставщики: вы можете создать аккаунт, оставлять отзывы, отправлять запросы на консультацию и получать бонусные баллы.",
          },
          {
            cat: "Бонусы",
            q: "Как работают аккаунт клиента, бонусы и рейтинг?",
            a: "После регистрации вы сразу получаете приветственные баллы и дополнительно зарабатываете за подписки (+5), лайки (+5), сохранения (+5), консультации (+10) и отзывы (+15).",
          },
          {
            cat: "ArkMed Network",
            q: "Что такое ArkMed Network и как стать партнёром?",
            a: "ArkMed Network предназначен для врачей, клиник, госпиталей и компаний медснабжения. Выберите категорию, изучите преимущества и отправьте заявку. После одобрения Super Admin ваш профиль автоматически появится в ArkMed Concierge.",
          },
          {
            cat: "Модерация",
            q: "Как проходит проверка и доступ в Портал партнёра?",
            a: "При подаче заявки вы задаёте данные для входа в /partner и подписываете соглашение. После одобрения Super Admin вы можете управлять профилем и скачать брендированный QR-код.",
          },
          {
            cat: "Конфиденциальность",
            q: "Защищены ли медицинские запросы клиентов?",
            a: "Да. Все заявки на консультации и RFQ сначала проверяются командой Super Admin ArkMED, прежде чем передаваться выбранному партнёру.",
          },
          {
            cat: "Контакты",
            q: "Как связаться с головным офисом ArkMED?",
            a: "Пишите на info@arkmed.az или звоните +994 50 212 48 90 (пр. Гейдара Алиева 118, Баку, Азербайджан).",
          },
        ],
      },
    },
    concierge: {
      brandSub: "Concierge",
      heroBadge: "ArkMed Concierge · Проверенные партнёры и бонусы клиентов",
      heroTitle: "Выбирайте проверенных партнёров в",
      heroTitleHighlight: "ArkMed Concierge.",
      heroSub:
        "Изучайте профили одобренных врачей, клиник, госпиталей и медпоставщиков. Создайте аккаунт клиента, чтобы подписываться, сохранять, запрашивать консультации и получать бонусы.",
      createAccountBtn: "Создать аккаунт клиента",
      myAccountBtn: "Мой кабинет клиента",
      backToConcierge: "ArkMed Concierge",
      partnerCtaBadge: "Для врачей, клиник, госпиталей и поставщиков",
      partnerCtaTitle: "Хотите стать партнёром ArkMed?",
      partnerCtaSub:
        "Изучите преимущества партнёрства для индивидуальных врачей, клиник, госпиталей и компаний медснабжения и подайте заявку через ArkMed Network.",
      partnerCtaBtn: "Подать заявку в ArkMed Network",
    },
    networkHub: {
      brandSub: "Сеть партнёров",
      heroBadge: "ArkMed Network · Экосистема медицинских и корпоративных партнёров",
      heroTitle: "Развивайте практику и клинику вместе с",
      heroTitleHighlight: "ArkMed Network.",
      heroSub:
        "Платформа исключительно для партнёров. Выберите вашу категорию, изучите преимущества и подайте заявку — после одобрения Super Admin вы будете опубликованы в ArkMed Concierge.",
      jumpToForm: "Подать заявку партнёра",
      partnerPortal: "Вход в портал партнёра",
      categoriesEyebrow: "Выберите категорию партнёра",
      categoriesTitle: "Специальные условия для каждого",
      categoriesHighlight: "медицинского партнёра.",
      categoriesSub:
        "Откройте страницу вашей категории, чтобы ознакомиться с выгодами и заполнить форму регистрации.",
      openCategoryBtn: "Узнать выгоды и подать заявку",
      howEyebrow: "Процесс подключения",
      howTitle: "От заявки до",
      howHighlight: "публикации в ArkMed Concierge.",
      steps: [
        {
          num: "01",
          title: "Выберите категорию и заполните форму",
          desc: "Укажите категорию (врач, клиника, госпиталь или поставщик) и отправьте данные профиля и документы.",
        },
        {
          num: "02",
          title: "Проверка Super Admin",
          desc: "Команда ArkMED проверяет лицензии, согласует условия партнёрства и подтверждает заявку.",
        },
        {
          num: "03",
          title: "Публикация в ArkMed Concierge",
          desc: "Ваш профиль, QR-код и личный Портал партнёра становятся активными для клиентов по всему миру.",
        },
      ],
      formEyebrow: "Регистрация партнёра",
      formTitle: "Заявка на вступление в ArkMed Network",
      formSub:
        "Заполните официальную форму ниже. После утверждения Super Admin ваш профиль автоматически добавляется в ArkMed Concierge.",
      backToNetwork: "Все категории партнёров",
      whyJoinEyebrow: "Преимущества категории",
      whyJoinTitle: "Почему стоит выбрать ArkMed Network?",
      applyNowBtn: "Перейти к форме заявки",
      categories: {
        doctors: {
          type: "doctor",
          slug: "doctors",
          badge: "Категория 01 · Индивидуальные врачи",
          title: "Индивидуальные врачи",
          headline: "Постройте международную практику как",
          headlineHighlight: "индивидуальный врач.",
          subtitle:
            "Для сертифицированных специалистов и хирургов, стремящихся к потоку иностранных пациентов и сильной цифровой репутации.",
          ctaText: "Подать заявку как врач",
          metrics: [
            { value: "Свой URL", label: "arkmed.az/concierge/вашеимя" },
            { value: "QR-карта", label: "Фирменный QR-код ArkMed" },
            { value: "Проверено", label: "Заявки через Super Admin" },
          ],
          benefits: [
            { title: "Персональная страница и QR-карта", desc: "Собственный профиль в ArkMed Concierge и скачиваемая QR-карточка с логотипом ArkMed и вашим именем." },
            { title: "Проверенные запросы пациентов", desc: "Все заявки на консультацию предварительно проходят проверку Super Admin." },
            { title: "Портал партнёра", desc: "Удобное управление профилем, процедурами, фото и модерацией отзывов." },
            { title: "Доверие и отзывы", desc: "Собирайте подтверждённые отзывы, подписчиков и лайки клиентов." },
            { title: "Прозрачные условия", desc: "Понятная модель комиссии и клиентской скидки, согласованная с ArkMed." },
            { title: "4 языка без лишних затрат", desc: "Доступность вашего профиля на английском, азербайджанском, русском и арабском языках." },
          ],
        },
        clinics: {
          type: "clinic",
          slug: "clinics",
          badge: "Категория 02 · Клиники и медцентры",
          title: "Клиники",
          headline: "Увеличьте международный поток пациентов в",
          headlineHighlight: "вашу клинику.",
          subtitle:
            "Для стоматологий, ЭКО-центров, клиник пересадки волос, эстетики и диагностических центров.",
          ctaText: "Подать заявку от клиники",
          metrics: [
            { value: "4 языка", label: "EN · AZ · RU · AR" },
            { value: "Галерея", label: "Фото клиники и сертификаты" },
            { value: "Портал", label: "Кабинет управления клиникой" },
          ],
          benefits: [
            { title: "Целевые обращения пациентов", desc: "Получайте заявки от клиентов, активно выбирающих клиники в ArkMed Concierge." },
            { title: "Полная витрина клиники", desc: "Логотип, фото отделений, число специалистов и перечень процедур на одной странице." },
            { title: "Модерация заявок Super Admin", desc: "К вам поступают только проверенные и релевантные обращения." },
            { title: "Вовлечённость через бонусы", desc: "Клиенты получают баллы за подписку и отзывы о вашей клинике." },
            { title: "Фирменный QR-код для ресепшена", desc: "Скачивайте готовую QR-карточку клиники прямо в Портале партнёра." },
            { title: "Без авансовых платежей", desc: "Прозрачная модель партнёрства, привязанная к реальным пациентам." },
          ],
        },
        hospitals: {
          type: "hospital",
          slug: "hospitals",
          badge: "Категория 03 · Госпитали",
          title: "Госпитали",
          headline: "Откройте ваш госпиталь миру через",
          headlineHighlight: "ArkMed Network.",
          subtitle:
            "Для многопрофильных госпиталей с аккредитацией JCI/ISO, стационарами и международными отделами (IPD).",
          ctaText: "Подать заявку от госпиталя",
          metrics: [
            { value: "Стационар", label: "Койки и отделения" },
            { value: "JCI / ISO", label: "Знаки аккредитации" },
            { value: "IPD", label: "Поток иностранных пациентов" },
          ],
          benefits: [
            { title: "Институциональный профиль", desc: "Демонстрируйте коечный фонд, штат врачей, аккредитации и ключевые центры компетенций." },
            { title: "Интеграция с отделом IPD", desc: "Структурированные обращения, предварительно проверенные администрацией ArkMed." },
            { title: "Сравнение клиник", desc: "Выделяйтесь при сравнении госпиталей по странам, языкам и рейтингу." },
            { title: "Контроль обновлений", desc: "Корпоративный доступ в Портал партнёра с подтверждением изменений." },
            { title: "QR-код и прямая ссылка", desc: "Используйте единую ссылку госпиталя на международных выставках и переговорах." },
            { title: "Гибкие коммерческие условия", desc: "Индивидуальные условия партнёрства под контролем Super Admin." },
          ],
        },
        suppliers: {
          type: "supply_company",
          slug: "suppliers",
          badge: "Категория 04 · Медоборудование и поставки",
          title: "Компании медснабжения",
          headline: "Поставляйте оборудование клиникам через",
          headlineHighlight: "ArkMed Network.",
          subtitle:
            "Для производителей, дистрибьюторов медоборудования, расходных материалов и лабораторных систем.",
          ctaText: "Подать заявку как поставщик",
          metrics: [
            { value: "Прямой RFQ", label: "Форма запроса цены в профиле" },
            { value: "PDF-каталоги", label: "CE / ISO сертификаты" },
            { value: "B2B-сеть", label: "Доступ к клиникам и госпиталям" },
          ],
          benefits: [
            { title: "Встроенная форма RFQ в профиле", desc: "Клиники и госпитали отправляют запросы цен напрямую со страницы вашей компании." },
            { title: "Каталоги PDF и сертификаты", desc: "Публикуйте CE, ISO 13485, презентацию компании и список мировых брендов." },
            { title: "Статус проверенного поставщика", desc: "Значок 'Verified Medical Supplier' после проверки Super Admin." },
            { title: "Охват по 11 категориям товаров", desc: "Удобный поиск вашей продукции медицинскими учреждениями региона." },
            { title: "Официальный сайт и контакты", desc: "Прямое отображение сайта, корпоративной почты и контактного лица." },
            { title: "Проверенные B2B-заявки", desc: "Все входящие RFQ модерируются командой ArkMed." },
          ],
        },
      },
    },
  },

  /* ======================================================================== */
  /*  ARABIC (AR)                                                             */
  /* ======================================================================== */
  ar: {
    nav: {
      network: "ArkMed Network",
      concierge: "ArkMed Concierge",
      faq: "الأسئلة",
      clientAccount: "حساب العميل",
      partnerLogin: "دخول الشركاء",
      mainHome: "الرئيسية",
    },
    home: {
      concierge: {
        badge: "للمرضى والعملاء · منصة العملاء الحصرية",
        title: "ArkMed",
        titleHighlight: "Concierge.",
        subtitle:
          "بوابتك الشخصية إلى الأطباء المعتمدين والعيادات والمستشفيات وشركات التوريد الطبي. أنشئ حساب العميل الخاص بك، تابع المختصين، اطلب الاستشارات واجمع نقاط المكافآت مع كل تفاعل.",
        primaryCta: "افتح ArkMed Concierge",
        secondaryCta: "إنشاء حساب عميل",
        highlights: [
          {
            title: "دليل الشركاء الموثقين",
            desc: "تصفح الأطباء والعيادات والمستشفيات والموردين المعتمدين مع تقييمات حقيقية.",
          },
          {
            title: "حساب العميل ونقاط المكافآت",
            desc: "اكسب نقاطاً عند المتابعة والإعجاب والحفظ والتقييم وطلب الاستشارات وتصدر لوحة المتصدرين.",
          },
          {
            title: "استشارات وعروض أسعار مباشرة",
            desc: "أرسل طلبات الاستشارة وعروض الأسعار تحت إشراف ومراجعة إدارة ArkMED.",
          },
          {
            title: "ملفات تعريفية ورمز QR",
            desc: "لكل شريك معتمد صفحة مخصصة بكامل المؤهلات والحجز السريع.",
          },
        ],
        stats: [
          { value: "100%", label: "معتمد من الإدارة" },
          { value: "+10 نقاط", label: "لكل استشارة" },
          { value: "24/7", label: "وصول دائم للعملاء" },
        ],
      },
      network: {
        badge: "للشركاء والمؤسسات الطبية · بوابة الشراكات B2B",
        title: "ArkMed",
        titleHighlight: "Network.",
        subtitle:
          "مصممة حصرياً لمقدمي الرعاية الصحية والمؤسسات الطبية. اختر فئة شراكتك، استكشف المزايا المخصصة، قدّم طلب التسجيل للإدارة العليا، وانطلق مباشرة على منصة ArkMed Concierge.",
        primaryCta: "استكشف ArkMed Network",
        secondaryCta: "دخول بوابة الشركاء",
        categoriesLabel: "فئات الشركاء",
        learnMore: "استعرض المزايا والتسجيل",
        categories: [
          {
            id: "doctors",
            href: "/network/doctors",
            title: "الأطباء الأفراد",
            tag: "أخصائيون وجراحون",
            desc: "ملف شخصي مخصص، بطاقة QR بعلامة ArkMed، إحالات مرضى دوليين وبوابة شركاء.",
          },
          {
            id: "clinics",
            href: "/network/clinics",
            title: "العيادات والمراكز",
            tag: "عيادات تخصصية",
            desc: "تدفق مرضى دوليين، معرض للعيادة والإجراءات، تقييمات موثقة وظهور متعدد اللغات.",
          },
          {
            id: "hospitals",
            href: "/network/hospitals",
            title: "المستشفيات",
            tag: "مستشفيات متعددة التخصصات",
            desc: "حضور مؤسسي، عرض الأسرّة والأقسام، اعتمادات JCI/ISO وتنسيق المرضى الدوليين.",
          },
          {
            id: "suppliers",
            href: "/network/suppliers",
            title: "شركات التوريد الطبي",
            tag: "معدات ومستلزمات",
            desc: "طلبات عروض أسعار RFQ مباشرة، كتالوجات PDF، شهادات CE/ISO وتواصل B2B.",
          },
        ],
      },
      faq: {
        eyebrow: "الأسئلة الشائعة",
        title: "كل ما تحتاج معرفته عن",
        titleHighlight: "Concierge وNetwork.",
        subtitle:
          "إجابات واضحة حول استخدام العملاء لمنصة ArkMed Concierge وانضمام الشركاء إلى ArkMed Network.",
        items: [
          {
            cat: "ArkMed Concierge",
            q: "ما هي منصة ArkMed Concierge ولمن صُممت؟",
            a: "ArkMed Concierge هي منصتنا الحصرية للعملاء والمرضى، حيث تضم جميع الأطباء والعيادات والمستشفيات وشركات التوريد المعتمدين، وتتيح إنشاء حساب عميل وكسب النقاط وطلب الاستشارات.",
          },
          {
            cat: "المكافآت",
            q: "كيف يعمل حساب العميل ونقاط المكافآت ولوحة المتصدرين؟",
            a: "تحصل على نقاط ترحيبية فور التسجيل، وتكسب نقاطاً إضافية عند المتابعة (+5)، الإعجاب (+5)، الحفظ (+5)، طلب الاستشارة (+10)، ونشر تقييم (+15).",
          },
          {
            cat: "ArkMed Network",
            q: "ما هي منصة ArkMed Network وكيف ينضم الشركاء؟",
            a: "ArkMed Network مخصصة حصرياً للأطباء الأفراد والعيادات والمستشفيات وشركات التوريد الطبي. اختر فئتك وراجع المزايا واملأ نموذج الطلب؛ وبمجرد موافقة الإدارة العليا يُنشر ملفك تلقائياً في ArkMed Concierge.",
          },
          {
            cat: "الاعتماد",
            q: "كيف تعمل مراجعة الإدارة العليا وبوابة الشركاء؟",
            a: "أثناء التسجيل تنشئ بيانات دخول بوابة الشركاء وتوقّع الاتفاقية. بعد الموافقة يمكنك الدخول عبر /partner لتحديث ملفك وتحميل بطاقة QR الخاصة بك.",
          },
          {
            cat: "الخصوصية",
            q: "هل طلبات الاستشارة والبيانات الطبية سرية؟",
            a: "نعم، تتم مراجعة كل طلب استشارة أو عرض سعر أولاً عبر فريق الإدارة العليا في ArkMED قبل توجيهه للشريك المختار.",
          },
          {
            cat: "التواصل",
            q: "كيف أتواصل مع المقر الرئيسي لـ ArkMED؟",
            a: "عبر البريد الإلكتروني info@arkmed.az أو الهاتف +994 50 212 48 90 (باكو، أذربيجان).",
          },
        ],
      },
    },
    concierge: {
      brandSub: "Concierge",
      heroBadge: "ArkMed Concierge · الشركاء المعتمدون ومكافآت العملاء",
      heroTitle: "استكشف الشركاء المعتمدين في",
      heroTitleHighlight: "ArkMed Concierge.",
      heroSub:
        "تصفح الأطباء والعيادات والمستشفيات وشركات التوريد المعتمدة من الإدارة العليا. أنشئ حسابك كعميل للمتابعة والحفظ وطلب الاستشارات وكسب نقاط المكافآت.",
      createAccountBtn: "إنشاء حساب عميل",
      myAccountBtn: "ملفي الشخصي",
      backToConcierge: "ArkMed Concierge",
      partnerCtaBadge: "للأطباء والعيادات والمستشفيات وشركات التوريد",
      partnerCtaTitle: "هل ترغب في أن تصبح شريكاً لـ ArkMed؟",
      partnerCtaSub:
        "استكشف مزايا الشراكة للأطباء الأفراد والعيادات والمستشفيات وشركات التوريد الطبي، وقدّم طلب الانضمام الرسمي عبر ArkMed Network.",
      partnerCtaBtn: "قدّم عبر ArkMed Network",
    },
    networkHub: {
      brandSub: "شبكة الشركاء",
      heroBadge: "ArkMed Network · منظومة الشركاء الطبيين والمؤسسات",
      heroTitle: "طوّر عيادتك ومؤسستك الطبية عبر",
      heroTitleHighlight: "ArkMed Network.",
      heroSub:
        "منصة مخصصة حصرياً للشركاء. اختر فئة شراكتك للاطلاع على المزايا المخصصة وتقديم طلب الانضمام ليتم نشر ملفك في ArkMed Concierge بعد اعتماد الإدارة العليا.",
      jumpToForm: "قدّم كشريك الآن",
      partnerPortal: "دخول بوابة الشركاء",
      categoriesEyebrow: "اختر فئة الشراكة",
      categoriesTitle: "مزايا مخصصة لكل",
      categoriesHighlight: "شريك رعاية صحية.",
      categoriesSub:
        "افتح الصفحة المخصصة لفئتك لاستعراض المزايا وتعبئة نموذج التسجيل.",
      openCategoryBtn: "استعرض المزايا وقدّم الطلب",
      howEyebrow: "انضمام سلس",
      howTitle: "من تقديم الطلب إلى",
      howHighlight: "النشر على ArkMed Concierge.",
      steps: [
        {
          num: "01",
          title: "اختر الفئة وقدّم الطلب",
          desc: "اختر طبيباً فردياً أو عيادة أو مستشفى أو شركة توريد طبي وأكمل نموذج التسجيل.",
        },
        {
          num: "02",
          title: "مراجعة الإدارة العليا",
          desc: "يقوم فريق ArkMED بالتحقق من الاعتمادات وتأكيد شروط الشراكة والموافقة على الطلب.",
        },
        {
          num: "03",
          title: "النشر المباشر في ArkMed Concierge",
          desc: "يُفعّل ملفك المخصص ورمز QR وبوابة الشركاء تلقائياً أمام العملاء حول العالم.",
        },
      ],
      formEyebrow: "تسجيل الشركاء المباشر",
      formTitle: "نموذج الانضمام إلى ArkMed Network",
      formSub:
        "أكمل نموذج التسجيل الرسمي أدناه. تُراجع جميع الطلبات عبر الإدارة العليا قبل نشرها على ArkMed Concierge.",
      backToNetwork: "جميع فئات الشركاء",
      whyJoinEyebrow: "مزايا الفئة",
      whyJoinTitle: "لماذا تنضم إلى ArkMed Network؟",
      applyNowBtn: "الانتقال إلى نموذج التسجيل",
      categories: {
        doctors: {
          type: "doctor",
          slug: "doctors",
          badge: "الفئة 01 · الأطباء الأفراد",
          title: "الأطباء الأفراد",
          headline: "ابنِ حضورك الطبي العالمي كـ",
          headlineHighlight: "طبيب فردي معتمد.",
          subtitle:
            "مصممة للأطباء والجراحين المختصين الباحثين عن مرضى دوليين وسمعة رقمية موثوقة وتنسيق احترافي.",
          ctaText: "قدّم كطبيب فردي",
          metrics: [
            { value: "رابط خاص", label: "arkmed.az/concierge/اسمك" },
            { value: "بطاقة QR", label: "رمز QR بعلامة ArkMed" },
            { value: "طلبات موثقة", label: "بموافقة الإدارة العليا" },
          ],
          benefits: [
            { title: "صفحة شخصية وبطاقة QR احترافية", desc: "احصل على ملفك المخصص في ArkMed Concierge وبطاقة QR قابلة للتحميل بشعار ArkMed واسمك." },
            { title: "إحالات مرضى دوليين مؤهلين", desc: "تصل طلبات الاستشارة بعد مراجعة الإدارة العليا لضمان الجدية والجودة." },
            { title: "بوابة شركاء خاصة بك", desc: "أدِر تحديثات ملفك وصورك ومراجعات المرضى بسهولة." },
            { title: "تقييمات موثقة وثقة أعلى", desc: "اجمع تقييمات حقيقية ومتابعين وإعجابات داخل المنصة." },
            { title: "شروط شفافة وواضحة", desc: "اتفاقية عمولة وخصم عملاء واضحة بالتنسيق مع إدارة ArkMed." },
            { title: "ظهور بـ 4 لغات", desc: "عرض ملفك بالإنجليزية والأذربيجانية والروسية والعربية." },
          ],
        },
        clinics: {
          type: "clinic",
          slug: "clinics",
          badge: "الفئة 02 · العيادات والمراكز الطبية",
          title: "العيادات والمراكز",
          headline: "ضاعف تدفق المرضى الدوليين إلى",
          headlineHighlight: "عيادتك الطبية.",
          subtitle:
            "مثالية لعيادات الأسنان والخصوبة وزراعة الشعر والتجميل والتشخيص والمراكز التخصصية.",
          ctaText: "قدّم كعيادة طبية",
          metrics: [
            { value: "4 لغات", label: "EN · AZ · RU · AR" },
            { value: "معرض صور", label: "صور العيادة والاعتمادات" },
            { value: "لوحة تحكم", label: "بوابة شركاء للعيادة" },
          ],
          benefits: [
            { title: "استفسارات مرضى جاهزين للعلاج", desc: "تواصل مع عملاء يقارنون الإجراءات والعيادات بنشاط على ArkMed Concierge." },
            { title: "عرض متكامل للعيادة والإجراءات", desc: "اعرض شعارك وصور المرافق وعدد المختصين وكامل الخدمات في صفحة واحدة." },
            { title: "فحص الطلبات عبر الإدارة العليا", desc: "تصل الاستشارات بعد التأكد من صحتها واكتمال بياناتها." },
            { title: "نظام ولاء ومكافآت للعملاء", desc: "يكسب العملاء نقاطاً عند متابعة عيادتك وحفظها وتقييمها." },
            { title: "رمز QR رسمي للاستقبال", desc: "حمّل بطاقة QR الخاصة بعيادتك من بوابة الشركاء." },
            { title: "بدون رسوم إدراج مسبقة", desc: "نموذج شراكة شفاف يعتمد على النتائج الفعلية." },
          ],
        },
        hospitals: {
          type: "hospital",
          slug: "hospitals",
          badge: "الفئة 03 · المستشفيات",
          title: "المستشفيات",
          headline: "اربط مستشفاك بالعملاء العالميين عبر",
          headlineHighlight: "ArkMed Network.",
          subtitle:
            "للمستشفيات متعددة التخصصات المعتمدة دولياً (JCI/ISO) وأقسام المرضى الدوليين.",
          ctaText: "قدّم كمستشفى",
          metrics: [
            { value: "متعدد الأقسام", label: "عرض الأسرّة والأقسام" },
            { value: "JCI / ISO", label: "شارات الاعتماد الدولي" },
            { value: "قسم IPD", label: "توجيه منظم للمرضى" },
          ],
          benefits: [
            { title: "حضور مؤسسي قوي في ArkMed Concierge", desc: "أبرز عدد الأسرّة والأطباء والاعتمادات الدولية والأجنحة الجراحية." },
            { title: "توجيه منظم لقسم المرضى الدوليين", desc: "استلم ملفات استشارات مكتملة ومعتمدة من الإدارة العليا." },
            { title: "التميّز في المقارنات", desc: "تصدّر خيارات العملاء عند مقارنة المستشفيات حسب التخصص والدولة والتقييم." },
            { title: "إدارة مؤسسية عبر بوابة الشركاء", desc: "تحكم كامل بالتحديثات ومراجعة التقييمات بالتنسيق مع الإدارة." },
            { title: "رابط ورمز QR للمؤتمرات الدولية", desc: "شارك رابط المستشفى الرسمي بسهولة في المعارض والشراكات." },
            { title: "شراكة تجارية استراتيجية", desc: "شروط شفافة وموثقة داخل نظام ArkMed." },
          ],
        },
        suppliers: {
          type: "supply_company",
          slug: "suppliers",
          badge: "الفئة 04 · المعدات والتوريد الطبي",
          title: "شركات التوريد الطبي",
          headline: "زوّد العيادات والمستشفيات عبر",
          headlineHighlight: "ArkMed Network.",
          subtitle:
            "لمصنّعي وموزعي المعدات الطبية والمستهلكات وأجهزة المختبرات والتشخيص.",
          ctaText: "قدّم كشركة توريد طبي",
          metrics: [
            { value: "RFQ مباشر", label: "نموذج عرض سعر في ملفك" },
            { value: "كتالوج PDF", label: "شهادات CE / ISO" },
            { value: "سوق B2B", label: "شبكة العيادات والمستشفيات" },
          ],
          benefits: [
            { title: "نموذج طلب عرض سعر (RFQ) مدمج", desc: "يحصل المورد المعتمد على نموذج RFQ مباشر في ملفه على ArkMed Concierge." },
            { title: "كتالوجات وشهادات قابلة للتحميل", desc: "اعرض شهادات CE وISO 13485 وكتالوج المنتجات والعلامات العالمية." },
            { title: "شارة المورد الطبي المعتمد", desc: "اعتماد رسمي بعد مراجعة الإدارة العليا للوثائق." },
            { title: "ظهور عبر 11 فئة منتجات", desc: "وصول مباشر للمستشفيات والعيادات في أذربيجان و14+ دولة." },
            { title: "عرض الموقع الرسمي وبيانات التواصل", desc: "إظهار الموقع الإلكتروني والبريد المؤسسي ومسؤول التواصل." },
            { title: "طلبات B2B موثقة", desc: "تتم مراجعة كل طلب RFQ عبر إدارة ArkMed قبل تحويله لشركتك." },
          ],
        },
      },
    },
  },
};

export function getPlatformCopy(lang = "en") {
  return PLATFORM_COPY[lang] || PLATFORM_COPY.en;
}

