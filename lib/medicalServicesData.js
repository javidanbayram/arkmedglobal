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
    slug: "cardiology",
    order: 11,
    icon: "HeartPulse",
    accent: "from-rose-500/20 to-ark-800/20",
    duration: "5–10 days",
    destinations: ["Baku", "Istanbul", "Berlin"],
    partnerClinics: [
      {
        name: "Dr. Leyla Mammadova, MD",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "Cardiology & Interventional Care",
        networkSlug: "leylamammadova",
      },
      {
        name: "Caspian International Medical Center",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "JCI Accredited · Cardiac Cath Lab",
        networkSlug: "caspianmedical",
      },
    ],
    i18n: {
      en: {
        title: "Cardiology & Cardiac Surgery",
        shortDesc:
          "Interventional cardiology, coronary angiography & stenting, TAVI valve replacement, electrophysiology, and minimally invasive cardiac surgery.",
        overview:
          "ArkMED connects cardiac patients with senior interventional cardiologists and minimally invasive heart surgery centers equipped with modern catheterization labs and dedicated cardiac ICUs.",
        procedures: [
          "Coronary Angiography & Drug-Eluting Stent Placement",
          "Minimally Invasive Coronary Bypass (MICS CABG)",
          "TAVI / TAVR Transcatheter Valve Replacement",
          "Arrhythmia Ablation & Pacemaker / ICD Implantation",
          "Echocardiography, Cardiac MRI & CT Angiography",
          "Heart Failure Management & Cardiac Rehabilitation",
        ],
        process: [
          {
            step: "01",
            title: "ECG, Echo & Angiogram Evaluation",
            desc: "Upload cardiac scans and physician reports securely for rapid cardiology board review.",
          },
          {
            step: "02",
            title: "Telemedicine with Interventional Cardiologist",
            desc: "Discuss stenting, minimally invasive surgery, or medical therapy options directly.",
          },
          {
            step: "03",
            title: "Priority Hospital Admission & Diagnostics",
            desc: "Zero waiting-list admission with pre-procedure imaging and anesthesia clearance.",
          },
          {
            step: "04",
            title: "Cardiac Procedure & ICU Monitoring",
            desc: "Execution in hybrid cardiac suites with 24/7 cardiac intensive care support.",
          },
          {
            step: "05",
            title: "Discharge Plan & Remote Monitoring",
            desc: "Translated medication schedule, fit-to-fly clearance, and ongoing remote check-ins.",
          },
        ],
      },
      az: {
        title: "Kardiologiya və Ürək Cərrahiyyəsi",
        shortDesc:
          "İnvaziv kardiologiya, koronar angioqrafiya və stentləmə, TAVI qapaq dəyişdirilməsi, aritmiya müalicəsi və minimal invaziv ürək cərrahiyyəsi.",
        overview:
          "ArkMED ürək-damar pasiyentlərini müasir angioqrafiya laboratoriyaları və kardioreanimasiya şöbələri ilə təchiz olunmuş aparıcı kardiologiya və ürək cərrahiyyəsi mərkəzləri ilə birləşdirir.",
        procedures: [
          "Koronar angioqrafiya və stent yerləşdirilməsi",
          "Minimal invaziv aortokoronar şuntlama (MICS CABG)",
          "TAVI / TAVR qapaq dəyişdirilməsi",
          "Aritmiya ablasiyası və kardiostimulyator (ICD) implantasiyası",
          "Exokardioqrafiya, Ürək MRT və KT angioqrafiya",
          "Ürək çatışmazlığı müalicəsi və kardioreabilitasiya",
        ],
        process: [
          {
            step: "01",
            title: "EKQ, ExoKQ və Sənədlərin Təhlili",
            desc: "Ürək müayinələrinizi göndərin, kardiologiya konsiliumu sürətli rəy versin.",
          },
          {
            step: "02",
            title: "Kardioloqla Onlayn Konsultasiya",
            desc: "Stentləmə, cərrahiyyə və ya medikamentoz müalicə seçimi müzakirə olunur.",
          },
          {
            step: "03",
            title: "Prioritet Hospitalizasiya",
            desc: "Növbə gözləmədən xəstəxanaya qəbul və proseduröncəsi yoxlanış.",
          },
          {
            step: "04",
            title: "Kardio-Prosedur və Reanimasiya Nəzarəti",
            desc: "Hibrid əməliyyatxanada icra və 24/7 kardioreanimasiya nəzarəti.",
          },
          {
            step: "05",
            title: "Evə Çıxarış və Uzaqdan İzləmə",
            desc: "Tərcümə olunmuş dərman qrafiki və davamlı onlayn həkim nəzarəti.",
          },
        ],
      },
      ru: {
        title: "Кардиология и кардиохирургия",
        shortDesc:
          "Интервенционная кардиология, коронарография и стентирование, замена клапана TAVI, лечение аритмий и малоинвазивная кардиохирургия.",
        overview:
          "ArkMED направляет пациентов в ведущие кардиоцентры с современными катетеризационными лабораториями и специализированной кардиореанимацией.",
        procedures: [
          "Коронарография и установка стентов",
          "Малоинвазивное аортокоронарное шунтирование (MICS CABG)",
          "Транскатетерная замена клапана TAVI / TAVR",
          "Абляция аритмий и установка кардиостимулятора / ICD",
          "ЭхоКГ, МРТ сердца и КТ-коронарография",
          "Лечение сердечной недостаточности и кардиореабилитация",
        ],
        process: [
          {
            step: "01",
            title: "Оценка ЭКГ, ЭхоКГ и снимков",
            desc: "Быстрый разбор медицинских документов кардиологическим консилиумом.",
          },
          {
            step: "02",
            title: "Онлайн-консультация с кардиологом",
            desc: "Выбор тактики: стентирование, операция или терапия.",
          },
          {
            step: "03",
            title: "Приоритетная госпитализация",
            desc: "Поступление без очередей и предоперационная диагностика.",
          },
          {
            step: "04",
            title: "Вмешательство и наблюдение в ОРИТ",
            desc: "Проведение процедуры в гибридной операционной с круглосуточным контролем.",
          },
          {
            step: "05",
            title: "Выписка и дистанционное наблюдение",
            desc: "Переведённая схема лечения и регулярные онлайн-контроли.",
          },
        ],
      },
      ar: {
        title: "أمراض القلب وجراحة القلب",
        shortDesc:
          "قسطرة القلب وتركيب الدعامات، استبدال الصمام بتقنية TAVI، علاج اضطرابات النظم وجراحة القلب طفيفة التوغل.",
        overview:
          "تربط ArkMED مرضى القلب بنخبة أطباء القلب التداخلي ومراكز جراحة القلب طفيفة التوغل المجهزة بأحدث مختبرات القسطرة والعناية القلبية المركزة.",
        procedures: [
          "قسطرة الشرايين التاجية وتركيب الدعامات الدوائية",
          "جراحة مجازة الشريان التاجي طفيفة التوغل (MICS CABG)",
          "استبدال الصمام الأبهري بالقسطرة (TAVI / TAVR)",
          "كي اضطرابات النظم وزراعة منظم ضربات القلب",
          "الإيكو والرنين القلبي والتصوير المقطعي للشرايين",
          "علاج قصور القلب وإعادة التأهيل القلبي",
        ],
        process: [
          {
            step: "01",
            title: "تقييم تخطيط القلب والإيكو والقسطرة",
            desc: "مراجعة سريعة لتقارير القلب عبر مجلس أطباء القلب.",
          },
          {
            step: "02",
            title: "استشارة أونلاين مع طبيب القلب",
            desc: "مناقشة خيارات القسطرة أو الجراحة طفيفة التوغل.",
          },
          {
            step: "03",
            title: "قبول مستشفى فوري وفحوصات",
            desc: "دخول بدون قوائم انتظار مع كامل الفحوصات التحضيرية.",
          },
          {
            step: "04",
            title: "إجراء العملية والعناية القلبية المركزة",
            desc: "تنفيذ الإجراء في غرف هجينة مع مراقبة على مدار الساعة.",
          },
          {
            step: "05",
            title: "خطة الخروج والمتابعة عن بُعد",
            desc: "جدول أدوية مترجم وتصريح سفر ومتابعة طبية مستمرة.",
          },
        ],
      },
    },
  },
  {
    slug: "oncology",
    order: 12,
    icon: "ShieldCheck",
    accent: "from-indigo-500/20 to-sea-500/20",
    duration: "7–21 days",
    destinations: ["Baku", "Istanbul", "Berlin"],
    partnerClinics: [
      {
        name: "Caspian International Medical Center",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "JCI Accredited · Precision Oncology & Tumor Board",
        networkSlug: "caspianmedical",
      },
      {
        name: "Charité Partner Spine & Neuro Institute",
        city: "Berlin",
        country: "Germany",
        accreditation: "Multidisciplinary Oncology Board",
        networkSlug: "berlinneuro",
      },
    ],
    i18n: {
      en: {
        title: "Oncology & Precision Cancer Care",
        shortDesc:
          "Multidisciplinary tumor boards, robotic cancer surgery, targeted therapy, immunotherapy, PET-CT staging, and modern radiotherapy.",
        overview:
          "Receive evidence-based cancer care coordinated through multidisciplinary tumor boards—combining molecular genomic profiling, minimally invasive oncologic surgery, targeted immunotherapy, and TrueBeam / CyberKnife radiotherapy.",
        procedures: [
          "Multidisciplinary Tumor Board & Second Opinion",
          "PET-CT, Molecular Pathology & Genomic Profiling",
          "Robotic & Minimally Invasive Oncologic Surgery",
          "Targeted Therapy & Modern Immunotherapy Protocols",
          "IMRT / TrueBeam / CyberKnife Precision Radiotherapy",
          "Hematology-Oncology & Supportive Palliative Care",
        ],
        process: [
          {
            step: "01",
            title: "Biopsy, PET-CT & Pathology Review",
            desc: "Upload histopathology slides, imaging, and blood markers for tumor board analysis.",
          },
          {
            step: "02",
            title: "Multidisciplinary Tumor Board Plan",
            desc: "Medical, surgical, and radiation oncologists jointly design your personalized protocol.",
          },
          {
            step: "03",
            title: "Fast-Track Travel & Staging Confirmation",
            desc: "Priority visa support, private transfers, and confirmatory molecular/PET-CT staging.",
          },
          {
            step: "04",
            title: "Targeted Treatment Execution",
            desc: "Surgery, immunotherapy, or precision radiotherapy delivered with compassionate bedside care.",
          },
          {
            step: "05",
            title: "Continuity & Home Physician Coordination",
            desc: "Translated pathology dossiers and ongoing remote oncology monitoring.",
          },
        ],
      },
      az: {
        title: "Onkologiya və Dəqiq Xərçəng Müalicəsi",
        shortDesc:
          "Multidissiplinar şiş konsiliumları, robotik onkocərrahiyyə, hədəfli terapiya, immunoterapiya, PET-KT və müasir radioterapiya.",
        overview:
          "Molekulyar genetik analiz, minimal invaziv onkocərrahiyyə, immunoterapiya və TrueBeam / CyberKnife radioterapiyasını birləşdirən multidissiplinar şiş konsiliumları ilə sübuta əsaslanan onkoloji müalicə.",
        procedures: [
          "Multidissiplinar Şiş Konsiliumu və İkinci Tibbi Rəy",
          "PET-KT, Molekulyar Patologiya və Genetik Profilləmə",
          "Robotik və Minimal İnvaziv Onkocərrahiyyə",
          "Hədəfli Terapiya və Müasir İmmunoterapiya",
          "IMRT / TrueBeam / CyberKnife Dəqiq Radioterapiya",
          "Hemato-onkologiya və Dəstəkləyici Terapiya",
        ],
        process: [
          {
            step: "01",
            title: "Biopsiya, PET-KT və Patologiya Təhlili",
            desc: "Histopatologiya və görüntülərinizi konsilium qiymətləndirməsi üçün göndərin.",
          },
          {
            step: "02",
            title: "Multidissiplinar Konsilium Planı",
            desc: "Onkoloq, cərrah və radioterapevtlər birlikdə fərdi protokol hazırlayır.",
          },
          {
            step: "03",
            title: "Sürətli Səyahət və Mərhələ Dəqiqləşdirmə",
            desc: "Viza dəstəyi, transfer və təsdiqləyici PET-KT / molekulyar müayinə.",
          },
          {
            step: "04",
            title: "Dəqiq Müalicənin İcrası",
            desc: "Cərrahiyyə, immunoterapiya və ya radioterapiya peşəkar nəzarətlə icra olunur.",
          },
          {
            step: "05",
            title: "Davamlı Onlayn Onkoloji Nəzarət",
            desc: "Tərcümə olunmuş sənədlər və yerli həkiminizlə koordinasiya.",
          },
        ],
      },
      ru: {
        title: "Онкология и точная терапия рака",
        shortDesc:
          "Онкоконсилиумы, роботическая онкохирургия, таргетная и иммунотерапия, ПЭТ-КТ и современная лучевая терапия.",
        overview:
          "Доказательное лечение онкологических заболеваний через мультидисциплинарные консилиумы: молекулярно-генетическое профилирование, малоинвазивная хирургия, иммунотерапия и лучевая терапия TrueBeam / CyberKnife.",
        procedures: [
          "Мультидисциплинарный онкоконсилиум и второе мнение",
          "ПЭТ-КТ, молекулярная патология и генетический профиль",
          "Роботическая и малоинвазивная онкохирургия",
          "Таргетная терапия и современная иммунотерапия",
          "Точная радиотерапия IMRT / TrueBeam / CyberKnife",
          "Онкогематология и поддерживающая терапия",
        ],
        process: [
          {
            step: "01",
            title: "Анализ биопсии и ПЭТ-КТ",
            desc: "Загрузка гистологии, снимков и онкомаркеров для оценки консилиумом.",
          },
          {
            step: "02",
            title: "Протокол онкоконсилиума",
            desc: "Хирург, химиотерапевт и радиолог формируют единый план лечения.",
          },
          {
            step: "03",
            title: "Срочная организация поездки",
            desc: "Приоритетный приём, трансфер и уточняющее стадирование.",
          },
          {
            step: "04",
            title: "Проведение лечения",
            desc: "Операция, иммунотерапия или радиотерапия в аккредитованном центре.",
          },
          {
            step: "05",
            title: "Наблюдение после возвращения",
            desc: "Перевод документации и дистанционный контроль онколога.",
          },
        ],
      },
      ar: {
        title: "علاج الأورام والرعاية الدقيقة للسرطان",
        shortDesc:
          "مجالس الأورام متعددة التخصصات، جراحة الأورام الروبوتية، العلاج الموجه والمناعي، فحص PET-CT والعلاج الإشعاعي الدقيق.",
        overview:
          "رعاية متكاملة للأورام بإشراف مجالس طبية متعددة التخصصات تجمع بين التحليل الجيني الجزيئي والجراحة الروبوتية والعلاج المناعي الموجه والعلاج الإشعاعي الدقيق.",
        procedures: [
          "مجلس الأورام متعدد التخصصات والرأي الطبي الثاني",
          "التصوير المقطعي بالإصدار البوزيتروني PET-CT والتحليل الجيني",
          "جراحة الأورام الروبوتية وطفيفة التوغل",
          "العلاج الموجه والعلاج المناعي الحديث",
          "العلاج الإشعاعي الدقيق IMRT / TrueBeam / CyberKnife",
          "أمراض الدم والأورام والرعاية الداعمة",
        ],
        process: [
          {
            step: "01",
            title: "مراجعة الخزعة وصور PET-CT",
            desc: "رفع تقارير الأنسجة والأشعة لتقييمها من مجلس الأورام.",
          },
          {
            step: "02",
            title: "خطة مجلس الأورام المخصصة",
            desc: "تصميم بروتوكول مشترك بين جراحي الأورام وأطباء العلاج الإشعاعي والدوائي.",
          },
          {
            step: "03",
            title: "تسهيل السفر وتأكيد التشخيص",
            desc: "دعم عاجل للتأشيرة والنقل وإجراء الفحوصات التأكيدية.",
          },
          {
            step: "04",
            title: "تنفيذ خطة العلاج الدقيقة",
            desc: "إجراء الجراحة أو العلاج المناعي أو الإشعاعي بعناية متكاملة.",
          },
          {
            step: "05",
            title: "الاستمرارية والمتابعة عن بُعد",
            desc: "تسليم ملف طبي مترجم ومتابعة مستمرة مع فريق الأورام.",
          },
        ],
      },
    },
  },
  {
    slug: "orthopedics",
    order: 13,
    icon: "Bone",
    accent: "from-sky-500/20 to-indigo-500/20",
    duration: "7–14 days",
    destinations: ["Baku", "Istanbul", "Berlin", "Naftalan"],
    partnerClinics: [
      {
        name: "Prof. Dr. Kerem Aydın",
        city: "Istanbul",
        country: "Türkiye",
        accreditation: "Robotic Orthopedics & Spine Surgery",
        networkSlug: "keremaydin",
      },
      {
        name: "Charité Partner Spine & Neuro Institute",
        city: "Berlin",
        country: "Germany",
        accreditation: "Spine Microsurgery & Robotic Rehab",
        networkSlug: "berlinneuro",
      },
    ],
    i18n: {
      en: {
        title: "Orthopedics & Spine Surgery",
        shortDesc:
          "Robotic knee & hip replacement, arthroscopic sports injury repair, scoliosis & spine microsurgery, and joint preservation.",
        overview:
          "Restore pain-free mobility with MAKO robotic-assisted joint replacement, minimally invasive arthroscopy, and endoscopic spine surgery paired with structured physiotherapy and Naftalan recovery options.",
        procedures: [
          "MAKO Robotic Total Knee & Hip Replacement",
          "Arthroscopic ACL, Meniscus & Rotator Cuff Repair",
          "Endoscopic Spine Microdiscectomy & Decompression",
          "Scoliosis & Complex Spinal Deformity Correction",
          "Joint Preservation, Cartilage & Stem-Cell / PRP Therapy",
          "Pediatric Orthopedics & Limb Reconstruction",
        ],
        process: [
          {
            step: "01",
            title: "MRI / X-Ray Evaluation",
            desc: "Share joint or spine DICOM scans for orthopedic surgeon evaluation.",
          },
          {
            step: "02",
            title: "Online Surgical Consultation",
            desc: "Review implant brands, robotic precision options, and recovery duration.",
          },
          {
            step: "03",
            title: "Pre-Op Planning & 3D Mapping",
            desc: "Digital templating for exact implant alignment prior to surgery.",
          },
          {
            step: "04",
            title: "Procedure & Early Mobilization",
            desc: "Minimally invasive surgery with next-day supervised walking therapy.",
          },
          {
            step: "05",
            title: "Rehabilitation & Home Recovery Plan",
            desc: "Optional Naftalan/Ganja rehab extension plus guided home exercises.",
          },
        ],
      },
      az: {
        title: "Ortopediya və Onurğa Cərrahiyyəsi",
        shortDesc:
          "Robotik diz və bud-çanaq endoprotezləşdirilməsi, idman zədələrinin artroskopiyası, skolioz və onurğa mikrocərrahiyyəsi.",
        overview:
          "MAKO robotik oynaq endoprotezləşdirilməsi, minimal invaziv artroskopiya və endoskopik onurğa cərrahiyyəsi ilə ağrısız hərəkət azadlığınızı bərpa edin.",
        procedures: [
          "MAKO Robotik Diz və Bud-Çanaq Endoprotezləşdirilməsi",
          "Artroskopik çarpaz bağ (ACL), menisk və çiyin bərpası",
          "Endoskopik disk yırtığı mikrocərrahiyyəsi",
          "Skolioz və onurğa deformasiyalarının korreksiyası",
          "Oynaq qoruyucu terapiya, qığırdaq bərpası və PRP",
          "Uşaq ortopediyası və travmatoloji rekonstruksiya",
        ],
        process: [
          {
            step: "01",
            title: "MRT və Rentgen Təhlili",
            desc: "Oynaq və ya onurğa görüntülərinizi ortopedik qiymətləndirmə üçün göndərin.",
          },
          {
            step: "02",
            title: "Onlayn Cərrah Konsultasiyası",
            desc: "Protez markaları, robotik üsul və bərpa planı müzakirə olunur.",
          },
          {
            step: "03",
            title: "3D Planlaşdırma və Hazırlıq",
            desc: "Əməliyyat öncəsi dəqiq rəqəmsal ölçü və planlama.",
          },
          {
            step: "04",
            title: "Əməliyyat və Erkən Hərəkət",
            desc: "Minimal invaziv müdaxilə və ertəsi gün fizioterapevtlə ilk addımlar.",
          },
          {
            step: "05",
            title: "Reabilitasiya və Ev Proqramı",
            desc: "İstəyə bağlı Naftalan/Gəncə reabilitasiyası və davamlı nəzarət.",
          },
        ],
      },
      ru: {
        title: "Ортопедия и хирургия позвоночника",
        shortDesc:
          "Роботизированное эндопротезирование коленей и тазобедренных суставов, артроскопия, микрохирургия позвоночника и лечение сколиоза.",
        overview:
          "Верните свободу движений без боли благодаря роботизированному эндопротезированию MAKO, малоинвазивной артроскопии и эндоскопической хирургии позвоночника с курсом реабилитации.",
        procedures: [
          "Роботизированное эндопротезирование колена и тазобедренного сустава (MAKO)",
          "Артроскопия ПКС, мениска и плечевого сустава",
          "Эндоскопическая микродискэктомия и декомпрессия",
          "Коррекция сколиоза и деформаций позвоночника",
          "Органосохраняющее лечение суставов и PRP-терапия",
          "Детская ортопедия и реконструктивная хирургия",
        ],
        process: [
          {
            step: "01",
            title: "Оценка МРТ и рентгена",
            desc: "Отправьте снимки DICOM для разбора ведущим ортопедом.",
          },
          {
            step: "02",
            title: "Онлайн-консультация с хирургом",
            desc: "Выбор эндопротеза, методики и сроков восстановления.",
          },
          {
            step: "03",
            title: "3D-планирование операции",
            desc: "Цифровое моделирование для точной установки импланта.",
          },
          {
            step: "04",
            title: "Операция и ранняя активизация",
            desc: "Щадящая операция и первые шаги с реабилитологом уже на следующий день.",
          },
          {
            step: "05",
            title: "Реабилитация и сопровождение",
            desc: "Возможность курса в Нафталане и программа упражнений дома.",
          },
        ],
      },
      ar: {
        title: "جراحة العظام والعمود الفقري",
        shortDesc:
          "تبديل مفصل الركبة والورك بالروبوت، جراحة الإصابات الرياضية بالمنظار، الجراحة المجهرية للعمود الفقري وعلاج الجنف.",
        overview:
          "استعد حركتك بدون ألم عبر تبديل المفاصل بمساعدة روبوت MAKO وجراحة المناظير والعمود الفقري طفيفة التوغل مع برامج إعادة تأهيل متكاملة.",
        procedures: [
          "تبديل مفصل الركبة والورك بروبوت MAKO",
          "ترميم الرباط الصليبي والغضروف والكتف بالمنظار",
          "جراحة الديسك والعمود الفقري بالمنظار والمجهر",
          "تصحيح الجنف وتشوهات العمود الفقري",
          "الحفاظ على المفاصل وحقن البلازما والخلايا الجذعية",
          "جراحة عظام الأطفال وترميم الأطراف",
        ],
        process: [
          {
            step: "01",
            title: "تقييم الرنين المغناطيسي والأشعة",
            desc: "مشاركة صور المفاصل أو العمود الفقري مع جراح العظام.",
          },
          {
            step: "02",
            title: "استشارة جراحية عن بُعد",
            desc: "مناقشة نوع المفصل والتقنية الروبوتية وفترة التعافي.",
          },
          {
            step: "03",
            title: "التخطيط ثلاثي الأبعاد قبل العملية",
            desc: "قياسات رقمية دقيقة لضمان أفضل محاذاة للمفصل.",
          },
          {
            step: "04",
            title: "العملية والمشي المبكر",
            desc: "جراحة دقيقة مع بدء العلاج الطبيعي في اليوم التالي.",
          },
          {
            step: "05",
            title: "إعادة التأهيل والمتابعة المنزلية",
            desc: "خيار التأهيل في نفطلان مع برنامج تمارين موجه في المنزل.",
          },
        ],
      },
    },
  },
  {
    slug: "neurosurgery",
    order: 14,
    icon: "Brain",
    accent: "from-violet-500/20 to-ark-800/20",
    duration: "7–14 days",
    destinations: ["Berlin", "Istanbul", "Baku"],
    partnerClinics: [
      {
        name: "Charité Partner Spine & Neuro Institute",
        city: "Berlin",
        country: "Germany",
        accreditation: "Neuronavigation · Intraoperative MRI",
        networkSlug: "berlinneuro",
      },
      {
        name: "Caspian International Medical Center",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "JCI Accredited · Neurosciences Center",
        networkSlug: "caspianmedical",
      },
    ],
    i18n: {
      en: {
        title: "Neurosurgery & Neurology",
        shortDesc:
          "Micro-neurosurgery, brain & pituitary tumors, deep brain stimulation (DBS), Gamma Knife radiosurgery, and cerebrovascular care.",
        overview:
          "Complex cranial, spinal, and neurological cases matched with internationally renowned neurosurgical institutes featuring intraoperative MRI, neuronavigation, and neuromonitoring.",
        procedures: [
          "Neuronavigation-Guided Brain & Pituitary Tumor Surgery",
          "Gamma Knife & CyberKnife Stereotactic Radiosurgery",
          "Deep Brain Stimulation (DBS) for Parkinson's & Tremor",
          "Cerebrovascular Aneurysm Coiling & Micro-Clipping",
          "Epilepsy Surgery & Advanced Video-EEG Diagnostics",
          "Peripheral Nerve & Complex Spine Neurosurgery",
        ],
        process: [
          {
            step: "01",
            title: "Neuro-Imaging & Case Upload",
            desc: "Submit brain/spine MRI, CT angiography, and neurological reports securely.",
          },
          {
            step: "02",
            title: "Senior Neurosurgeon Review",
            desc: "Receive an expert surgical or radiosurgical recommendation within 48 hours.",
          },
          {
            step: "03",
            title: "Telemedicine & Surgical Strategy",
            desc: "Meet your neurosurgeon online to review risks, outcomes, and hospital stay.",
          },
          {
            step: "04",
            title: "High-Precision Procedure & Neuro-ICU",
            desc: "Performed with intraoperative neuromonitoring and specialized neuro-intensive care.",
          },
          {
            step: "05",
            title: "Neuro-Rehabilitation & Follow-up",
            desc: "Structured recovery support and remote post-op imaging reviews.",
          },
        ],
      },
      az: {
        title: "Neyrocərrahiyyə və Nevrologiya",
        shortDesc:
          "Mikro-neyrocərrahiyyə, beyin və hipofiz şişləri, dərin beyin stimulyasiyası (DBS), Gamma Knife və beyin-damar müalicəsi.",
        overview:
          "İntraoperativ MRT, neyronaviqasiya və neyromonitorinqlə təchiz olunmuş aparıcı beynəlxalq neyrocərrahiyyə mərkəzlərində mürəkkəb beyin, onurğa və nevroloji halların müalicəsi.",
        procedures: [
          "Neyronaviqasiya ilə beyin və hipofiz şişlərinin əməliyyatı",
          "Gamma Knife və CyberKnife stereotaktik radiocərrahiyyə",
          "Parkinson və tremor üçün Dərin Beyin Stimulyasiyası (DBS)",
          "Beyin anevrizmalarının endovaskulyar və mikro-klipləmə müalicəsi",
          "Epilepsiya cərrahiyyəsi və Video-EEQ diaqnostikası",
          "Periferik sinir və mürəkkəb onurğa neyrocərrahiyyəsi",
        ],
        process: [
          {
            step: "01",
            title: "Neyro-Görüntülərin Yüklənməsi",
            desc: "Beyin və onurğa MRT, KT-angioqrafiya və nevroloji sənədlərin göndərilməsi.",
          },
          {
            step: "02",
            title: "Aparıcı Neyrocərrah Rəyi",
            desc: "48 saat ərzində dəqiq cərrahi və ya radiocərrahi təklif.",
          },
          {
            step: "03",
            title: "Onlayn Konsultasiya",
            desc: "Neyrocərrahla əməliyyat strategiyası və bərpa müddətinin müzakirəsi.",
          },
          {
            step: "04",
            title: "Yüksək Dəqiqlikli Əməliyyat",
            desc: "Neyromonitorinq altında icra və ixtisaslaşmış neyroreanimasiya.",
          },
          {
            step: "05",
            title: "Neyroreabilitasiya və İzləmə",
            desc: "Bərpa dəstəyi və əməliyyat sonrası MRT nəticələrinin onlayn yoxlanışı.",
          },
        ],
      },
      ru: {
        title: "Нейрохирургия и неврология",
        shortDesc:
          "Микронейрохирургия, опухоли мозга и гипофиза, глубокая стимуляция мозга (DBS), Гамма-нож и сосудистая нейрохирургия.",
        overview:
          "Лечение сложных заболеваний головного мозга, позвоночника и нервной системы в ведущих нейрохирургических центрах с интраоперационной МРТ и нейронавигацией.",
        procedures: [
          "Операции опухолей мозга и гипофиза с нейронавигацией",
          "Стереотаксическая радиохирургия Gamma Knife / CyberKnife",
          "Глубокая стимуляция мозга (DBS) при болезни Паркинсона",
          "Эндоваскулярное лечение и клипирование аневризм",
          "Хирургия эпилепсии и видео-ЭЭГ мониторинг",
          "Хирургия периферических нервов и спинного мозга",
        ],
        process: [
          {
            step: "01",
            title: "Загрузка МРТ и заключений",
            desc: "Передача снимков МРТ/КТ и выписок невролога.",
          },
          {
            step: "02",
            title: "Оценка ведущего нейрохирурга",
            desc: "Экспертное заключение по операции или радиохирургии за 48 часов.",
          },
          {
            step: "03",
            title: "Видеоконсультация и стратегия",
            desc: "Обсуждение рисков, тактики и длительности госпитализации.",
          },
          {
            step: "04",
            title: "Высокоточная операция",
            desc: "Проведение под нейромониторингом с наблюдением в нейрореанимации.",
          },
          {
            step: "05",
            title: "Нейрореабилитация и контроль",
            desc: "Восстановление и дистанционная проверка контрольных снимков.",
          },
        ],
      },
      ar: {
        title: "جراحة المخ والأعصاب",
        shortDesc:
          "الجراحة المجهرية لأورام الدماغ والغدة النخامية، التحفيز العميق للدماغ (DBS)، الجراحة الإشعاعية Gamma Knife وأمراض الأوعية الدماغية.",
        overview:
          "تنسيق الحالات الدقيقة للمخ والأعصاب والعمود الفقري مع أرقى معاهد جراحة الأعصاب المجهزة بالرنين المغناطيسي أثناء الجراحة والملاحة العصبية.",
        procedures: [
          "جراحة أورام الدماغ والغدة النخامية بالملاحة العصبية",
          "الجراحة الإشعاعية الدقيقة Gamma Knife وCyberKnife",
          "التحفيز العميق للدماغ (DBS) لمرض باركنسون والرعاش",
          "علاج تمدد الأوعية الدماغية بالقسطرة أو الجراحة المجهرية",
          "جراحة الصرع وتخطيط الدماغ بالفيديو",
          "جراحة الأعصاب الطرفية والحبل الشوكي",
        ],
        process: [
          {
            step: "01",
            title: "رفع صور الرنين والتقارير العصبية",
            desc: "مشاركة صور الدماغ والعمود الفقري بشكل آمن وسري.",
          },
          {
            step: "02",
            title: "تقييم جراح أعصاب استشاري",
            desc: "استلام التوصية الجراحية أو الإشعاعية خلال 48 ساعة.",
          },
          {
            step: "03",
            title: "استشارة أونلاين وخطة الإجراء",
            desc: "شرح تفاصيل العملية والتوقعات وفترة الإقامة في المستشفى.",
          },
          {
            step: "04",
            title: "إجراء عالي الدقة وعناية عصبية مركزة",
            desc: "تنفيذ العملية تحت المراقبة العصبية الدقيقة.",
          },
          {
            step: "05",
            title: "التأهيل العصبي والمتابعة عن بُعد",
            desc: "برامج تعافي متخصصة ومراجعة صور المتابعة بعد العودة.",
          },
        ],
      },
    },
  },
  {
    slug: "bariatric-surgery",
    order: 15,
    icon: "Scale",
    accent: "from-emerald-500/20 to-teal-500/20",
    duration: "5–7 days",
    destinations: ["Baku", "Istanbul"],
    partnerClinics: [
      {
        name: "Caspian International Medical Center",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "JCI Accredited · Metabolic Surgery Unit",
        networkSlug: "caspianmedical",
      },
      {
        name: "Bosphorus Smile & Aesthetic Clinic",
        city: "Istanbul",
        country: "Türkiye",
        accreditation: "IFSO Protocol Partner Center",
        networkSlug: "bosphorussmile",
      },
    ],
    i18n: {
      en: {
        title: "Bariatric & Metabolic Surgery",
        shortDesc:
          "Laparoscopic gastric sleeve, gastric bypass, type 2 diabetes metabolic surgery, gastric balloon, and 12-month dietitian follow-up.",
        overview:
          "Safe, minimally invasive weight-loss and metabolic procedures performed by experienced bariatric surgeons—paired with comprehensive pre-op screening and long-term nutritional coaching.",
        procedures: [
          "Laparoscopic Gastric Sleeve (Sleeve Gastrectomy)",
          "Roux-en-Y & Mini Gastric Bypass",
          "Metabolic Surgery for Type 2 Diabetes",
          "Non-Surgical Swallowable / Endoscopic Gastric Balloon",
          "Revision Bariatric Surgery",
          "12-Month Clinical Dietitian & Metabolic Follow-up",
        ],
        process: [
          {
            step: "01",
            title: "BMI & Metabolic Profile Review",
            desc: "Assess height, weight, medical history, and diabetes/metabolic goals.",
          },
          {
            step: "02",
            title: "Bariatric Surgeon & Dietitian Video Call",
            desc: "Choose between gastric sleeve, bypass, or non-surgical gastric balloon.",
          },
          {
            step: "03",
            title: "Comprehensive Pre-Op Screening",
            desc: "Endoscopy, cardiology, pulmonology, and lab panel completed on Day 1.",
          },
          {
            step: "04",
            title: "Laparoscopic Procedure & Inpatient Stay",
            desc: "Minimally invasive keyhole procedure with 2–3 nights of attentive nursing care.",
          },
          {
            step: "05",
            title: "12-Month Nutrition & Weight Coaching",
            desc: "Personalized phased meal plans and ongoing remote dietitian check-ins.",
          },
        ],
      },
      az: {
        title: "Bariatrik və Metabolik Cərrahiyyə",
        shortDesc:
          "Laparoskopik mədəkiçiltmə (Sleeve), qastrik bypass, 2-ci tip diabet əməliyyatı, mədə balonu və 12 aylıq dietoloq dəstəyi.",
        overview:
          "Təcrübəli bariatrik cərrahlar tərəfindən icra olunan təhlükəsiz laparoskopik arıqlama və metabolik əməliyyatlar, əməliyyatöncəsi tam yoxlanış və 12 aylıq dietoloq nəzarəti ilə.",
        procedures: [
          "Laparoskopik Mədəkiçiltmə (Sleeve Qastrektomiya)",
          "Roux-en-Y və Mini Qastrik Bypass",
          "2-ci Tip Şəkərli Diabet üçün Metabolik Cərrahiyyə",
          "Əməliyyatsız Endoskopik və Udulan Mədə Balonu",
          "Revizion Bariatrik Cərrahiyyə",
          "12 Aylıq Klinik Dietoloq və Metabolik İzləmə",
        ],
        process: [
          {
            step: "01",
            title: "BKİ və Metabolik Qiymətləndirmə",
            desc: "Boy, çəki, tibbi tarixçə və sağlamlıq hədəflərinizin analizi.",
          },
          {
            step: "02",
            title: "Cərrah və Dietoloqla Onlayn Görüş",
            desc: "Mədəkiçiltmə, bypass və ya mədə balonu arasında ən uyğun metodun seçimi.",
          },
          {
            step: "03",
            title: "Tam Əməliyyatöncəsi Müayinə",
            desc: "Endoskopiya, kardiologiya və laboratoriya yoxlanışı 1 gündə tamamlanır.",
          },
          {
            step: "04",
            title: "Laparoskopik Əməliyyat və Stasionar",
            desc: "Minimal invaziv üsulla icra və 2–3 gecə peşəkar tibbi nəzarət.",
          },
          {
            step: "05",
            title: "12 Aylıq Qidalanma Dəstəyi",
            desc: "Mərhələli qidalanma planı və daimi onlayn dietoloq nəzarəti.",
          },
        ],
      },
      ru: {
        title: "Бариатрическая и метаболическая хирургия",
        shortDesc:
          "Лапароскопическая рукавная резекция желудка, гастрошунтирование, метаболическая хирургия диабета 2 типа и желудочный баллон.",
        overview:
          "Безопасные малоинвазивные бариатрические и метаболические операции с полным предоперационным обследованием и 12-месячным сопровождением диетолога.",
        procedures: [
          "Лапароскопическая рукавная резекция (Sleeve)",
          "Гастрошунтирование (Roux-en-Y и мини-шунтирование)",
          "Метаболическая хирургия диабета 2 типа",
          "Безоперационный и эндоскопический желудочный баллон",
          "Ревизионная бариатрическая хирургия",
          "12-месячное сопровождение клинического диетолога",
        ],
        process: [
          {
            step: "01",
            title: "Оценка ИМТ и анализов",
            desc: "Анализ параметров здоровья и сопутствующих заболеваний.",
          },
          {
            step: "02",
            title: "Онлайн-консультация с бариатрическим хирургом",
            desc: "Подбор оптимальной методики снижения веса.",
          },
          {
            step: "03",
            title: "Полное обследование за 1 день",
            desc: "Гастроскопия, кардиоскрининг и лабораторные панели.",
          },
          {
            step: "04",
            title: "Лапароскопическая операция",
            desc: "Щадящая операция и 2–3 дня наблюдения в стационаре.",
          },
          {
            step: "05",
            title: "Поддержка диетолога 12 месяцев",
            desc: "Поэтапный план питания и регулярный дистанционный контроль.",
          },
        ],
      },
      ar: {
        title: "جراحات السمنة والتمثيل الغذائي",
        shortDesc:
          "تكميم المعدة بالمنظار، تحويل المسار، الجراحة الأيضية للسكري من النوع الثاني، بالون المعدة ومتابعة تغذية لمدة 12 شهراً.",
        overview:
          "إجراءات آمنة وطفيفة التوغل لإنقاص الوزن وعلاج السكري الأيضي على يد جراحي سمنة خبراء مع فحوصات شاملة ومتابعة غذائية طويلة الأمد.",
        procedures: [
          "تكميم المعدة بالمنظار (Gastric Sleeve)",
          "تحويل مسار المعدة الكلاسيكي والمصغر",
          "الجراحة الأيضية لمرضى السكري من النوع الثاني",
          "بالون المعدة بالمنظار أو الكبسولة الذكية بدون جراحة",
          "جراحات السمنة التصحيحية",
          "متابعة أخصائي التغذية لمدة 12 شهراً",
        ],
        process: [
          {
            step: "01",
            title: "تقييم مؤشر كتلة الجسم والحالة الصحية",
            desc: "مراجعة الوزن والطول والتاريخ الطبي والأهداف الصحية.",
          },
          {
            step: "02",
            title: "استشارة أونلاين مع جراح السمنة",
            desc: "اختيار الأنسب بين التكميم أو تحويل المسار أو البالون.",
          },
          {
            step: "03",
            title: "الفحوصات الشاملة قبل العملية",
            desc: "تنظير المعدة وفحوصات القلب والتحاليل في اليوم الأول.",
          },
          {
            step: "04",
            title: "إجراء المنظار والإقامة بالمستشفى",
            desc: "جراحة دقيقة مع رعاية طبية لمدة 2–3 ليالٍ.",
          },
          {
            step: "05",
            title: "برنامج التغذية لمدة 12 شهراً",
            desc: "خطط غذائية مرحلية ومتابعة مستمرة عن بُعد.",
          },
        ],
      },
    },
  },
  {
    slug: "urology",
    order: 16,
    icon: "Stethoscope",
    accent: "from-cyan-500/20 to-sea-500/20",
    duration: "4–8 days",
    destinations: ["Baku", "Istanbul", "Berlin"],
    partnerClinics: [
      {
        name: "Caspian International Medical Center",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "JCI Accredited · Robotic & Laser Urology",
        networkSlug: "caspianmedical",
      },
    ],
    i18n: {
      en: {
        title: "Urology & Andrology",
        shortDesc:
          "HoLEP laser prostate therapy, robotic uro-oncology, laser kidney stone removal (RIRS), male infertility, and reconstructive urology.",
        overview:
          "Modern minimally invasive urology and andrology care utilizing Holmium laser technology, flexible ureteroscopy, and robotic-assisted surgery with complete privacy and rapid recovery.",
        procedures: [
          "HoLEP & Rezum Minimally Invasive Prostate Treatment",
          "Robotic Prostate & Kidney Cancer Surgery",
          "Flexible Laser Kidney Stone Removal (RIRS / PCNL)",
          "Microscopic Varicocele & Male Fertility Surgery",
          "Urogynecology & Urinary Incontinence Solutions",
          "Andrology & Reconstructive Urology Procedures",
        ],
        process: [
          {
            step: "01",
            title: "PSA, Ultrasound & CT Review",
            desc: "Confidential review of urological labs, MRI, or stone CT imaging.",
          },
          {
            step: "02",
            title: "Private Urologist Telemedicine",
            desc: "Discuss laser or robotic treatment options with a senior urologist.",
          },
          {
            step: "03",
            title: "Pre-Op Diagnostics & Clearance",
            desc: "Rapid same-day uroflowmetry, labs, and imaging confirmation.",
          },
          {
            step: "04",
            title: "Minimally Invasive Laser / Robotic Care",
            desc: "Short hospital stay with minimal discomfort and fast recovery.",
          },
          {
            step: "05",
            title: "Confidential Follow-up & Prevention",
            desc: "Translated medical records and remote recovery check-ins.",
          },
        ],
      },
      az: {
        title: "Urologiya və Andrologiya",
        shortDesc:
          "HoLEP lazer prostat müalicəsi, robotik uro-onkologiya, böyrək daşlarının lazerlə çıxarılması (RIRS) və andrologiya.",
        overview:
          "Holmium lazer texnologiyası, elastik ureteroskopiya və robotik cərrahiyyə ilə tam məxfilik və sürətli bərpa təmin edən müasir urologiya və andrologiya xidmətləri.",
        procedures: [
          "HoLEP və Rezum minimal invaziv prostat müalicəsi",
          "Robotik prostat və böyrək onkocərrahiyyəsi",
          "Böyrək daşlarının lazerlə çıxarılması (RIRS / PCNL)",
          "Mikroskopik varikosele və kişi sonsuzluğu cərrahiyyəsi",
          "Sidik qaçırma və uroginekoloji müalicələr",
          "Andrologiya və rekonstruktiv urologiya",
        ],
        process: [
          {
            step: "01",
            title: "PSA, USM və KT Təhlili",
            desc: "Uroloji analiz və görüntülərin tam məxfiliklə qiymətləndirilməsi.",
          },
          {
            step: "02",
            title: "Uroloqla Məxfi Onlayn Görüş",
            desc: "Lazer və ya robotik müalicə metodlarının müzakirəsi.",
          },
          {
            step: "03",
            title: "Proseduröncəsi Diaqnostika",
            desc: "Eyni gündə urofloumetriya, analizlər və təsdiq müayinəsi.",
          },
          {
            step: "04",
            title: "Minimal İnvaziv Lazer / Robotik Müdaxilə",
            desc: "Qısa stasionar müddəti və sürətli bərpa.",
          },
          {
            step: "05",
            title: "Məxfi İzləmə və Profilaktika",
            desc: "Tərcümə olunmuş sənədlər və onlayn həkim nəzarəti.",
          },
        ],
      },
      ru: {
        title: "Урология и андрология",
        shortDesc:
          "Лазерное лечение простаты HoLEP, роботическая уроонкология, лазерное удаление камней почек (RIRS) и андрология.",
        overview:
          "Современная малоинвазивная урология с применением гольмиевого лазера, гибкой уретероскопии и роботической хирургии с полной конфиденциальностью.",
        procedures: [
          "Лазерное лечение простаты HoLEP и Rezum",
          "Роботическая хирургия рака простаты и почек",
          "Гибкое лазерное удаление камней почек (RIRS / PCNL)",
          "Микрохирургия варикоцеле и мужского бесплодия",
          "Лечение недержания мочи и урогинекология",
          "Андрология и реконструктивная урология",
        ],
        process: [
          {
            step: "01",
            title: "Оценка ПСА, УЗИ и КТ",
            desc: "Конфиденциальный разбор анализов и снимков урологом.",
          },
          {
            step: "02",
            title: "Онлайн-консультация с урологом",
            desc: "Выбор лазерной или роботической методики.",
          },
          {
            step: "03",
            title: "Диагностика перед процедурой",
            desc: "Урофлоуметрия и анализы за 1 день.",
          },
          {
            step: "04",
            title: "Лазерное или роботическое лечение",
            desc: "Минимальная травматичность и быстрое восстановление.",
          },
          {
            step: "05",
            title: "Дистанционное наблюдение",
            desc: "Перевод выписки и рекомендации по профилактике.",
          },
        ],
      },
      ar: {
        title: "المسالك البولية وأمراض الذكورة",
        shortDesc:
          "علاج البروستاتا بليزر HoLEP، جراحة أورام المسالك بالروبوت، تفتيت حصوات الكلى بالليزر (RIRS) وأمراض الذكورة.",
        overview:
          "رعاية متقدمة وطفيفة التوغل للمسالك البولية وأمراض الذكورة بتقنيات ليزر الهولميوم والمنظار المرن والجراحة الروبوتية بسرية تامة.",
        procedures: [
          "علاج تضخم البروستاتا بليزر HoLEP وتقنية Rezum",
          "جراحة أورام البروستاتا والكلى بالروبوت",
          "تفتيت واستخراج حصوات الكلى بالليزر المرن (RIRS)",
          "الجراحة المجهرية لدوالي الخصية وخصوبة الذكور",
          "علاج سلس البول وأمراض المسالك النسائية",
          "أمراض الذكورة وجراحة المسالك الترميمية",
        ],
        process: [
          {
            step: "01",
            title: "تقييم تحاليل PSA والأشعة",
            desc: "مراجعة سرية للفحوصات وصور الأشعة المقطعية.",
          },
          {
            step: "02",
            title: "استشارة خاصة عن بُعد مع طبيب المسالك",
            desc: "مناقشة خيارات الليزر أو الروبوت المناسبة لحالتك.",
          },
          {
            step: "03",
            title: "فحوصات سريعة قبل الإجراء",
            desc: "إتمام التحاليل وتخطيط التدفق في يوم واحد.",
          },
          {
            step: "04",
            title: "العلاج بالليزر أو الروبوت",
            desc: "إقامة قصيرة في المستشفى وتعافٍ سريع ومريح.",
          },
          {
            step: "05",
            title: "متابعة سرية بعد العودة",
            desc: "تقارير مترجمة وإرشادات وقائية مستمرة.",
          },
        ],
      },
    },
  },
  {
    slug: "ent",
    order: 17,
    icon: "Ear",
    accent: "from-amber-500/20 to-sea-500/20",
    duration: "4–7 days",
    destinations: ["Baku", "Istanbul"],
    partnerClinics: [
      {
        name: "Caspian International Medical Center",
        city: "Baku",
        country: "Azerbaijan",
        accreditation: "JCI Accredited · Micro-ENT & Audiology",
        networkSlug: "caspianmedical",
      },
    ],
    i18n: {
      en: {
        title: "ENT (Otorhinolaryngology)",
        shortDesc:
          "Endoscopic sinus surgery (FESS), septoplasty & functional rhinoplasty, cochlear implants, sleep apnea treatment, and pediatric ENT.",
        overview:
          "Precision ear, nose, throat, and head-and-neck surgery utilizing high-definition endoscopy, laser microsurgery, and modern audiology diagnostics for adults and children.",
        procedures: [
          "Functional Endoscopic Sinus Surgery (FESS)",
          "Septoplasty & Functional Breathing Rhinoplasty",
          "Microscopic Ear Surgery & Cochlear Implantation",
          "Snoring & Obstructive Sleep Apnea Surgery",
          "Pediatric Tonsillectomy & Adenoidectomy (Coblation)",
          "Voice Microsurgery, Thyroid & Head-Neck ENT Care",
        ],
        process: [
          {
            step: "01",
            title: "Sinus CT / Audiogram Evaluation",
            desc: "Share ENT imaging, hearing tests, or specialist notes for assessment.",
          },
          {
            step: "02",
            title: "Online ENT Specialist Consultation",
            desc: "Review endoscopic or microscopic surgical options and expected recovery.",
          },
          {
            step: "03",
            title: "Endoscopic Exam & Pre-Op Check",
            desc: "Painless office endoscopy and anesthesia readiness on arrival.",
          },
          {
            step: "04",
            title: "Precision ENT Procedure",
            desc: "Minimally invasive coblation, laser, or endoscopic intervention.",
          },
          {
            step: "05",
            title: "Post-Op Control & Clear Breathing",
            desc: "Splint/dressing removal before travel and remote ENT follow-up.",
          },
        ],
      },
      az: {
        title: "LOR (Otorinolarinqologiya)",
        shortDesc:
          "Endoskopik sinus cərrahiyyəsi (FESS), septoplastika, koxlear implantasiya, yuxu apnesi müalicəsi və uşaq LOR xidmətləri.",
        overview:
          "Yüksək dəqiqlikli endoskopiya, koblasiya və mikrocərrahiyyə texnologiyaları ilə böyüklər və uşaqlar üçün qulaq, burun, boğaz və baş-boyun müalicəsi.",
        procedures: [
          "Funksional Endoskopik Sinus Cərrahiyyəsi (FESS)",
          "Septoplastika və funksional nəfəs rinoplastikası",
          "Mikroskopik qulaq cərrahiyyəsi və koxlear implant",
          "Xoruldama və yuxu apnesi müalicəsi",
          "Uşaq badamcıq və adenoid əməliyyatları (Koblasiya)",
          "Səs telləri mikrocərrahiyyəsi və baş-boyun LOR müalicəsi",
        ],
        process: [
          {
            step: "01",
            title: "Sinus KT və Audioqram Təhlili",
            desc: "LOR görüntüləri və eşitmə testlərinizin mütəxəssis tərəfindən qiymətləndirilməsi.",
          },
          {
            step: "02",
            title: "Onlayn LOR Həkim Konsultasiyası",
            desc: "Endoskopik və ya mikroskopik müalicə planının dəqiqləşdirilməsi.",
          },
          {
            step: "03",
            title: "Endoskopik Müayinə və Hazırlıq",
            desc: "Klinikada ağrısız endoskopiya və anesteziya yoxlanışı.",
          },
          {
            step: "04",
            title: "Dəqiq LOR Müdaxiləsi",
            desc: "Koblasiya, lazer və ya endoskopik üsulla minimal invaziv prosedur.",
          },
          {
            step: "05",
            title: "Nəzarət Müayinəsi və Bərpa",
            desc: "Səfər öncəsi yoxlanış və onlayn həkim dəstəyi.",
          },
        ],
      },
      ru: {
        title: "ЛОР (Оториноларингология)",
        shortDesc:
          "Эндоскопическая хирургия пазух (FESS), септопластика, кохлеарная имплантация, лечение апноэ сна и детская оториноларингология.",
        overview:
          "Точная хирургия уха, горла, носа и головы-шеи с использованием эндоскопии высокого разрешения, коблации и микрохирургии для взрослых и детей.",
        procedures: [
          "Функциональная эндоскопическая хирургия пазух (FESS)",
          "Септопластика и функциональная ринопластика",
          "Микрохирургия уха и кохлеарная имплантация",
          "Лечение храпа и обструктивного апноэ сна",
          "Щадящее удаление аденоидов и миндалин (коблация)",
          "Микрохирургия голосовых связок и ЛОР-онкология",
        ],
        process: [
          {
            step: "01",
            title: "Оценка КТ пазух и аудиограммы",
            desc: "Анализ снимков и результатов слуха ЛОР-хирургом.",
          },
          {
            step: "02",
            title: "Онлайн-консультация ЛОР-врача",
            desc: "Выбор щадящего метода лечения и сроков пребывания.",
          },
          {
            step: "03",
            title: "Эндоскопический осмотр",
            desc: "Точная диагностика и подготовка в день приезда.",
          },
          {
            step: "04",
            title: "Эндоскопическая или лазерная операция",
            desc: "Малоинвазивная процедура с комфортным восстановлением.",
          },
          {
            step: "05",
            title: "Контрольный осмотр перед вылетом",
            desc: "Снятие сплинтов и дистанционное сопровождение.",
          },
        ],
      },
      ar: {
        title: "الأنف والأذن والحنجرة (ENT)",
        shortDesc:
          "جراحة الجيوب الأنفية بالمنظار (FESS)، تعديل الحاجز الأنفي، زراعة القوقعة، علاج انقطاع النفس النومي وطب الأنف والأذن للأطفال.",
        overview:
          "جراحة دقيقة للأذن والأنف والحنجرة باستخدام المناظير عالية الدقة وتقنيات الليزر والكوبليشن للكبار والأطفال.",
        procedures: [
          "جراحة الجيوب الأنفية الوظيفية بالمنظار (FESS)",
          "تعديل الحاجز الأنفي وتحسين التنفس الوظيفي",
          "جراحة الأذن المجهرية وزراعة القوقعة",
          "علاج الشخير وانقطاع النفس أثناء النوم",
          "استئصال اللوزتين واللحمية للأطفال بتقنية الكوبليشن",
          "جراحة الأحبال الصوتية الدقيقة وأمراض الرأس والعنق",
        ],
        process: [
          {
            step: "01",
            title: "تقييم أشعة الجيوب وتخطيط السمع",
            desc: "مراجعة صور الجيوب الأنفية وفحوصات السمع.",
          },
          {
            step: "02",
            title: "استشارة أونلاين مع أخصائي ENT",
            desc: "مناقشة خيارات المنظار أو الجراحة المجهرية.",
          },
          {
            step: "03",
            title: "فحص المنظار والتحضير",
            desc: "تقييم دقيق بدون ألم وتأكيد الجاهزية للعملية.",
          },
          {
            step: "04",
            title: "إجراء دقيق طفيف التوغل",
            desc: "تنفيذ الإجراء بتقنيات الكوبليشن أو الليزر أو المنظار.",
          },
          {
            step: "05",
            title: "فحص المتابعة قبل السفر",
            desc: "تأكيد الشفاء وإرشادات العناية بعد العودة.",
          },
        ],
      },
    },
  },
  {
    slug: "dermatology",
    order: 18,
    icon: "Sparkles",
    accent: "from-rose-400/20 to-amber-400/20",
    duration: "3–10 days",
    destinations: ["Baku", "Naftalan", "Istanbul"],
    partnerClinics: [
      {
        name: "Naftalan Medical Wellness & Spa Center",
        city: "Naftalan",
        country: "Azerbaijan",
        accreditation: "Psoriasis, Eczema & Medical Dermatology",
        networkSlug: "caspianmedical",
      },
      {
        name: "Bosphorus Smile & Aesthetic Clinic",
        city: "Istanbul",
        country: "Türkiye",
        accreditation: "Clinical & Laser Dermatology",
        networkSlug: "bosphorussmile",
      },
    ],
    i18n: {
      en: {
        title: "Dermatology & Clinical Skin Care",
        shortDesc:
          "Psoriasis & eczema medical programs, digital mole mapping, fractional laser & scar revision, acne treatment, and regenerative skin therapies.",
        overview:
          "Comprehensive clinical and laser dermatology combining board-certified dermatologists, digital dermoscopy, biologic therapies, and Azerbaijan's unique Naftalan therapeutic dermatology protocols.",
        procedures: [
          "Medical Psoriasis, Eczema & Vitiligo Treatment Programs",
          "Digital Full-Body Mole Mapping & Skin Cancer Screening",
          "Fractional CO2 Laser, Acne Scar & Pigmentation Revision",
          "Biologic & Phototherapy (UVB) Protocols",
          "Clinical Allergy Testing & Autoimmune Skin Care",
          "Regenerative PRP, Exosome & Medical Skin Rejuvenation",
        ],
        process: [
          {
            step: "01",
            title: "Skin Photo & History Assessment",
            desc: "Share clinical photos and previous treatments securely with dermatologists.",
          },
          {
            step: "02",
            title: "Online Dermatologist Consultation",
            desc: "Receive a customized clinical, laser, or Naftalan dermatology plan.",
          },
          {
            step: "03",
            title: "Digital Dermoscopy & Diagnostics",
            desc: "High-magnification skin analysis and allergy/immune testing on arrival.",
          },
          {
            step: "04",
            title: "Targeted Clinical or Laser Therapy",
            desc: "Precision laser sessions, phototherapy, or supervised therapeutic baths.",
          },
          {
            step: "05",
            title: "Long-Term Skin Care & Remote Check-ins",
            desc: "Prescription skincare regimen and scheduled remote follow-up reviews.",
          },
        ],
      },
      az: {
        title: "Dermatologiya və Klinik Dəri Müalicəsi",
        shortDesc:
          "Psoriaz və ekzema müalicəsi, rəqəmsal xal xəritələnməsi, fraksional lazer, çapıq və ləkə korreksiyası, regenerativ dəri terapiyası.",
        overview:
          "Rəqəmsal dermatoskopiya, bioloji və lazer müalicələri, eləcə də Azərbaycanın unikal Naftalan dermatoloji proqramlarını birləşdirən klinik dermatologiya xidmətləri.",
        procedures: [
          "Psoriaz, Ekzema və Vitiliqo klinik müalicə proqramları",
          "Rəqəmsal xal xəritələnməsi və dəri skrininqi",
          "Fraksional CO2 lazer, akne çapığı və piqmentasiya müalicəsi",
          "Bioloji terapiya və UVB fototerapiya protokolları",
          "Klinik allergiya testləri və autoimmun dəri baxımı",
          "Regenerativ PRP, Ekzosom və tibbi dəri yeniləmə",
        ],
        process: [
          {
            step: "01",
            title: "Foto və Tarixçə Qiymətləndirməsi",
            desc: "Klinik fotolar və əvvəlki müalicə sənədlərinin dermatoloqlara ötürülməsi.",
          },
          {
            step: "02",
            title: "Onlayn Dermatoloq Konsultasiyası",
            desc: "Klinik, lazer və ya Naftalan müalicə proqramının seçimi.",
          },
          {
            step: "03",
            title: "Rəqəmsal Dermatoskopiya",
            desc: "Yüksək dəqiqlikli dəri analizi və diaqnostik testlər.",
          },
          {
            step: "04",
            title: "Hədəfli Klinik və ya Lazer Terapiya",
            desc: "Lazer seansları, fototerapiya və ya həkim nəzarətli müalicə kursu.",
          },
          {
            step: "05",
            title: "Ev Baxım Planı və Nəzarət",
            desc: "Fərdi tibbi dəri baxım resepti və onlayn təqib.",
          },
        ],
      },
      ru: {
        title: "Дерматология и клиническое лечение кожи",
        shortDesc:
          "Лечение псориаза и экземы, цифровое картирование родинок, фракционный лазер, коррекция рубцов и регенеративная дерматология.",
        overview:
          "Клиническая и лазерная дерматология: цифровая дерматоскопия, биологическая терапия, фототерапия и уникальные дерматологические программы Нафталана.",
        procedures: [
          "Программы лечения псориаза, экземы и витилиго",
          "Цифровое картирование родинок и онкоскрининг кожи",
          "Фракционный CO2-лазер, лечение рубцов постакне и пигментации",
          "Биологическая терапия и фототерапия UVB",
          "Аллергопробы и лечение аутоиммунных дерматозов",
          "Регенеративная PRP- и экзосомная терапия кожи",
        ],
        process: [
          {
            step: "01",
            title: "Оценка фото и анамнеза",
            desc: "Передача снимков и истории болезни дерматологу.",
          },
          {
            step: "02",
            title: "Онлайн-консультация дерматолога",
            desc: "Подбор клинического, лазерного или курортного протокола.",
          },
          {
            step: "03",
            title: "Цифровая дерматоскопия",
            desc: "Детальная диагностика кожи и анализы по прибытии.",
          },
          {
            step: "04",
            title: "Курс лечения или лазерная терапия",
            desc: "Проведение процедур под контролем дерматолога.",
          },
          {
            step: "05",
            title: "Домашний уход и контроль",
            desc: "Индивидуальный план ухода и онлайн-консультации.",
          },
        ],
      },
      ar: {
        title: "الأمراض الجلدية والعناية السريرية بالبشرة",
        shortDesc:
          "برامج علاج الصدفية والإكزيما، فحص الشامات الرقمي، الليزر الجزئي وإزالة الندبات والعلاجات التجديدية للبشرة.",
        overview:
          "رعاية جلدية سريرية وليزرية متكاملة تجمع بين أطباء الجلدية المعتمدين والفحص الرقمي والعلاجات البيولوجية وبرامج نفطلان الفريدة لعلاج الأمراض الجلدية.",
        procedures: [
          "برامج علاج الصدفية والإكزيما والبهاق",
          "خريطة الشامات الرقمية وفحص أورام الجلد",
          "الليزر الجزئي CO2 وعلاج ندبات حب الشباب والتصبغات",
          "العلاج البيولوجي والعلاج الضوئي UVB",
          "اختبارات الحساسية والأمراض الجلدية المناعية",
          "العلاج التجديدي بالبلازما PRP والإكسوسوم",
        ],
        process: [
          {
            step: "01",
            title: "تقييم الصور والتاريخ الطبي",
            desc: "إرسال الصور والعلاجات السابقة لأطباء الجلدية.",
          },
          {
            step: "02",
            title: "استشارة أونلاين مع طبيب الجلدية",
            desc: "تصميم خطة علاج سريرية أو بالليزر أو في نفطلان.",
          },
          {
            step: "03",
            title: "الفحص الرقمي الدقيق للبشرة",
            desc: "تحليل الجلد بالمنظار الرقمي والفحوصات المخبرية.",
          },
          {
            step: "04",
            title: "جلسات العلاج السريري أو الليزر",
            desc: "تنفيذ البروتوكول العلاجي تحت إشراف طبي مباشر.",
          },
          {
            step: "05",
            title: "روتين العناية والمتابعة عن بُعد",
            desc: "وصفة عناية طبية طويلة الأمد ومتابعة دورية.",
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

