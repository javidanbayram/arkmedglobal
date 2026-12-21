/* -------------------------------------------------------------------------- */
/*  ArkMED Medical Tourism Services Catalog (11 Services in Exact Order)      */
/*  Supports EN (primary), AZ, RU, AR                                         */
/* -------------------------------------------------------------------------- */

export const MEDICAL_SERVICES = [
  {
    slug: "ivf-fertility",
    order: 1,
    icon: "Baby",
    accent: "from-rose-500/20 to-sea-500/20",
    duration: "12–16 days",
    destinations: ["Baku", "Istanbul", "Dubai"],
    partnerClinics: [
      {
        name: "Baku Reproductive Excellence Center",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "ESHRE Standards · ISO 9001",
        networkSlug: "caspianmedical",
      },
      {
        name: "Emirates Fertility & IVF Excellence",
        city: "Dubai",
        country: "UAE",
        accreditation: "CAP Accredited Lab · DHA",
        networkSlug: "emiratesivf",
      },
    ],
    i18n: {
      en: {
        title: "IVF & Fertility Treatment",
        shortDesc:
          "Advanced reproductive medicine, ICSI, PGT-A genetic screening, and compassionate embryology care.",
        overview:
          "ArkMED coordinates personalized fertility programs with leading embryology laboratories in Azerbaijan and international partner hubs. Every cycle is managed discreetly with multilingual coordination, transparent package pricing, and dedicated clinical follow-up.",
        procedures: [
          "In Vitro Fertilization (IVF) & ICSI",
          "Pre-implantation Genetic Testing (PGT-A / PGT-M)",
          "Oocyte & Embryo Cryopreservation (Freezing)",
          "Time-Lapse EmbryoScope Monitoring",
          "Male Fertility Diagnostics & Micro-TESE",
          "Recurrent Implantation Failure Evaluation",
        ],
        process: [
          {
            step: "01",
            title: "Confidential Hormone & History Review",
            desc: "Share AMH, ultrasound, and partner lab results securely for specialist board evaluation.",
          },
          {
            step: "02",
            title: "Telemedicine Consultation & Protocol Design",
            desc: "Meet your reproductive endocrinologist online to finalize your stimulation protocol.",
          },
          {
            step: "03",
            title: "Arrival, Monitoring & Egg Retrieval",
            desc: "Seamless airport transfer, hotel coordination, ultrasound tracking, and gentle retrieval.",
          },
          {
            step: "04",
            title: "Embryology Lab & Transfer",
            desc: "Blastocyst culture, optional genetic screening, and ultrasound-guided embryo transfer.",
          },
          {
            step: "05",
            title: "Post-Transfer Support & Home Follow-up",
            desc: "Beta-hCG tracking and continuous remote guidance once you return home.",
          },
        ],
      },
      az: {
        title: "EKM (IVF) və Sonsuzluq Müalicəsi",
        shortDesc:
          "Müasir reproduktiv tibb, ICSI, PGT-A genetik müayinə və həssas embriologiya xidmətləri.",
        overview:
          "ArkMED Azərbaycan və beynəlxalq tərəfdaş klinikalardakı aparıcı embriologiya laboratoriyaları ilə fərdi sonsuzluq müalicə proqramlarını koordinasiya edir. Hər mərhələ tam məxfilik, şəffaf qiymət və çoxdilli dəstək ilə idarə olunur.",
        procedures: [
          "Ekstrakorporal Mayalanma (IVF) və ICSI",
          "İmplantasiya öncəsi genetik test (PGT-A / PGT-M)",
          "Yumurta hüceyrəsi və embrion dondurulması",
          "Time-Lapse EmbryoScope monitorinqi",
          "Kişi sonsuzluğu diaqnostikası və Micro-TESE",
          "Təkrarlanan uğursuz implantasiya araşdırılması",
        ],
        process: [
          {
            step: "01",
            title: "Məxfi Tibbi Sənəd Təhlili",
            desc: "AMH, USM və laboratoriya nəticələriniz mütəxəssislər tərəfindən qiymətləndirilir.",
          },
          {
            step: "02",
            title: "Onlayn Həkim Konsultasiyası",
            desc: "Reproduktiv mütəxəssislə fərdi stimulyasiya planı təsdiqlənir.",
          },
          {
            step: "03",
            title: "Gəliş, İzləmə və Punksiyalar",
            desc: "Transfer, otel yerləşdirməsi və klinik nəzarət tam təşkil olunur.",
          },
          {
            step: "04",
            title: "Embriologiya və Transfer",
            desc: "Blastosist yetişdirilməsi, istəyə bağlı genetik test və embrion transferi.",
          },
          {
            step: "05",
            title: "Müalicədən Sonrakı Dəstək",
            desc: "Vətənə qayıtdıqdan sonra daimi onlayn həkim nəzarəti.",
          },
        ],
      },
      ru: {
        title: "ЭКО и лечение бесплодия",
        shortDesc:
          "Современная репродуктивная медицина, ИКСИ, генетический скрининг PGT-A и эмбриология.",
        overview:
          "ArkMED организует индивидуальные программы лечения бесплодия в ведущих эмбриологических центрах Азербайджана и зарубежных клиниках-партнёрах с полной конфиденциальностью и прозрачной стоимостью.",
        procedures: [
          "Экстракорпоральное оплодотворение (ЭКО) и ИКСИ",
          "Преимплантационное генетическое тестирование (PGT-A / PGT-M)",
          "Криоконсервация яйцеклеток и эмбрионов",
          "Наблюдение в системе Time-Lapse EmbryoScope",
          "Диагностика мужского бесплодия и Micro-TESE",
          "Комплексная диагностика неудачных имплантаций",
        ],
        process: [
          {
            step: "01",
            title: "Анализ медицинских документов",
            desc: "Репродуктологи оценивают анализы АМГ, УЗИ и историю лечения.",
          },
          {
            step: "02",
            title: "Телемедицина и протокол",
            desc: "Онлайн-консультация с врачом и утверждение индивидуального плана.",
          },
          {
            step: "03",
            title: "Приезд, мониторинг и пункция",
            desc: "Встреча, отель, регулярное УЗИ-наблюдение и бережный забор ооцитов.",
          },
          {
            step: "04",
            title: "Эмбриология и перенос",
            desc: "Культивирование бластоцист, ПГТ и перенос эмбриона под УЗ-контролем.",
          },
          {
            step: "05",
            title: "Сопровождение после возвращения",
            desc: "Контроль анализов ХГЧ и дистанционная поддержка врача.",
          },
        ],
      },
      ar: {
        title: "علاج الخصوبة وأطفال الأنابيب (IVF)",
        shortDesc:
          "الطب الإنجابي المتقدم، الحقن المجهري ICSI، الفحص الوراثي PGT-A ورعاية مختبرات الأجنة.",
        overview:
          "تنسّق ArkMED برامج خصوبة مخصصة مع أبرز مختبرات الأجنة في أذربيجان والمراكز الشريكة الدولية، بسرية تامة وأسعار شفافة ودعم متعدد اللغات.",
        procedures: [
          "أطفال الأنابيب (IVF) والحقن المجهري (ICSI)",
          "الفحص الوراثي للأجنة قبل الزراعة (PGT-A / PGT-M)",
          "تجميد البويضات والأجنة",
          "مراقبة الأجنة بتقنية EmbryoScope",
          "تشخيص خصوبة الذكور وعمليات Micro-TESE",
          "تقييم حالات فشل الانغراس المتكرر",
        ],
        process: [
          {
            step: "01",
            title: "تقييم التقارير والفحوصات بسرية",
            desc: "مراجعة تحاليل الهرمونات والأشعة من قبل أخصائيي الخصوبة.",
          },
          {
            step: "02",
            title: "استشارة عن بُعد وخطة العلاج",
            desc: "لقاء عبر الإنترنت مع الطبيب لتحديد بروتوكول التنشيط.",
          },
          {
            step: "03",
            title: "الوصول والمتابعة وسحب البويضات",
            desc: "تنسيق السفر والفندق والمتابعة الطبية الدقيقة في العيادة.",
          },
          {
            step: "04",
            title: "مختبر الأجنة وإرجاع الأجنة",
            desc: "رعاية الأجنة والفحص الوراثي وإرجاع الجنين بدقة.",
          },
          {
            step: "05",
            title: "المتابعة بعد العودة",
            desc: "متابعة نتائج الحمل وتواصل طبي مستمر بعد العودة للوطن.",
          },
        ],
      },
    },
  },
  {
    slug: "dentistry",
    order: 2,
    icon: "Smile",
    accent: "from-sky-500/20 to-sea-500/20",
    duration: "4–7 days",
    destinations: ["Baku", "Istanbul"],
    partnerClinics: [
      {
        name: "Bosphorus Smile & Aesthetic Clinic",
        city: "Istanbul",
        country: "Türkiye",
        accreditation: "ISO 13485 · Straumann Platinum",
        networkSlug: "bosphorussmile",
      },
      {
        name: "Caspian International Medical Center",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "JCI Accredited · Digital CAD/CAM Lab",
        networkSlug: "caspianmedical",
      },
    ],
    i18n: {
      en: {
        title: "Dentistry",
        shortDesc:
          "Digital smile design, titanium dental implants, All-on-4/6 restorations, and CAD/CAM zirconia veneers.",
        overview:
          "Restore function and aesthetics in days with digital CBCT 3D planning, Swiss/German implant systems, and in-house CAD/CAM dental laboratories coordinated by ArkMED.",
        procedures: [
          "Dental Implants (Straumann, Nobel Biocare, MegaGen)",
          "All-on-4 & All-on-6 Full-Arch Restorations",
          "CAD/CAM Zirconia Crowns & E-Max Veneers",
          "Digital Hollywood Smile Design",
          "Microscopic Endodontics & Periodontal Surgery",
          "Sedation Dentistry for Nervous Patients",
        ],
        process: [
          {
            step: "01",
            title: "Panoramic X-Ray / Photo Review",
            desc: "Send your dental OPG or photos for a transparent treatment plan and quote.",
          },
          {
            step: "02",
            title: "Online Consultation with Prosthodontist",
            desc: "Discuss materials, shade selection, and exact appointment schedule.",
          },
          {
            step: "03",
            title: "3D CBCT Scan & Digital Mock-Up",
            desc: "On-site 3D imaging and preview of your new smile before work begins.",
          },
          {
            step: "04",
            title: "Precision Placement & Lab Fabrication",
            desc: "Pain-free implant or veneer execution using certified European materials.",
          },
          {
            step: "05",
            title: "Final Fitting, Warranty & Aftercare",
            desc: "Bite calibration, international warranty certificate, and remote follow-up.",
          },
        ],
      },
      az: {
        title: "Stomatologiya",
        shortDesc:
          "Rəqəmsal gülüş dizaynı, titan diş implantları, All-on-4/6 bərpası və CAD/CAM zirkon vinirlər.",
        overview:
          "3D CBCT planlaşdırma, İsveçrə və Almaniya implant sistemləri və klinikadaxili CAD/CAM laboratoriyaları ilə qısa müddətdə estetik və sağlam gülüş əldə edin.",
        procedures: [
          "Diş İmplantları (Straumann, Nobel Biocare)",
          "All-on-4 və All-on-6 tam çənə bərpası",
          "CAD/CAM Zirkon qapaqlar və E-Max vinirlər",
          "Rəqəmsal Hollivud gülüş dizaynı",
          "Mikroskopik endodontiya və parodontologiya",
          "Sedasiya altında ağrısız stomatologiya",
        ],
        process: [
          {
            step: "01",
            title: "Panoramik Rentgen Təhlili",
            desc: "Rentgen və fotolarınızı göndərin, dəqiq müalicə planı və qiymət alın.",
          },
          {
            step: "02",
            title: "Həkimlə Onlayn Görüş",
            desc: "Material seçimi, rəng və ziyarət qrafiki razılaşdırılır.",
          },
          {
            step: "03",
            title: "3D Skan və Rəqəmsal Nümunə",
            desc: "Klinikada 3D görüntüləmə və yeni gülüşün öncədən sınağı.",
          },
          {
            step: "04",
            title: "Dəqiq İcra və Laboratoriya",
            desc: "Sertifikatlı Avropa materialları ilə ağrısız implant və vinir tətbiqi.",
          },
          {
            step: "05",
            title: "Yekun Uyğunlaşdırma və Zəmanət",
            desc: "Beynəlxalq zəmanət sertifikatı və uzaqdan nəzarət.",
          },
        ],
      },
      ru: {
        title: "Стоматология",
        shortDesc:
          "Цифровой дизайн улыбки, дентальные импланты, All-on-4/6 и циркониевые виниры CAD/CAM.",
        overview:
          "Восстановление зубов и эстетики за несколько дней с помощью 3D-томографии CBCT, швейцарских и немецких имплантов и собственных зуботехнических лабораторий CAD/CAM.",
        procedures: [
          "Имплантация зубов (Straumann, Nobel Biocare)",
          "Полное восстановление All-on-4 и All-on-6",
          "Циркониевые коронки и виниры E-Max",
          "Цифровой дизайн улыбки (Hollywood Smile)",
          "Микроскопическая эндодонтия и пародонтология",
          "Лечение зубов под седацией",
        ],
        process: [
          {
            step: "01",
            title: "Оценка панорамного снимка",
            desc: "Отправьте снимок для предварительного плана и сметы.",
          },
          {
            step: "02",
            title: "Онлайн-консультация со стоматологом",
            desc: "Выбор материалов, оттенка и графика визитов.",
          },
          {
            step: "03",
            title: "3D-сканирование и примерка",
            desc: "Точная диагностика и визуализация будущей улыбки.",
          },
          {
            step: "04",
            title: "Лечение и изготовление в лаборатории",
            desc: "Безболезненная установка имплантов и реставраций.",
          },
          {
            step: "05",
            title: "Финальная фиксация и гарантия",
            desc: "Выдача гарантийного паспорта и последующий контроль.",
          },
        ],
      },
      ar: {
        title: "طب الأسنان",
        shortDesc:
          "تصميم الابتسامة الرقمي، زراعة الأسنان، تقنيات All-on-4/6 وقشور الزيركون وE-Max.",
        overview:
          "استعد صحة وجمال أسنانك خلال أيام بتقنيات التصوير ثلاثي الأبعاد CBCT وأنظمة الزراعة السويسرية والألمانية ومختبرات CAD/CAM الرقمية.",
        procedures: [
          "زراعة الأسنان (Straumann, Nobel Biocare)",
          "ترميم الفك الكامل بتقنية All-on-4 وAll-on-6",
          "تيجان الزيركون وقشور E-Max التجميلية",
          "تصميم ابتسامة هوليوود الرقمي",
          "علاج العصب المجهري وجراحة اللثة",
          "علاج الأسنان بالتخدير المهدئ",
        ],
        process: [
          {
            step: "01",
            title: "تقييم الأشعة البانورامية",
            desc: "أرسل صور الأشعة للحصول على خطة علاج وتكلفة واضحة.",
          },
          {
            step: "02",
            title: "استشارة أونلاين مع طبيب الأسنان",
            desc: "مناقشة المواد ودرجة اللون والجدول الزمني الدقيق.",
          },
          {
            step: "03",
            title: "مسح ثلاثي الأبعاد وتجربة التصميم",
            desc: "معاينة الابتسامة الجديدة قبل البدء بالإجراء.",
          },
          {
            step: "04",
            title: "التنفيذ الدقيق والمختبر الرقمي",
            desc: "إجراء مريح بدون ألم بمواد أوروبية معتمدة.",
          },
          {
            step: "05",
            title: "التركيب النهائي وشهادة الضمان",
            desc: "تسليم شهادة ضمان دولية مع متابعة مستمرة.",
          },
        ],
      },
    },
  },
  {
    slug: "hair-transplantation",
    order: 3,
    icon: "Scissors",
    accent: "from-amber-500/20 to-sea-500/20",
    duration: "3–4 days",
    destinations: ["Baku", "Istanbul"],
    partnerClinics: [
      {
        name: "Baku Aesthetic & Hair Micro-Surgery",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "ISHRS Protocols · Sterile OR Suite",
        networkSlug: "caspianmedical",
      },
      {
        name: "Bosphorus Smile & Aesthetic Clinic",
        city: "Istanbul",
        country: "Türkiye",
        accreditation: "Licensed Surgical Center",
        networkSlug: "bosphorussmile",
      },
    ],
    i18n: {
      en: {
        title: "Hair Transplantation",
        shortDesc:
          "High-density Sapphire FUE, Unshaven DHI, beard & eyebrow restoration, and PRP / Exosome support.",
        overview:
          "Achieve natural hairlines with micro-surgical Sapphire FUE and Choi-pen DHI techniques performed by experienced hair restoration physicians in accredited hospital environments.",
        procedures: [
          "Sapphire Blade FUE Hair Transplantation",
          "Direct Hair Implantation (DHI / Choi Pen)",
          "Unshaven & Long-Hair Transplantation",
          "Beard, Mustache & Eyebrow Restoration",
          "PRP & Stem-Cell Exosome Scalp Therapy",
          "Needle-Free Comfort Anesthesia",
        ],
        process: [
          {
            step: "01",
            title: "Photo Assessment & Graft Estimate",
            desc: "Submit scalp photos for donor capacity analysis and personalized graft plan.",
          },
          {
            step: "02",
            title: "Hairline Design & Blood Screening",
            desc: "Natural hairline mapping tailored to your facial symmetry on arrival day.",
          },
          {
            step: "03",
            title: "Painless Extraction & Implantation",
            desc: "Single-day procedure under comfort local anesthesia with sterile graft storage.",
          },
          {
            step: "04",
            title: "First Clinical Wash & Aftercare Kit",
            desc: "Gentle clinic wash, medical lotions, and step-by-step recovery guidance.",
          },
          {
            step: "05",
            title: "12-Month Growth Tracking",
            desc: "Scheduled photo check-ins with your surgical team through full density.",
          },
        ],
      },
      az: {
        title: "Saç Əkimi",
        shortDesc:
          "Yüksək sıxlıqlı Safir FUE, təraşsız DHI, saqqal və qaş əkimi, PRP və Ekzosom dəstəyi.",
        overview:
          "Akkreditasiya olunmuş xəstəxana şəraitində təcrübəli həkimlər tərəfindən icra olunan Safir FUE və DHI üsulları ilə təbii və sıx saç xətti əldə edin.",
        procedures: [
          "Safir Uclu FUE Saç Əkimi",
          "DHI (Choi Qələmi) üsulu ilə saç əkimi",
          "Təraşsız saç əkimi",
          "Saqqal, bığ və qaş bərpası",
          "PRP və Ekzosom baş dərisi terapiyası",
          "İynəsiz komfortlu anesteziya",
        ],
        process: [
          {
            step: "01",
            title: "Foto Qiymətləndirmə və Qreft Planı",
            desc: "Donor sahənin analizi və tələb olunan qreft sayının müəyyənləşdirilməsi.",
          },
          {
            step: "02",
            title: "Saç Xətti Dizaynı və Analizlər",
            desc: "Üz quruluşuna uyğun təbii ön saç xəttinin planlanması.",
          },
          {
            step: "03",
            title: "Ağrısız Prosedur",
            desc: "Komfortlu yerli anesteziya ilə bir gün ərzində dəqiq transplantasiya.",
          },
          {
            step: "04",
            title: "İlk Yuyulma və Qulluq Dəsti",
            desc: "Klinikada ilk yuma və ev üçün tibbi qulluq vasitələri.",
          },
          {
            step: "05",
            title: "12 Aylıq İnkişaf Nəzarəti",
            desc: "Tam nəticəyə qədər mütəmadi onlayn həkim nəzarəti.",
          },
        ],
      },
      ru: {
        title: "Пересадка волос",
        shortDesc:
          "Сапфировая FUE, бесшовная DHI без бритья, пересадка бороды и бровей, PRP и экзосомы.",
        overview:
          "Естественная линия роста и высокая плотность благодаря микрохирургическим методикам Sapphire FUE и DHI в лицензированных клиниках с 12-месячным сопровождением.",
        procedures: [
          "Пересадка волос методом Sapphire FUE",
          "Прямая имплантация DHI (ручка Choi)",
          "Пересадка волос без бритья",
          "Восстановление бороды и бровей",
          "PRP-терапия и экзосомная стимуляция",
          "Безыгольная комфортная анестезия",
        ],
        process: [
          {
            step: "01",
            title: "Оценка по фото и расчёт графтов",
            desc: "Анализ донорской зоны и составление точного плана пересадки.",
          },
          {
            step: "02",
            title: "Дизайн линии роста и анализы",
            desc: "Индивидуальная разметка линии волос и предоперационная проверка.",
          },
          {
            step: "03",
            title: "Процедура за 1 день",
            desc: "Безболезненное извлечение и имплантация графтов в стерильной операционной.",
          },
          {
            step: "04",
            title: "Первое мытьё и набор для ухода",
            desc: "Клиническая обработка и полный комплект средств восстановления.",
          },
          {
            step: "05",
            title: "Контроль роста 12 месяцев",
            desc: "Регулярные фотоотчёты и рекомендации врача в течение года.",
          },
        ],
      },
      ar: {
        title: "زراعة الشعر",
        shortDesc:
          "تقنية السفير FUE عالية الكثافة، تقنية DHI بدون حلاقة، زراعة اللحية والحواجب وعلاج البلازما.",
        overview:
          "احصل على خط شعر طبيعي وكثافة عالية عبر تقنيات السفير FUE وأقلام تشوي DHI في مستشفيات معتمدة مع متابعة طبية لمدة 12 شهراً.",
        procedures: [
          "زراعة الشعر بتقنية السفير FUE",
          "زراعة الشعر المباشرة بأقلام تشوي DHI",
          "زراعة الشعر بدون حلاقة",
          "زراعة اللحية والشارب والحواجب",
          "جلسات البلازما PRP والإكسوسوم",
          "التخدير الموضعي المريح بدون ألم",
        ],
        process: [
          {
            step: "01",
            title: "تقييم الصور وتقدير البصيلات",
            desc: "فحص المنطقة المانحة وتحديد عدد البصيلات المناسب.",
          },
          {
            step: "02",
            title: "رسم خط الشعر والفحوصات",
            desc: "تصميم خط شعر طبيعي متناسق مع ملامح الوجه.",
          },
          {
            step: "03",
            title: "إجراء الزراعة في يوم واحد",
            desc: "اقتطاف وزراعة دقيقة في غرفة عمليات معقمة.",
          },
          {
            step: "04",
            title: "الغسيل الأول وحقيبة العناية",
            desc: "تنظيف طبي لطيف مع مستحضرات العناية الكاملة.",
          },
          {
            step: "05",
            title: "متابعة النمو لمدة 12 شهراً",
            desc: "مراجعة دورية للنتائج عن بُعد مع الفريق الطبي.",
          },
        ],
      },
    },
  },
  {
    slug: "body-contouring-aesthetic",
    order: 4,
    icon: "Sparkles",
    accent: "from-violet-500/20 to-sea-500/20",
    duration: "6–10 days",
    destinations: ["Baku", "Istanbul"],
    partnerClinics: [
      {
        name: "Caspian International Medical Center",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "JCI Accredited · Plastic Surgery Wing",
        networkSlug: "caspianmedical",
      },
      {
        name: "Bosphorus Smile & Aesthetic Clinic",
        city: "Istanbul",
        country: "Türkiye",
        accreditation: "Board-Certified Aesthetic Surgeons",
        networkSlug: "bosphorussmile",
      },
    ],
    i18n: {
      en: {
        title: "Body Contouring & Aesthetic Surgery",
        shortDesc:
          "360° VASER liposuction, abdominoplasty, rhinoplasty, facial rejuvenation, and reconstructive aesthetics.",
        overview:
          "Board-certified plastic and reconstructive surgeons delivering harmonious, safety-first aesthetic outcomes in fully equipped hospitals with dedicated post-operative nursing recovery.",
        procedures: [
          "VASER High-Definition 360° Liposuction",
          "Abdominoplasty (Tummy Tuck) & Mommy Makeover",
          "Ultrasonic Piezo Rhinoplasty",
          "Breast Augmentation, Lift & Reduction",
          "Deep-Plane Facelift & Blepharoplasty",
          "Post-Bariatric Body Contouring",
        ],
        process: [
          {
            step: "01",
            title: "Private Visual & Clinical Assessment",
            desc: "Confidential review of goals, BMI, and medical history by board-certified surgeons.",
          },
          {
            step: "02",
            title: "Video Consultation & Surgical Plan",
            desc: "Direct discussion of technique, realistic outcomes, and recovery timeline.",
          },
          {
            step: "03",
            title: "Pre-Op Labs & Hospital Procedure",
            desc: "Full cardiology/anesthesia clearance followed by surgery in an accredited OR.",
          },
          {
            step: "04",
            title: "Inpatient Nursing & Boutique Hotel Recovery",
            desc: "Compression garments, lymphatic drainage support, and daily surgeon checkups.",
          },
          {
            step: "05",
            title: "Fit-to-Fly Clearance & Remote Follow-up",
            desc: "Safe departure authorization plus ongoing scar & healing check-ins.",
          },
        ],
      },
      az: {
        title: "Bədən Şəkilləndirmə və Estetik Cərrahiyyə",
        shortDesc:
          "360° VASER liposaksiya, abdominoplastika, rinoplastika, üz gəncləşdirmə və estetik bərpa.",
        overview:
          "Sertifikatlı plastik cərrahlar tərəfindən müasir xəstəxana şəraitində təhlükəsiz, təbii və harmonik estetik nəticələr, əməliyyat sonrası peşəkar qulluqla birgə.",
        procedures: [
          "VASER 360° Liposaksiya",
          "Abdominoplastika (Qarın gərmə) və Mommy Makeover",
          "Ultrasəs Piezo Rinoplastika",
          "Süd vəzisi estetikası (böyütmə, dikləşdirmə, kiçiltmə)",
          "Üz gərmə və Blefaroplastika",
          "Bariatrik əməliyyat sonrası bədən şəkilləndirmə",
        ],
        process: [
          {
            step: "01",
            title: "Məxfi Qiymətləndirmə",
            desc: "Hədəfləriniz və tibbi tarixçəniz plastik cərrahlar tərəfindən dəyərləndirilir.",
          },
          {
            step: "02",
            title: "Onlayn Cərrah Konsultasiyası",
            desc: "Metod, gözlənilən nəticə və bərpa müddəti dəqiqləşdirilir.",
          },
          {
            step: "03",
            title: "Müayinələr və Əməliyyat",
            desc: "Tam anesteziya yoxlanışından sonra akkreditasiyalı xəstəxanada əməliyyat.",
          },
          {
            step: "04",
            title: "Stasionar və Otel Bərpası",
            desc: "Gündəlik cərrah müayinəsi, korset və reabilitasiya dəstəyi.",
          },
          {
            step: "05",
            title: "Uçuş İcazəsi və Nəzarət",
            desc: "Təhlükəsiz qayıdış və uzaqdan sağalma nəzarəti.",
          },
        ],
      },
      ru: {
        title: "Контурная пластика тела и эстетическая хирургия",
        shortDesc:
          "Липосакция VASER 360°, абдоминопластика, ринопластика, омоложение лица и пластика.",
        overview:
          "Сертифицированные пластические хирурги обеспечивают безопасные и естественные эстетические результаты в аккредитованных стационарах с внимательным послеоперационным уходом.",
        procedures: [
          "Липосакция VASER 360°",
          "Абдоминопластика и комплекс Mommy Makeover",
          "Ультразвуковая пьезо-ринопластика",
          "Маммопластика (увеличение, подтяжка, редукция)",
          "Фейслифтинг и блефаропластика",
          "Коррекция фигуры после бариатрии",
        ],
        process: [
          {
            step: "01",
            title: "Конфиденциальная оценка",
            desc: "Изучение пожеланий и медицинских показаний ведущим хирургом.",
          },
          {
            step: "02",
            title: "Видеоконсультация и план операции",
            desc: "Обсуждение техники, объёма и сроков реабилитации.",
          },
          {
            step: "03",
            title: "Предоперационная диагностика и операция",
            desc: "Полное обследование и операция в современной клинике.",
          },
          {
            step: "04",
            title: "Стационар и восстановление",
            desc: "Компрессионное бельё, перевязки и ежедневные осмотры.",
          },
          {
            step: "05",
            title: "Разрешение на перелёт и наблюдение",
            desc: "Контроль заживления дистанционно после возвращения домой.",
          },
        ],
      },
      ar: {
        title: "نحت الجسم والجراحة التجميلية",
        shortDesc:
          "شفط الدهون بالفيزر 360°، شد البطن، تجميل الأنف، شد الوجه وإجراءات التجميل الترميمي.",
        overview:
          "جراحو تجميل معتمدون يقدمون نتائج طبيعية وآمنة في مستشفيات مجهزة بالكامل مع رعاية تمريضية متخصصة بعد العملية.",
        procedures: [
          "نحت الجسم وشفط الدهون بالفيزر 360°",
          "شد البطن وتجميل ما بعد الولادة (Mommy Makeover)",
          "تجميل الأنف بالموجات فوق الصوتية (Piezo)",
          "تكبير وشد وتصغير الثدي",
          "شد الوجه وتجميل الجفون",
          "شد الجسم بعد جراحات السمنة",
        ],
        process: [
          {
            step: "01",
            title: "تقييم طبي سري",
            desc: "مراجعة الأهداف والتاريخ الطبي مع جراح تجميل معتمد.",
          },
          {
            step: "02",
            title: "استشارة فيديو وخطة جراحية",
            desc: "مناقشة التقنية المناسبة والنتائج المتوقعة وفترة التعافي.",
          },
          {
            step: "03",
            title: "الفحوصات وإجراء العملية",
            desc: "تقييم التخدير وإجراء العملية في مستشفى معتمد.",
          },
          {
            step: "04",
            title: "العناية التمريضية والتعافي الفندقي",
            desc: "فحوصات يومية من الجراح ومشدات طبية ودعم كامل.",
          },
          {
            step: "05",
            title: "تصريح السفر والمتابعة عن بُعد",
            desc: "تأكيد الجاهزية للعودة مع متابعة مستمرة للتعافي.",
          },
        ],
      },
    },
  },
  {
    slug: "endocrinology",
    order: 5,
    icon: "Activity",
    accent: "from-emerald-500/20 to-sea-500/20",
    duration: "3–5 days",
    destinations: ["Baku", "Ganja", "Istanbul"],
    partnerClinics: [
      {
        name: "Caspian International Medical Center",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "JCI Accredited · Endocrine & Metabolic Unit",
        networkSlug: "caspianmedical",
      },
      {
        name: "Dr. Leyla Mammadova, MD",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "Metabolic & Cardiometabolic Care",
        networkSlug: "leylamammadova",
      },
    ],
    i18n: {
      en: {
        title: "Endocrinology",
        shortDesc:
          "Comprehensive thyroid, diabetes, metabolic, adrenal, and hormonal balance diagnostics and therapy.",
        overview:
          "Precision hormone profiling, high-resolution thyroid ultrasound/biopsy, and structured diabetes & metabolic optimization supervised by senior endocrinologists.",
        procedures: [
          "Thyroid Nodule Diagnostics, Ultrasound & FNA Biopsy",
          "Type 1 & Type 2 Diabetes Comprehensive Management",
          "Metabolic Syndrome & Medical Weight Programs",
          "PCOS & Hormonal Imbalance Correction",
          "Pituitary & Adrenal Gland Evaluation",
          "Osteoporosis & Calcium Metabolism Care",
        ],
        process: [
          {
            step: "01",
            title: "Lab & Symptom Intake",
            desc: "Upload prior blood panels (TSH, HbA1c, insulin, hormones) for pre-visit review.",
          },
          {
            step: "02",
            title: "Specialist Endocrine Evaluation",
            desc: "Detailed consultation with high-sensitivity hormone testing and imaging.",
          },
          {
            step: "03",
            title: "Precision Diagnosis",
            desc: "Same-week lab turnaround and ultrasound or biopsy review when indicated.",
          },
          {
            step: "04",
            title: "Personalized Therapy & Nutrition Plan",
            desc: "Tailored medication dosing, CGM guidance, and lifestyle roadmap.",
          },
          {
            step: "05",
            title: "Quarterly Remote Hormone Monitoring",
            desc: "Ongoing telemedicine check-ins to adjust dosages safely from home.",
          },
        ],
      },
      az: {
        title: "Endokrinologiya",
        shortDesc:
          "Qalxanabənzər vəzi, şəkərli diabet, metabolik sindrom və hormonal balansın dəqiq diaqnostikası və müalicəsi.",
        overview:
          "Təcrübəli endokrinoloqların rəhbərliyi ilə dəqiq hormon profilləri, qalxanabənzər vəzinin yüksək keyfiyyətli USM/biopsiyası və fərdi diabet idarəetmə proqramları.",
        procedures: [
          "Qalxanabənzər vəzi düyünlərinin USM və biopsiyası",
          "1-ci və 2-ci tip şəkərli diabetin kompleks müalicəsi",
          "Metabolik sindrom və tibbi çəki korreksiyası",
          "PCOS və hormonal disbalansın tənzimlənməsi",
          "Hipofiz və böyrəküstü vəzi müayinələri",
          "Osteoporoz və kalsium mübadiləsi müalicəsi",
        ],
        process: [
          {
            step: "01",
            title: "Analizlərin Öncədən Təhlili",
            desc: "Mövcud TSH, HbA1c və hormon nəticələrinizin qiymətləndirilməsi.",
          },
          {
            step: "02",
            title: "Endokrinoloq Müayinəsi",
            desc: "Dəqiq laboratoriya testləri və görüntüləmə ilə hərtərəfli baxış.",
          },
          {
            step: "03",
            title: "Dəqiq Diaqnostika",
            desc: "Sürətli laboratoriya nəticələri və lazım olduqda biopsiya qiymətləndirilməsi.",
          },
          {
            step: "04",
            title: "Fərdi Müalicə və Qidalanma Planı",
            desc: "Dərman dozası və metabolik həyat tərzi proqramı.",
          },
          {
            step: "05",
            title: "Onlayn Təqib",
            desc: "Rüblük telemedisina görüşləri ilə göstəricilərin nəzarətdə saxlanılması.",
          },
        ],
      },
      ru: {
        title: "Эндокринология",
        shortDesc:
          "Диагностика и лечение заболеваний щитовидной железы, диабета, нарушений обмена веществ и гормонального фона.",
        overview:
          "Точная лабораторная диагностика гормонов, экспертное УЗИ и биопсия щитовидной железы, а также индивидуальные программы контроля диабета и метаболизма.",
        procedures: [
          "Диагностика узлов щитовидной железы, УЗИ и ТАБ",
          "Комплексное ведение диабета 1 и 2 типа",
          "Коррекция метаболического синдрома и веса",
          "Лечение СПКЯ и гормональных нарушений",
          "Обследование гипофиза и надпочечников",
          "Лечение остеопороза и обмена кальция",
        ],
        process: [
          {
            step: "01",
            title: "Изучение анализов",
            desc: "Предварительная оценка гормональной панели и HbA1c.",
          },
          {
            step: "02",
            title: "Консультация эндокринолога",
            desc: "Расширенное обследование и инструментальная диагностика.",
          },
          {
            step: "03",
            title: "Точный диагноз",
            desc: "Оперативные лабораторные результаты и заключение консилиума.",
          },
          {
            step: "04",
            title: "Персональная терапия",
            desc: "Подбор дозировок, питания и систем мониторинга глюкозы.",
          },
          {
            step: "05",
            title: "Дистанционный контроль",
            desc: "Плановые онлайн-консультации для коррекции лечения.",
          },
        ],
      },
      ar: {
        title: "طب الغدد الصماء",
        shortDesc:
          "تشخيص وعلاج أمراض الغدة الدرقية والسكري والاضطرابات الهرمونية والتمثيل الغذائي.",
        overview:
          "فحوصات هرمونية دقيقة وتصوير عالي الدقة للغدة الدرقية وبرامج متكاملة لإدارة السكري والوزن بإشراف استشاريي الغدد الصماء.",
        procedures: [
          "تشخيص عقد الغدة الدرقية بالموجات فوق الصوتية والخزعة",
          "إدارة شاملة للسكري من النوع الأول والثاني",
          "علاج المتلازمة الأيضية وبرامج إنقاص الوزن الطبية",
          "علاج تكيس المبايض واضطرابات الهرمونات",
          "تقييم الغدة النخامية والغدة الكظرية",
          "علاج هشاشة العظام واضطرابات الكالسيوم",
        ],
        process: [
          {
            step: "01",
            title: "مراجعة التحاليل والأعراض",
            desc: "تقييم تحاليل الغدة والسكري المسبقة قبل السفر.",
          },
          {
            step: "02",
            title: "تقييم استشاري الغدد الصماء",
            desc: "فحوصات هرمونية عالية الدقة وتصوير تشخيصي.",
          },
          {
            step: "03",
            title: "تشخيص دقيق وسريع",
            desc: "نتائج مخبرية وتقارير طبية خلال أيام قليلة.",
          },
          {
            step: "04",
            title: "خطة علاج وتغذية مخصصة",
            desc: "ضبط الجرعات الدوائية وخطة نمط حياة صحي.",
          },
          {
            step: "05",
            title: "متابعة دورية عن بُعد",
            desc: "استشارات فيديو منتظمة لضمان استقرار المؤشرات.",
          },
        ],
      },
    },
  },
  {
    slug: "gynecology-womens-health",
    order: 6,
    icon: "HeartHandshake",
    accent: "from-pink-500/20 to-sea-500/20",
    duration: "3–6 days",
    destinations: ["Baku", "Istanbul", "Dubai"],
    partnerClinics: [
      {
        name: "Caspian International Medical Center",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "JCI Accredited · Women's Health Center",
        networkSlug: "caspianmedical",
      },
      {
        name: "Emirates Fertility & IVF Excellence",
        city: "Dubai",
        country: "UAE",
        accreditation: "DHA Licensed Women's Specialists",
        networkSlug: "emiratesivf",
      },
    ],
    i18n: {
      en: {
        title: "Gynecology & Women's Health",
        shortDesc:
          "Minimally invasive laparoscopic gynecology, preventive screenings, fibroid/endometriosis care, and maternal wellness.",
        overview:
          "Discreet, compassionate women's healthcare combining minimally invasive laparoscopic & hysteroscopic surgery with comprehensive preventive diagnostics and female-led clinical teams.",
        procedures: [
          "Minimally Invasive Laparoscopic & Hysteroscopic Surgery",
          "Endometriosis & Uterine Fibroid (Myoma) Treatment",
          "Comprehensive Women's Preventive Check-up & Colposcopy",
          "Pelvic Floor & Urogynecology Rehabilitation",
          "Menopause & Hormonal Wellness Management",
          "High-Risk Pregnancy Consultation & Prenatal Screening",
        ],
        process: [
          {
            step: "01",
            title: "Confidential Clinical Review",
            desc: "Female care coordinators handle your records with complete privacy.",
          },
          {
            step: "02",
            title: "Online Specialist Consultation",
            desc: "Review ultrasound/MRI findings and discuss conservative vs. minimally invasive options.",
          },
          {
            step: "03",
            title: "Diagnostics & Procedure",
            desc: "Targeted imaging, hysteroscopy, or laparoscopic care with minimal downtime.",
          },
          {
            step: "04",
            title: "Comfortable Private Recovery",
            desc: "Dedicated recovery suites and clear translated discharge instructions.",
          },
          {
            step: "05",
            title: "Ongoing Women's Wellness Follow-up",
            desc: "Remote follow-up appointments with your specialist after returning home.",
          },
        ],
      },
      az: {
        title: "Ginekologiya və Qadın Sağlamlığı",
        shortDesc:
          "Minimal invaziv laparoskopik ginekologiya, profilaktik skrininq, mioma və endometrioz müalicəsi.",
        overview:
          "Tam məxfilik və qayğı ilə laparoskopik və histeroskopik cərrahiyyə, profilaktik qadın müayinələri və hormonal sağlamlıq proqramları.",
        procedures: [
          "Minimal invaziv laparoskopik və histeroskopik əməliyyatlar",
          "Endometrioz və uşaqlıq miomasının müalicəsi",
          "Kompleks qadın check-up və kolposkopiya",
          "Çanaq dibi və uroginekoloji reabilitasiya",
          "Menopauza və hormonal sağlamlıq dəstəyi",
          "Yüksək riskli hamiləlik konsultasiyası",
        ],
        process: [
          {
            step: "01",
            title: "Məxfi Tibbi Təhlil",
            desc: "Məlumatlarınız xanım koordinatorlar tərəfindən tam məxfiliklə qəbul olunur.",
          },
          {
            step: "02",
            title: "Mütəxəssislə Onlayn Görüş",
            desc: "USM/MRT nəticələrinin müzakirəsi və müalicə üsulunun seçimi.",
          },
          {
            step: "03",
            title: "Diaqnostika və Prosedur",
            desc: "Qısa bərpa müddətli minimal invaziv müdaxilə.",
          },
          {
            step: "04",
            title: "Komfortlu Bərpa",
            desc: "Özəl palatalar və tərcümə olunmuş tibbi çıxarış.",
          },
          {
            step: "05",
            title: "Sonrakı Onlayn Nəzarət",
            desc: "Müalicədən sonra həkimlə davamlı əlaqə.",
          },
        ],
      },
      ru: {
        title: "Гинекология и женское здоровье",
        shortDesc:
          "Малоинвазивная лапароскопическая гинекология, профилактический скрининг, лечение миомы и эндометриоза.",
        overview:
          "Деликатная женская медицина, объединяющая щадящую лапароскопическую и гистероскопическую хирургию с профилактическими чекапами и сопровождением.",
        procedures: [
          "Лапароскопическая и гистероскопическая хирургия",
          "Лечение эндометриоза и миомы матки",
          "Комплексный женский чекап и кольпоскопия",
          "Урогинекология и восстановление тазового дна",
          "Поддержка в период менопаузы",
          "Консультации при беременности высокого риска",
        ],
        process: [
          {
            step: "01",
            title: "Конфиденциальная заявка",
            desc: "Деликатный приём медицинских документов и первичный разбор.",
          },
          {
            step: "02",
            title: "Онлайн-консультация гинеколога",
            desc: "Обсуждение результатов УЗИ/МРТ и оптимальной тактики.",
          },
          {
            step: "03",
            title: "Диагностика и лечение",
            desc: "Щадящие малоинвазивные процедуры с быстрым восстановлением.",
          },
          {
            step: "04",
            title: "Комфортное восстановление",
            desc: "Индивидуальные палаты и перевод всех медицинских заключений.",
          },
          {
            step: "05",
            title: "Постлечебное сопровождение",
            desc: "Контрольные видеоконсультации после возвращения домой.",
          },
        ],
      },
      ar: {
        title: "أمراض النساء وصحة المرأة",
        shortDesc:
          "جراحة المناظير النسائية طفيفة التوغل، الفحوصات الوقائية، علاج الأورام الليفية وبطانة الرحم المهاجرة.",
        overview:
          "رعاية نسائية متكاملة بخصوصية عالية تجمع بين الجراحة بالمنظار والفحوصات الوقائية الشاملة بإشراف طبيبات وأخصائيات.",
        procedures: [
          "الجراحة النسائية بالمنظار ومنظار الرحم",
          "علاج بطانة الرحم المهاجرة والأورام الليفية",
          "الفحص النسائي الوقائي الشامل وتنظير عنق الرحم",
          "تأهيل قاع الحوض والمسالك البولية النسائية",
          "رعاية سن اليأس والتوازن الهرموني",
          "استشارات الحمل عالي الخطورة",
        ],
        process: [
          {
            step: "01",
            title: "مراجعة طبية بخصوصية تامة",
            desc: "استقبال التقارير الطبية بسرية كاملة من منسقات مختصات.",
          },
          {
            step: "02",
            title: "استشارة أونلاين مع الأخصائية",
            desc: "مناقشة نتائج الفحوصات وخطة العلاج الأنسب.",
          },
          {
            step: "03",
            title: "التشخيص والعلاج طفيف التوغل",
            desc: "إجراءات دقيقة بفترة تعافٍ قصيرة.",
          },
          {
            step: "04",
            title: "تعافٍ مريح وتقارير مترجمة",
            desc: "غرف خاصة وإرشادات طبية واضحة.",
          },
          {
            step: "05",
            title: "متابعة مستمرة لصحة المرأة",
            desc: "جلسات متابعة عن بُعد بعد العودة إلى الوطن.",
          },
        ],
      },
    },
  },
  {
    slug: "naftalan-oil-therapy",
    order: 7,
    icon: "Droplets",
    accent: "from-amber-600/20 to-sea-500/20",
    duration: "10–14 days",
    destinations: ["Naftalan", "Ganja"],
    partnerClinics: [
      {
        name: "Naftalan Medical Spa & Sanatorium Partners",
        city: "Naftalan",
        country: "Azerbaijan",
        accreditation: "Azerbaijan Ministry of Health Certified",
        networkSlug: "caspianmedical",
      },
    ],
    i18n: {
      en: {
        title: "Naftalan Oil Therapy",
        shortDesc:
          "Azerbaijan's world-unique natural healing crude oil therapy for joints, dermatology, spine, and recovery.",
        overview:
          "Exclusive to Azerbaijan, medically supervised Naftalan oil therapy harnesses natural naphthenic hydrocarbons prized for centuries for relieving chronic joint inflammation, psoriasis, eczema, spinal conditions, and peripheral nerve disorders.",
        procedures: [
          "Medically Supervised Naftalan Oil Baths",
          "Refined Naftalan Applications & Physiotherapy",
          "Psoriasis, Eczema & Dermatological Recovery Programs",
          "Arthritis, Osteoarthritis & Spinal Pain Therapy",
          "Peripheral Neuropathy & Circulation Support",
          "Combined Balneology, Massage & Sanatorium Wellness",
        ],
        process: [
          {
            step: "01",
            title: "Medical Eligibility Screening",
            desc: "Cardiology & dermatology review to confirm safe Naftalan therapy candidacy.",
          },
          {
            step: "02",
            title: "Sanatorium Matching & Booking",
            desc: "Select from premier 5-star medical resorts in Naftalan with full board & transfers.",
          },
          {
            step: "03",
            title: "On-Site Physician Assessment",
            desc: "Arrival ECG, blood check, and customized daily bath & physiotherapy schedule.",
          },
          {
            step: "04",
            title: "10–14 Day Therapeutic Course",
            desc: "Structured Naftalan baths paired with hydrotherapy, massage, and mineral wellness.",
          },
          {
            step: "05",
            title: "Discharge Summary & Home Protocol",
            desc: "Long-term skin and joint care guidance to extend therapeutic benefits.",
          },
        ],
      },
      az: {
        title: "Naftalan Neft Müalicəsi",
        shortDesc:
          "Azərbaycanın dünyaca nadir müalicəvi Naftalan nefti ilə oynaq, dəri, onurğa və sinir sistemi terapiyası.",
        overview:
          "Yalnız Azərbaycana məxsus müalicəvi Naftalan nefti əsrlərdir oynaq iltihabı, psoriaz, ekzema, onurğa xəstəlikləri və periferik sinir pozğunluqlarının effektiv bərpasında həkim nəzarəti ilə tətbiq olunur.",
        procedures: [
          "Həkim nəzarəti altında Naftalan neft vannaları",
          "Təmizlənmiş Naftalan aplikasiyaları və fizioterapiya",
          "Psoriaz, ekzema və dermatoloji bərpa proqramları",
          "Artrit, artroz və onurğa ağrılarının müalicəsi",
          "Periferik nevropatiya və qan dövranı dəstəyi",
          "Kompleks sanatoriya, massaj və balneologiya",
        ],
        process: [
          {
            step: "01",
            title: "Tibbi Uyğunluq Yoxlanışı",
            desc: "Naftalan terapiyası üçün kardioloji və tibbi göstərişlərin təsdiqlənməsi.",
          },
          {
            step: "02",
            title: "Sanatoriya Seçimi və Transfer",
            desc: "Naftalanın aparıcı 5 ulduzlu tibbi kurortlarında yerləşdirmə və transfer.",
          },
          {
            step: "03",
            title: "Yerli Həkim Müayinəsi",
            desc: "EKQ, analizlər və fərdi gündəlik vanna qrafikinin qurulması.",
          },
          {
            step: "04",
            title: "10–14 Günlük Müalicə Kursu",
            desc: "Naftalan vannaları, fizioterapiya və bərpa prosedurları.",
          },
          {
            step: "05",
            title: "Yekun Tövsiyələr",
            desc: "Müalicə effektini qorumaq üçün fərdi ev tövsiyələri.",
          },
        ],
      },
      ru: {
        title: "Нафталанотерапия",
        shortDesc:
          "Уникальное азербайджанское лечение целебной нафталановой нефтью для суставов, кожи и позвоночника.",
        overview:
          "Природная нафталановая нефть, встречающаяся только в Азербайджане, применяется под врачебным контролем при заболеваниях суставов, псориазе, экземе, остеохондрозе и невропатиях.",
        procedures: [
          "Нафталановые ванны под контролем врача",
          "Аппликации очищенным нафталаном и физиотерапия",
          "Программы при псориазе и экземе",
          "Лечение артрита, артроза и болей в спине",
          "Восстановление периферических нервов",
          "Комплексный санаторный уход и массаж",
        ],
        process: [
          {
            step: "01",
            title: "Проверка показаний",
            desc: "Предварительная оценка состояния сердца и кожи для безопасного курса.",
          },
          {
            step: "02",
            title: "Подбор санатория и трансфер",
            desc: "Бронирование лучших 5* лечебных курортов Нафталана.",
          },
          {
            step: "03",
            title: "Первичный осмотр врача",
            desc: "ЭКГ, анализы и индивидуальное расписание процедур.",
          },
          {
            step: "04",
            title: "Курс 10–14 дней",
            desc: "Ванны, физиотерапия, лечебный массаж и отдых.",
          },
          {
            step: "05",
            title: "Заключение и рекомендации",
            desc: "План поддержания ремиссии после возвращения домой.",
          },
        ],
      },
      ar: {
        title: "العلاج بزيت نفتالان الطبيعي",
        shortDesc:
          "العلاج الفريد عالمياً في أذربيجان بزيت نفتالان الطبي للمفاصل والأمراض الجلدية والعمود الفقري.",
        overview:
          "يُعد العلاج بزيت نفتالان الطبيعي ثروة علاجية فريدة في أذربيجان، ويُطبق تحت إشراف طبي لتخفيف آلام المفاصل والصدفية والإكزيما واضطرابات العمود الفقري والأعصاب.",
        procedures: [
          "حمامات زيت نفتالان تحت إشراف طبي",
          "تطبيقات نفتالان المكرر والعلاج الطبيعي",
          "برامج علاج الصدفية والإكزيما والأمراض الجلدية",
          "علاج التهاب المفاصل وآلام العمود الفقري",
          "دعم الأعصاب الطرفية والدورة الدموية",
          "برامج المصحات العلاجية والتدليك الطبي",
        ],
        process: [
          {
            step: "01",
            title: "تقييم الملاءمة الطبية",
            desc: "مراجعة الحالة الصحية والقلبية لتأكيد ملاءمة العلاج.",
          },
          {
            step: "02",
            title: "اختيار المصحة وتنسيق السفر",
            desc: "حجز أفضل المنتجعات الطبية من فئة 5 نجوم في نفتالان مع المواصلات.",
          },
          {
            step: "03",
            title: "فحص طبي عند الوصول",
            desc: "تخطيط قلب وتحاليل وتحديد جدول الجلسات اليومي.",
          },
          {
            step: "04",
            title: "برنامج علاجي 10–14 يوماً",
            desc: "جلسات نفتالان مع العلاج الطبيعي والتأهيل والاستجمام.",
          },
          {
            step: "05",
            title: "تقرير الخروج وإرشادات المتابعة",
            desc: "توصيات للحفاظ على الفوائد العلاجية على المدى الطويل.",
          },
        ],
      },
    },
  },
  {
    slug: "ophthalmology",
    order: 8,
    icon: "Eye",
    accent: "from-cyan-500/20 to-sea-500/20",
    duration: "2–4 days",
    destinations: ["Baku", "Istanbul"],
    partnerClinics: [
      {
        name: "Caspian International Medical Center",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "Zeiss VisuMax · Ophthalmic Microsurgery",
        networkSlug: "caspianmedical",
      },
    ],
    i18n: {
      en: {
        title: "Ophthalmology",
        shortDesc:
          "Blade-free SMILE Pro & Femto-LASIK laser vision correction, trifocal cataract lenses, and retinal care.",
        overview:
          "Restore crisp vision rapidly with German Zeiss laser platforms, premium multifocal/trifocal intraocular lenses, and sub-specialist vitreoretinal surgeons.",
        procedures: [
          "SMILE Pro & Femto-LASIK Laser Vision Correction",
          "Trifocal & EDOF Premium Cataract Surgery",
          "Corneal Cross-Linking for Keratoconus",
          "Retinal & Diabetic Eye Care (Vitrectomy / Lasers)",
          "Glaucoma Diagnostics & Micro-Shunt Therapy",
          "Pediatric & Strabismus Ophthalmology",
        ],
        process: [
          {
            step: "01",
            title: "Prescription & Topography Review",
            desc: "Share your current eye prescription or prior pentacam scans for initial screening.",
          },
          {
            step: "02",
            title: "Comprehensive Eye Mapping",
            desc: "Detailed corneal thickness, retina OCT, and tear-film evaluation on arrival.",
          },
          {
            step: "03",
            title: "Fast-Track Laser or Lens Procedure",
            desc: "15-minute painless outpatient treatment using blade-free technology.",
          },
          {
            step: "04",
            title: "Next-Day Post-Op Check",
            desc: "Surgeon examination confirming clear healing and protective eye drop plan.",
          },
          {
            step: "05",
            title: "Flight Clearance & Follow-up",
            desc: "Safe return home within 48 hours with ongoing digital support.",
          },
        ],
      },
      az: {
        title: "Oftalmologiya",
        shortDesc:
          "Bıçaqsız SMILE Pro və Femto-LASIK lazer korreksiyası, trifokal katarakta linzaları və torlu qişa müalicəsi.",
        overview:
          "Alman Zeiss lazer texnologiyaları, premium multifokal göz içi linzalar və təcrübəli oftalmocərrahlarla qısa müddətdə aydın görmə qazanın.",
        procedures: [
          "SMILE Pro və Femto-LASIK lazer korreksiyası",
          "Trifokal və premium katarakta əməliyyatı",
          "Keratokonus üçün Cross-Linking",
          "Torlu qişa və diabetik göz xəstəlikləri müalicəsi",
          "Qlaukoma diaqnostikası və cərrahiyyəsi",
          "Uşaq oftalmologiyası və çəpgözlük müalicəsi",
        ],
        process: [
          {
            step: "01",
            title: "Resept və Müayinə Təhlili",
            desc: "Mövcud görmə göstəricilərinin mütəxəssis tərəfindən qiymətləndirilməsi.",
          },
          {
            step: "02",
            title: "Ətraflı Göz Topoqrafiyası",
            desc: "Gəliş günü buynuz qişa və torlu qişanın OCT skanı.",
          },
          {
            step: "03",
            title: "Sürətli və Ağrısız Prosedur",
            desc: "15 dəqiqəlik bıçaqsız lazer və ya linza implantasiyası.",
          },
          {
            step: "04",
            title: "Ertəsi Gün Yoxlanış",
            desc: "Cərrah baxışı və damcı terapiyası planı.",
          },
          {
            step: "05",
            title: "Qayıdış və Nəzarət",
            desc: "48 saat ərzində uçuş icazəsi və uzaqdan izləmə.",
          },
        ],
      },
      ru: {
        title: "Офтальмология",
        shortDesc:
          "Лазерная коррекция зрения SMILE Pro и Femto-LASIK, трифокальные хрусталики и лечение сетчатки.",
        overview:
          "Быстрое восстановление чёткого зрения с применением немецких лазеров Zeiss, премиальных интраокулярных линз и микрохирургии сетчатки.",
        procedures: [
          "Лазерная коррекция SMILE Pro и Femto-LASIK",
          "Замена хрусталика (трифокальные и EDOF-линзы)",
          "Кросслинкинг роговицы при кератоконусе",
          "Лечение сетчатки и диабетической ретинопатии",
          "Диагностика и хирургия глаукомы",
          "Детская офтальмология",
        ],
        process: [
          {
            step: "01",
            title: "Оценка рецепта и снимков",
            desc: "Предварительная проверка показаний к лазерной коррекции или замене линзы.",
          },
          {
            step: "02",
            title: "Полная диагностика глаз",
            desc: "Топография роговицы и ОКТ сетчатки в день визита.",
          },
          {
            step: "03",
            title: "Безболезненная процедура",
            desc: "15-минутное амбулаторное лечение на оборудовании Zeiss.",
          },
          {
            step: "04",
            title: "Осмотр на следующий день",
            desc: "Контроль остроты зрения и назначение капель.",
          },
          {
            step: "05",
            title: "Разрешение на перелёт",
            desc: "Возвращение домой через 48 часов и онлайн-поддержка.",
          },
        ],
      },
      ar: {
        title: "طب وجراحة العيون",
        shortDesc:
          "تصحيح النظر بالليزر SMILE Pro وFemto-LASIK، زراعة العدسات ثلاثية البؤرة وعلاج الشبكية.",
        overview:
          "استعد وضوح الرؤية بسرعة عبر أجهزة الليزر الألمانية Zeiss والعدسات الفاخرة لعلاج المياه البيضاء وجراحة الشبكية الدقيقة.",
        procedures: [
          "تصحيح النظر بالليزر SMILE Pro وFemto-LASIK",
          "جراحة المياه البيضاء وزراعة العدسات ثلاثية البؤرة",
          "تثبيت القرنية لعلاج القرنية المخروطية",
          "علاج الشبكية واعتلال الشبكية السكري",
          "تشخيص وعلاج المياه الزرقاء (الجلوكوما)",
          "طب عيون الأطفال وعلاج الحول",
        ],
        process: [
          {
            step: "01",
            title: "مراجعة قياس النظر",
            desc: "تقييم مبدئي للوصفة الطبية وفحوصات القرنية.",
          },
          {
            step: "02",
            title: "فحص شامل وخريطة القرنية",
            desc: "تصوير مقطعي للشبكية وقياس سماكة القرنية عند الوصول.",
          },
          {
            step: "03",
            title: "إجراء سريع بدون ألم",
            desc: "عملية ليزر أو عدسة خلال 15 دقيقة بتقنية بدون شفرة.",
          },
          {
            step: "04",
            title: "فحص اليوم التالي",
            desc: "تأكيد سلامة التعافي وخطة القطرات الوقائية.",
          },
          {
            step: "05",
            title: "تصريح السفر والمتابعة",
            desc: "إمكانية السفر خلال 48 ساعة مع متابعة مستمرة.",
          },
        ],
      },
    },
  },
  {
    slug: "physio-rehabilitation",
    order: 9,
    icon: "Accessibility",
    accent: "from-teal-500/20 to-sea-500/20",
    duration: "7–21 days",
    destinations: ["Baku", "Ganja", "Naftalan", "Berlin"],
    partnerClinics: [
      {
        name: "Charité Partner Spine & Neuro Institute",
        city: "Berlin",
        country: "Germany",
        accreditation: "KTQ Certified · Robotic Neuro-Rehab",
        networkSlug: "berlinneuro",
      },
      {
        name: "Prof. Dr. Kerem Aydın",
        city: "Istanbul",
        country: "Türkiye",
        accreditation: "Orthopedic & Sports Rehab Protocols",
        networkSlug: "keremaydin",
      },
    ],
    i18n: {
      en: {
        title: "Physiotherapy & Rehabilitation",
        shortDesc:
          "Robotic neuro-rehabilitation, post-orthopedic recovery, spine decompression, and sports medicine.",
        overview:
          "Restore mobility and strength through multidisciplinary rehabilitation combining robotic gait training, hydrotherapy, manual physiotherapy, and wellness recovery centers across Baku, Ganja, Naftalan, and Europe.",
        procedures: [
          "Post-Orthopedic & Joint Replacement Rehabilitation",
          "Neurological & Post-Stroke Robotic Gait Therapy",
          "Spinal Decompression & Scoliosis Physiotherapy",
          "Sports Injury & ACL Return-to-Play Programs",
          "Hydrotherapy, Electrotherapy & Manual Therapy",
          "Chronic Pain & Posture Restoration",
        ],
        process: [
          {
            step: "01",
            title: "Functional & Imaging Assessment",
            desc: "Physiatrists review surgical notes, MRI/X-rays, and current mobility baseline.",
          },
          {
            step: "02",
            title: "Custom Multi-Week Rehab Roadmap",
            desc: "Structured daily sessions combining robotic devices, hydrotherapy, and physio.",
          },
          {
            step: "03",
            title: "Accessible Accommodation & Transfers",
            desc: "Wheelchair-accessible vehicles and rehab-friendly hotels or inpatient suites.",
          },
          {
            step: "04",
            title: "Daily Guided Therapy & Progress Metrics",
            desc: "Measurable weekly milestones in range of motion, balance, and pain relief.",
          },
          {
            step: "05",
            title: "Home Exercise Video Program",
            desc: "Personalized continuation plan and remote physiotherapist check-ins.",
          },
        ],
      },
      az: {
        title: "Fizioterapiya və Reabilitasiya",
        shortDesc:
          "Robotlaşdırılmış neyroreabilitasiya, ortopedik əməliyyat sonrası bərpa, onurğa və idman təbabəti.",
        overview:
          "Bakı, Gəncə, Naftalan və Avropadakı tərəfdaş mərkəzlərdə robotlaşdırılmış yürüş təlimi, hidroterapiya və manual fizioterapiya ilə hərəkətliliyi bərpa edin.",
        procedures: [
          "Ortopedik əməliyyat və protez sonrası reabilitasiya",
          "İnsult sonrası robotlaşdırılmış neyroreabilitasiya",
          "Onurğa dekompressiyası və skolioz fizioterapiyası",
          "İdman zədələri və bağ bərpası proqramları",
          "Hidroterapiya, elektroterapiya və manual terapiya",
          "Xroniki ağrı və qamət korreksiyası",
        ],
        process: [
          {
            step: "01",
            title: "Funksional Qiymətləndirmə",
            desc: "Əməliyyat çıxarışları və MRT nəticələrinin reabilitoloq tərəfindən analizi.",
          },
          {
            step: "02",
            title: "Fərdi Reabilitasiya Planı",
            desc: "Gündəlik fizioterapiya, hidroterapiya və cihaz məşqlərinin qurulması.",
          },
          {
            step: "03",
            title: "Əlçatan Yerləşdirmə və Transfer",
            desc: "Rahat nəqliyyat və reabilitasiyaya uyğun stasionar və ya otel.",
          },
          {
            step: "04",
            title: "Gündəlik Təlim və İrəliləyiş İzlənməsi",
            desc: "Hərəkət amplitudası və balans göstəricilərinin həftəlik ölçülməsi.",
          },
          {
            step: "05",
            title: "Ev Məşq Proqramı",
            desc: "Evdə davam etdirmək üçün fərdi proqram və onlayn nəzarət.",
          },
        ],
      },
      ru: {
        title: "Физиотерапия и реабилитация",
        shortDesc:
          "Роботизированная нейрореабилитация, восстановление после операций, терапия позвоночника и спортивная медицина.",
        overview:
          "Мультидисциплинарные программы восстановления подвижности в центрах Баку, Гянджи, Нафталана и Европы с применением робототехники, гидротерапии и мануальной терапии.",
        procedures: [
          "Реабилитация после ортопедических операций",
          "Нейрореабилитация после инсульта и травм",
          "Декомпрессия позвоночника и лечение сколиоза",
          "Спортивная медицина и восстановление связок",
          "Гидротерапия, электротерапия и ЛФК",
          "Лечение хронической боли в спине и суставах",
        ],
        process: [
          {
            step: "01",
            title: "Оценка двигательных функций",
            desc: "Анализ выписок, МРТ и текущего уровня подвижности.",
          },
          {
            step: "02",
            title: "Индивидуальная программа",
            desc: "Составление графика занятий с реабилитологом и физиотерапевтом.",
          },
          {
            step: "03",
            title: "Адаптированный трансфер и проживание",
            desc: "Комфортные условия размещения и безбарьерная среда.",
          },
          {
            step: "04",
            title: "Ежедневные тренировки и замеры",
            desc: "Контроль прогресса по силе, балансу и объёму движений.",
          },
          {
            step: "05",
            title: "Домашний комплекс упражнений",
            desc: "Видеоинструкции и дистанционное сопровождение специалиста.",
          },
        ],
      },
      ar: {
        title: "العلاج الطبيعي وإعادة التأهيل",
        shortDesc:
          "التأهيل العصبي الروبوتي، التعافي بعد جراحات العظام، علاج العمود الفقري والطب الرياضي.",
        overview:
          "برامج إعادة تأهيل متكاملة لاستعادة الحركة والقوة باستخدام أجهزة التدريب الروبوتية والعلاج المائي والعلاج اليدوي في باكو وكنجه ونفتالان وأوروبا.",
        procedures: [
          "إعادة التأهيل بعد جراحات العظام وتبديل المفاصل",
          "التأهيل العصبي الروبوتي بعد السكتات الدماغية",
          "علاج آلام العمود الفقري وتقويم الانحناء",
          "تأهيل الإصابات الرياضية والرباط الصليبي",
          "العلاج المائي والكهربائي والعلاج اليدوي",
          "إدارة الألم المزمن وتحسين القوام",
        ],
        process: [
          {
            step: "01",
            title: "تقييم وظيفي شامل",
            desc: "مراجعة تقارير العمليات والأشعة لتحديد الأهداف الحركية.",
          },
          {
            step: "02",
            title: "برنامج تأهيل مخصص",
            desc: "جدول جلسات يومي يجمع بين الأجهزة الروبوتية والعلاج الطبيعي.",
          },
          {
            step: "03",
            title: "إقامة ومواصلات مجهزة",
            desc: "وسائل نقل مهيأة ومرافق إقامة مريحة للمرضى.",
          },
          {
            step: "04",
            title: "جلسات يومية وقياس التقدم",
            desc: "متابعة أسبوعية لمدى الحركة والتوازن وتخفيف الألم.",
          },
          {
            step: "05",
            title: "برنامج تمارين منزلية ومتابعة",
            desc: "خطة استمرارية منزلية مع استشارات عن بُعد.",
          },
        ],
      },
    },
  },
  {
    slug: "diagnostics-checkups",
    order: 10,
    icon: "HeartPulse",
    accent: "from-indigo-500/20 to-sea-500/20",
    duration: "1–2 days",
    destinations: ["Baku", "Istanbul", "Berlin"],
    partnerClinics: [
      {
        name: "Caspian International Medical Center",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "JCI Accredited · 3T MRI & PET-CT",
        networkSlug: "caspianmedical",
      },
      {
        name: "Dr. Leyla Mammadova, MD",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "Executive Cardiac Screening",
        networkSlug: "leylamammadova",
      },
    ],
    i18n: {
      en: {
        title: "Diagnostics & Health Check-ups",
        shortDesc:
          "1-day executive check-ups, 3T MRI, CT angiography, oncology screening, and genetic risk panels.",
        overview:
          "Complete a comprehensive head-to-toe diagnostic check-up in a single coordinated day—no waiting rooms, English/Russian/Arabic medical reports, and same-day specialist debriefing.",
        procedures: [
          "Executive Full-Body Check-up (Men & Women)",
          "Cardiac Screening (Echo, Stress ECG, CT Angiography)",
          "Whole-Body 3T MRI & Low-Dose CT Imaging",
          "Oncology Tumor Marker & Early Detection Panels",
          "Gastroscopy & Colonoscopy Under Comfort Sedation",
          "Genetic & Longevity Biomarker Profiling",
        ],
        process: [
          {
            step: "01",
            title: "Choose Your Check-up Tier",
            desc: "Select Standard, Executive, Cardiac, or Oncology screening based on age and history.",
          },
          {
            step: "02",
            title: "Pre-Arrival Preparation Guide",
            desc: "Receive clear fasting instructions and your hour-by-hour VIP clinic itinerary.",
          },
          {
            step: "03",
            title: "Single-Day Fast-Track Screening",
            desc: "Private lounge access with personal coordinator guiding every lab and scan.",
          },
          {
            step: "04",
            title: "Same-Day Specialist Debriefing",
            desc: "Sit down with senior physicians to review every result in plain language.",
          },
          {
            step: "05",
            title: "Digital Translated Dossier",
            desc: "Receive full DICOM scans and a translated preventive health roadmap.",
          },
        ],
      },
      az: {
        title: "Diaqnostika və Sağlamlıq Check-Up-ları",
        shortDesc:
          "1 günlük VIP check-up, 3T MRT, KT angioqrafiya, onkoloji skrininq və genetik analiz panelləri.",
        overview:
          "Növbə gözləmədən cəmi 1 gün ərzində tam bədən diaqnostikası, çoxdilli tibbi hesabat və eyni gün mütəxəssis həkim təhlili əldə edin.",
        procedures: [
          "VIP Tam Bədən Check-Up (Kişi və Qadın)",
          "Kardioloji skrininq (EXO, Stress EKQ, KT angioqrafiya)",
          "Tam bədən 3T MRT və aşağı dozalı KT",
          "Onkoloji erkən aşkarlama və marker panelləri",
          "Sedasiya altında qastroskopiya və kolonoskopiya",
          "Genetik və uzunömürlülük biomarker analizləri",
        ],
        process: [
          {
            step: "01",
            title: "Check-Up Paketinin Seçimi",
            desc: "Yaş və sağlamlıq tarixçənizə uyğun fərdi paketin seçilməsi.",
          },
          {
            step: "02",
            title: "Hazırlıq Təlimatı",
            desc: "Gəlişdən əvvəl saatlıq VIP klinika qrafiki və hazırlıq qaydaları.",
          },
          {
            step: "03",
            title: "1 Günlük Sürətli Müayinə",
            desc: "Şəxsi koordinator müşayiəti ilə bütün analiz və görüntüləmələr.",
          },
          {
            step: "04",
            title: "Eyni Gün Həkim Şərhi",
            desc: "Nəticələrin baş həkimlə ətraflı müzakirəsi.",
          },
          {
            step: "05",
            title: "Rəqəmsal Tərcümə Hesabatı",
            desc: "Bütün görüntülər və profilaktik tövsiyələrin rəqəmsal təqdimatı.",
          },
        ],
      },
      ru: {
        title: "Диагностика и чекапы здоровья",
        shortDesc:
          "VIP чекап за 1 день, МРТ 3 Тесла, КТ-ангиография, онкоскрининг и генетические панели.",
        overview:
          "Пройдите комплексную диагностику всего организма за один день без очередей — с персональным координатором, переводом заключений и разбором результатов с врачом.",
        procedures: [
          "Комплексный VIP чекап (мужской и женский)",
          "Кардиоскрининг (ЭхоКГ, стресс-тест, КТ-ангиография)",
          "МРТ 3 Тесла всего тела и низкодозовая КТ",
          "Онкоскрининг и онкомаркеры",
          "Гастроскопия и колоноскопия во сне",
          "Генетические и биомаркерные панели",
        ],
        process: [
          {
            step: "01",
            title: "Выбор программы чекапа",
            desc: "Подбор пакета с учётом возраста, пола и анамнеза.",
          },
          {
            step: "02",
            title: "Подготовка к визиту",
            desc: "Инструкции и почасовое расписание всех кабинетов.",
          },
          {
            step: "03",
            title: "Обследование за 1 день",
            desc: "Прохождение анализов и сканирования без очередей.",
          },
          {
            step: "04",
            title: "Разбор результатов с врачом",
            desc: "Подробное объяснение каждого показателя в тот же день.",
          },
          {
            step: "05",
            title: "Переведённое досье и план",
            desc: "Все снимки DICOM и рекомендации на вашем языке.",
          },
        ],
      },
      ar: {
        title: "التشخيص والفحوصات الطبية الشاملة",
        shortDesc:
          "فحص VIP شامل في يوم واحد، رنين مغناطيسي 3 تسلا، قسطرة مقطعية وفحوصات الكشف المبكر.",
        overview:
          "أكمل فحصاً تشخيصياً شاملاً للجسم بالكامل في يوم واحد منسق بدون انتظار، مع تقارير طبية مترجمة وجلسة شرح مفصلة مع الأطباء.",
        procedures: [
          "الفحص الشامل التنفيذي (للرجال والنساء)",
          "فحوصات القلب (إيكو، جهد، تصوير شرايين مقطعي)",
          "الرنين المغناطيسي 3 تسلا والتصوير المقطعي",
          "فحوصات الكشف المبكر عن الأورام",
          "تنظير المعدة والقولون تحت التهدئة المريحة",
          "التحاليل الجينية والمؤشرات الحيوية",
        ],
        process: [
          {
            step: "01",
            title: "اختيار باقة الفحص",
            desc: "تحديد الباقة المناسبة للعمر والتاريخ الصحي.",
          },
          {
            step: "02",
            title: "إرشادات التحضير والجدول",
            desc: "استلام تعليمات الصيام وجدول المواعيد بالساعة.",
          },
          {
            step: "03",
            title: "فحوصات سريعة في يوم واحد",
            desc: "مرافقة شخصية طوال التحاليل والأشعة بدون انتظار.",
          },
          {
            step: "04",
            title: "مراجعة النتائج في نفس اليوم",
            desc: "شرح مفصل للنتائج مع الأطباء المختصين.",
          },
          {
            step: "05",
            title: "ملف طبي رقمي مترجم",
            desc: "تسليم صور الأشعة وخطة الوقاية الصحية.",
          },
        ],
      },
    },
  },
  {
    slug: "other-medical-services",
    order: 11,
    icon: "Stethoscope",
    accent: "from-ark-800/20 to-sea-500/20",
    duration: "Custom plan",
    destinations: ["Baku", "Istanbul", "Berlin", "Dubai"],
    partnerClinics: [
      {
        name: "Dr. Leyla Mammadova, MD",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "Cardiology & Interventional Care",
        networkSlug: "leylamammadova",
      },
      {
        name: "Prof. Dr. Kerem Aydın",
        city: "Istanbul",
        country: "Türkiye",
        accreditation: "Robotic Orthopedics & Spine",
        networkSlug: "keremaydin",
      },
      {
        name: "Charité Partner Spine & Neuro Institute",
        city: "Berlin",
        country: "Germany",
        accreditation: "Neurosurgery & Oncology Board",
        networkSlug: "berlinneuro",
      },
    ],
    i18n: {
      en: {
        title: "Other Medical Services",
        shortDesc:
          "Cardiology, oncology, orthopedics, neurosurgery, bariatric surgery, urology, ENT, and bespoke second opinions.",
        overview:
          "Need a specialized procedure outside the categories above? Through ArkMED's international medical network across 14+ countries, our clinical coordinators match complex cases with top tertiary hospitals and multidisciplinary tumor/surgical boards.",
        procedures: [
          "Cardiology & Minimally Invasive Cardiac Surgery",
          "Precision Oncology, Radiotherapy & Tumor Boards",
          "Robotic Orthopedics, Joint Replacement & Spine Surgery",
          "Neurosurgery & Interventional Neurology",
          "Bariatric & Metabolic Weight-Loss Surgery",
          "Urology, ENT, Dermatology & Remote Second Opinions",
        ],
        process: [
          {
            step: "01",
            title: "Submit Your Diagnosis & Records",
            desc: "Upload scans, biopsy reports, or physician summaries securely.",
          },
          {
            step: "02",
            title: "Multi-Center Specialist Matching",
            desc: "We consult leading tertiary hospitals in Azerbaijan, Türkiye, Germany, and beyond.",
          },
          {
            step: "03",
            title: "Telemedicine & Treatment Options",
            desc: "Compare written medical proposals, timelines, and transparent all-in costs.",
          },
          {
            step: "04",
            title: "Full Travel & Hospital Coordination",
            desc: "Visas, transfers, bedside translation, and family accommodation handled end-to-end.",
          },
          {
            step: "05",
            title: "Long-Term Post-Treatment Support",
            desc: "Translated records, local physician handoff, and remote check-ins.",
          },
        ],
      },
      az: {
        title: "Digər Tibbi Xidmətlər",
        shortDesc:
          "Kardiologiya, onkologiya, ortopediya, neyrocərrahiyyə, bariatriya, urologiya, LOR və ikinci tibbi rəy.",
        overview:
          "Yuxarıdakı sahələrdən kənar xüsusi müalicəyə ehtiyacınız var? ArkMED-in 14+ ölkəni əhatə edən beynəlxalq şəbəkəsi vasitəsilə mürəkkəb hallar üçün aparıcı xəstəxanalar və konsiliumlarla fərdi proqram hazırlayırıq.",
        procedures: [
          "Kardiologiya və minimal invaziv ürək cərrahiyyəsi",
          "Dəqiq onkologiya, radioterapiya və şiş konsiliumları",
          "Robotlaşdırılmış ortopediya və onurğa cərrahiyyəsi",
          "Neyrocərrahiyyə və nevrologiya",
          "Bariatrik və metabolik cərrahiyyə",
          "Urologiya, LOR, dermatologiya və ikinci tibbi rəy",
        ],
        process: [
          {
            step: "01",
            title: "Tibbi Sənədlərin Göndərilməsi",
            desc: "MRT, KT, biopsiya və həkim rəylərinizi təhlükəsiz şəkildə yükləyin.",
          },
          {
            step: "02",
            title: "Çoxmərkəzli Mütəxəssis Seçimi",
            desc: "Azərbaycan, Türkiyə, Almaniya və digər ölkələrin aparıcı xəstəxanaları ilə uyğunlaşdırma.",
          },
          {
            step: "03",
            title: "Telemedisina və Müalicə Təklifi",
            desc: "Şəffaf qiymət və müalicə planlarının müqayisəsi.",
          },
          {
            step: "04",
            title: "Tam Səyahət və Xəstəxana Koordinasiyası",
            desc: "Viza, transfer, tərcümə və otel dəstəyi.",
          },
          {
            step: "05",
            title: "Müalicədən Sonrakı Dəstək",
            desc: "Tərcümə olunmuş sənədlər və davamlı onlayn nəzarət.",
          },
        ],
      },
      ru: {
        title: "Другие медицинские услуги",
        shortDesc:
          "Кардиология, онкология, ортопедия, нейрохирургия, бариатрия, урология, ЛОР и второе мнение.",
        overview:
          "Нужна узкоспециализированная помощь? Через международную сеть ArkMED в 14+ странах мы организуем лечение сложных случаев в ведущих многопрофильных госпиталях и консилиумы.",
        procedures: [
          "Кардиология и малоинвазивная кардиохирургия",
          "Онкология, радиотерапия и онкоконсилиумы",
          "Роботизированная ортопедия и хирургия позвоночника",
          "Нейрохирургия и интервенционная неврология",
          "Бариатрическая и метаболическая хирургия",
          "Урология, ЛОР, дерматология и второе мнение",
        ],
        process: [
          {
            step: "01",
            title: "Загрузка медицинских документов",
            desc: "Передайте снимки, гистологию или выписки по защищённому каналу.",
          },
          {
            step: "02",
            title: "Подбор профильного центра",
            desc: "Согласование с ведущими клиниками Азербайджана, Турции, Германии и др.",
          },
          {
            step: "03",
            title: "Телемедицина и смета",
            desc: "Сравнение планов лечения и прозрачной стоимости.",
          },
          {
            step: "04",
            title: "Полная координация поездки",
            desc: "Визы, трансферы, переводчик и размещение.",
          },
          {
            step: "05",
            title: "Длительное сопровождение",
            desc: "Перевод выписок и онлайн-консультации после лечения.",
          },
        ],
      },
      ar: {
        title: "خدمات طبية أخرى",
        shortDesc:
          "أمراض القلب، الأورام، جراحة العظام، جراحة الأعصاب، جراحات السمنة، المسالك البولية والرأي الطبي الثاني.",
        overview:
          "تحتاج إلى تخصص دقيق خارج الفئات السابقة؟ عبر شبكة ArkMED الطبية الدولية في أكثر من 14 دولة، ننسق الحالات المعقدة مع كبرى المستشفيات التخصصية والمجالس الطبية.",
        procedures: [
          "أمراض القلب وجراحة القلب طفيفة التوغل",
          "علاج الأورام الدقيق والعلاج الإشعاعي",
          "جراحة العظام الروبوتية وتبديل المفاصل والعمود الفقري",
          "جراحة المخ والأعصاب",
          "جراحات السمنة والتمثيل الغذائي",
          "المسالك البولية، الأنف والأذن، الجلدية والرأي الطبي الثاني",
        ],
        process: [
          {
            step: "01",
            title: "إرسال التقارير والفحوصات",
            desc: "ارفع صور الأشعة والتقارير الطبية بشكل آمن وسري.",
          },
          {
            step: "02",
            title: "المطابقة مع المستشفيات التخصصية",
            desc: "التنسيق مع نخبة المراكز في أذربيجان وتركيا وألمانيا وغيرها.",
          },
          {
            step: "03",
            title: "الاستشارة عن بُعد وخطة العلاج",
            desc: "مقارنة العروض الطبية والخطط والأسعار الشفافة.",
          },
          {
            step: "04",
            title: "تنسيق السفر والمستشفى بالكامل",
            desc: "التأشيرات والمواصلات والترجمة والإقامة الفندقية.",
          },
          {
            step: "05",
            title: "الدعم الطبي بعد العلاج",
            desc: "تقارير مترجمة ومتابعة مستمرة بعد العودة.",
          },
        ],
      },
    },
  },
];

export function getMedicalServiceBySlug(slug) {
  return MEDICAL_SERVICES.find((s) => s.slug === slug) || null;
}

export function getLocalizedService(service, lang = "en") {
  const loc = service.i18n[lang] || service.i18n.en;
  return {
    ...service,
    ...loc,
  };
}

