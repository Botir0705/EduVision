import type { Locale } from "./index";
import type { Occupation } from "../db/schema";

// Translation overlays for each occupation. EN is the source of truth (in the DB).
// RU + UZ entries override the EN strings field-by-field when the user switches locale.

export type OccupationOverride = {
  title?: string;
  category?: string;
  summary?: string;
  aiRiskRationale?: string;
  requiredEducation?: string;
  keySkills?: string[];
  tasks?: string[]; // labels only, in the same order as base occ.tasks
  pathways?: Array<{ title: string; detail: string }>; // same order as base occ.pathways
};

export const KIND_LABELS: Record<Locale, Record<string, string>> = {
  en: { skill: "skill", project: "project", credential: "credential", internship: "internship", milestone: "milestone", course: "course" },
  ru: { skill: "навык", project: "проект", credential: "сертификат", internship: "стажировка", milestone: "веха", course: "курс" },
  uz: { skill: "ko'nikma", project: "loyiha", credential: "sertifikat", internship: "amaliyot", milestone: "bosqich", course: "kurs" },
};

export const CATEGORY_LABELS: Record<Locale, Record<string, string>> = {
  en: {
    Technology: "Technology",
    Engineering: "Engineering",
    Healthcare: "Healthcare",
    "Skilled Trades": "Skilled Trades",
    "Design & Creative": "Design & Creative",
    "Business & Management": "Business & Management",
    "Business & Finance": "Business & Finance",
    Education: "Education",
    Legal: "Legal",
    "Language & Communication": "Language & Communication",
    "Science & Research": "Science & Research",
    Transportation: "Transportation",
    Hospitality: "Hospitality",
  },
  ru: {
    Technology: "Технологии",
    Engineering: "Инженерия",
    Healthcare: "Здравоохранение",
    "Skilled Trades": "Рабочие профессии",
    "Design & Creative": "Дизайн и творчество",
    "Business & Management": "Бизнес и менеджмент",
    "Business & Finance": "Бизнес и финансы",
    Education: "Образование",
    Legal: "Юриспруденция",
    "Language & Communication": "Языки и коммуникации",
    "Science & Research": "Наука и исследования",
    Transportation: "Транспорт",
    Hospitality: "Гостеприимство",
  },
  uz: {
    Technology: "Texnologiya",
    Engineering: "Muhandislik",
    Healthcare: "Sog'liqni saqlash",
    "Skilled Trades": "Hunarmand kasblar",
    "Design & Creative": "Dizayn va ijod",
    "Business & Management": "Biznes va menejment",
    "Business & Finance": "Biznes va moliya",
    Education: "Ta'lim",
    Legal: "Yuridika",
    "Language & Communication": "Til va kommunikatsiya",
    "Science & Research": "Fan va tadqiqot",
    Transportation: "Transport",
    Hospitality: "Mehmondo'stlik",
  },
};

type OccupationI18n = Record<string, Partial<Record<Locale, OccupationOverride>>>;

export const OCCUPATIONS_I18N: OccupationI18n = {
  "ai-research-engineer": {
    ru: {
      title: "Инженер-исследователь ИИ",
      summary:
        "Проектирует и обучает передовые системы машинного обучения — фронтирные модели, методы оценки, исследования по безопасности и прикладные ИИ-продукты.",
      aiRiskRationale:
        "Те, кто строит технологию, выигрывают от неё как от усилителя. Большинство задач (дизайн моделей, отладка, новые исследования) сложно автоматизировать; рутинная генерация кода усиливается, но человеческое направление остаётся ключевым.",
      requiredEducation: "Минимум бакалавриат; магистратура или PhD типичны в фронтирных лабораториях",
      keySkills: ["Глубокое обучение", "PyTorch / JAX", "Математика (линал, статистика)", "Распределённые системы", "Методология исследований"],
      tasks: [
        "Обучение и тонкая настройка нейросетей",
        "Чтение и синтез научных статей",
        "Проектирование новых архитектур моделей",
        "Запуск и анализ экспериментов",
        "Написание production-кода для ML",
        "Коммуникация выводов с командой",
      ],
      pathways: [
        { title: "Освоить Python и линейную алгебру", detail: "Закрепить фундамент; пройти fast.ai или Karpathy zero-to-hero." },
        { title: "Сделать репликацию исследования", detail: "Воспроизвести свежую статью end-to-end и опубликовать разбор." },
        { title: "Бакалавриат CS или матем. с фокусом на ML", detail: "Целиться в программы с сильным исследованием (CMU, MIT, ETH, NUS)." },
        { title: "Стажировка в фронтирной лаборатории", detail: "Anthropic, DeepMind, FAIR, OpenAI — подавать к 3-му году." },
      ],
    },
    uz: {
      title: "AI tadqiqotchi-muhandisi",
      summary:
        "Ilg'or mashinaviy o'rganish tizimlarini loyihalaydi va o'rgatadi — frontir modellar, baholash usullari, xavfsizlik tadqiqotlari va amaliy AI mahsulotlari.",
      aiRiskRationale:
        "Texnologiyani quruvchilar uni kuchaytirgich sifatida foydalanadilar. Aksariyat vazifalarni (model dizayni, debug, yangi tadqiqotlar) avtomatlashtirib bo'lmaydi; oddiy kod generatsiyasi kuchaytiriladi, lekin inson yo'naltirishi muhim qoladi.",
      requiredEducation: "Kamida bakalavr; frontir laboratoriyalarda magistr yoki PhD odatiy",
      keySkills: ["Deep learning", "PyTorch / JAX", "Matematika (lin.alg., statistika)", "Taqsimlangan tizimlar", "Tadqiqot metodologiyasi"],
      tasks: [
        "Neyrotarmoqlarni o'rgatish va sozlash",
        "Ilmiy maqolalarni o'qish va sintez qilish",
        "Yangi model arxitekturalarini loyihalash",
        "Tajribalarni o'tkazish va tahlil qilish",
        "Production darajadagi ML kod yozish",
        "Topilmalarni jamoaga yetkazish",
      ],
      pathways: [
        { title: "Python va chiziqli algebrani o'rganing", detail: "Asosni mustahkamlang; fast.ai yoki Karpathy zero-to-hero kursini tamomlang." },
        { title: "Tadqiqot reproduksiyasini chiqaring", detail: "Yangi maqolani end-to-end takrorlang va sharhini chop eting." },
        { title: "CS yoki matematika bakalavri, ML yo'nalishi", detail: "Kuchli tadqiqot dasturlariga moslang (CMU, MIT, ETH, NUS)." },
        { title: "Frontir laboratoriyada amaliyot", detail: "Anthropic, DeepMind, FAIR, OpenAI — 3-yilga ariza bering." },
      ],
    },
  },

  "software-engineer": {
    ru: {
      title: "Программист",
      summary: "Создаёт и поддерживает программные системы — веб, мобильные, инфраструктурные и встроенные.",
      aiRiskRationale:
        "Рутинная имплементация (CRUD, склейка, тесты) автоматизируется; системный дизайн, отладка сложных стэков и код-ревью остаются устойчивыми. Чистый эффект: меньше джуниор-ролей, премия за зрелое суждение.",
      requiredEducation: "Бакалавриат CS или эквивалент; буткемп + портфолио всё чаще принимаются",
      keySkills: ["Программирование (TS/Python/Go)", "Системный дизайн", "Базы данных", "Облака (AWS/GCP)", "Код-ревью"],
      tasks: ["Написание production-кода", "Отладка между сервисами", "Проектирование архитектуры", "Код-ревью", "Написание тестов", "Коммуникация со стейкхолдерами"],
      pathways: [
        { title: "Собрать 3 портфолио-проекта", detail: "Одно веб-приложение, одна CLI-утилита, одно с внешним API." },
        { title: "Контрибьютить в open source", detail: "PR'ы first-issue в библиотеке, которой вы реально пользуетесь." },
        { title: "Бакалавриат CS или эквивалент", detail: "Или топ-буткемп (App Academy, Hack Reactor) + 12 месяцев самообучения." },
        { title: "Стажировка в tier-1 компании", detail: "Оптимизируйте за качество кодбейза и менторство, не за бренд." },
      ],
    },
    uz: {
      title: "Dasturchi",
      summary: "Veb, mobil, infratuzilma va embedded sohalarida dasturiy tizimlarni quradi va saqlaydi.",
      aiRiskRationale:
        "Oddiy implementatsiya (CRUD, glue kod, testlar) avtomatlashmoqda; tizim dizayni, murakkab steklarni debug qilish va kod-ko'rib chiqish barqaror qoladi. Sof ta'sir: kamroq junior rollar, yetuk hukm uchun mukofot.",
      requiredEducation: "CS bakalavri yoki ekvivalent; bootcamp + portfel ko'proq qabul qilinmoqda",
      keySkills: ["Dasturlash (TS/Python/Go)", "Tizim dizayni", "Ma'lumotlar bazasi", "Cloud (AWS/GCP)", "Kod ko'rib chiqish"],
      tasks: ["Production kod yozish", "Servislararo debug", "Arxitektura loyihalash", "Kod ko'rib chiqish", "Test yozish", "Stakeholderlar bilan muloqot"],
      pathways: [
        { title: "3 ta portfel loyiha quring", detail: "Bitta veb, bitta CLI, bitta tashqi API integratsiyali." },
        { title: "Open source'ga hissa qo'shing", detail: "Foydalanadigan kutubxonangizda first-issue PR'lar." },
        { title: "CS bakalavri yoki ekvivalent", detail: "Yoki top bootcamp (App Academy, Hack Reactor) + 12 oy mustaqil o'rganish." },
        { title: "Tier-1 kompaniyada amaliyot", detail: "Faqat brendni emas, kod sifati va mentorlikni optimallashtiring." },
      ],
    },
  },

  "ml-engineer": {
    ru: {
      title: "Инженер машинного обучения",
      summary: "Запускает ML-модели в продакшен — пайплайны обучения, оценка, инфраструктура инференса, прикладные деплои.",
      aiRiskRationale:
        "Выбор моделей, дизайн оценки и интеграция с грязными реальными данными остаются человеческими. Бойлерплейт ML-кода всё чаще генерируется; роль сдвигается к системному мышлению.",
      requiredEducation: "Бакалавриат CS/Stats/Math + специализация по ML",
      keySkills: ["Python", "MLOps", "Распределённое обучение", "Дизайн оценки", "Облачные ML-платформы"],
      tasks: ["Построение пайплайнов обучения", "Развёртывание и мониторинг", "Дизайн evaluation-наборов", "Оптимизация инференса", "Работа с исследователями"],
      pathways: [
        { title: "Освоить один ML-фреймворк", detail: "PyTorch end-to-end: данные → обучение → деплой." },
        { title: "Деплой модели в продакшен", detail: "Даже крошечной модели на реальном продукте. Полный цикл." },
        { title: "Бакалавриат CS или смежный", detail: "Бонус: Kaggle-соревнования для портфолио." },
        { title: "ML-стажировка", detail: "Ищите команды с реальными пользователями, а не research-only лабы." },
      ],
    },
    uz: {
      title: "Machine Learning muhandisi",
      summary: "ML modellarni production'ga olib chiqadi — o'rgatish pipeline'lari, baholash, inference infratuzilmasi, amaliy deploylar.",
      aiRiskRationale:
        "Model tanlash, baholash dizayni va haqiqiy ma'lumotlar bilan integratsiya inson ishi bo'lib qoladi. Boilerplate ML kod tobora avtomatlashtiriladi; rol tizimli fikrlashga siljiydi.",
      requiredEducation: "CS/Stat/Math bakalavri + ML ixtisoslashuvi",
      keySkills: ["Python", "MLOps", "Taqsimlangan o'rgatish", "Baholash dizayni", "Cloud ML platformalari"],
      tasks: ["O'rgatish pipeline'larini qurish", "Modellarni deploy va monitoring", "Evaluation to'plamlarini dizayn qilish", "Inference unumdorligini oshirish", "Tadqiqotchilar bilan ishlash"],
      pathways: [
        { title: "Bitta ML freymvorkni o'zlashtiring", detail: "PyTorch end-to-end: ma'lumot → o'rgatish → serve." },
        { title: "Modelni production'da deploy qiling", detail: "Hatto kichik model bo'lsa ham, haqiqiy mahsulotda. To'liq sikl." },
        { title: "CS yoki yondosh bakalavr", detail: "Bonus: portfel uchun Kaggle musobaqalari." },
        { title: "ML amaliyoti", detail: "Faqat research-only laboratoriyalar emas, haqiqiy foydalanuvchilarga ega jamoalar." },
      ],
    },
  },

  "data-scientist": {
    ru: {
      title: "Дата-сайентист",
      summary: "Извлекает инсайты из данных для бизнес-решений — эксперименты, моделирование, причинно-следственный анализ.",
      aiRiskRationale:
        "Разведочный анализ и дашборды всё чаще автоматизируются. Причинно-следственный вывод, дизайн экспериментов и перевод для стейкхолдеров остаются ценными.",
      requiredEducation: "Бакалавриат STEM; магистратура распространена",
      keySkills: ["SQL", "Python/R", "Статистика", "Эксперименты", "Коммуникация"],
      tasks: ["SQL и извлечение данных", "Разведочный анализ", "Дизайн A/B-тестов", "Причинно-следственный вывод", "Презентации руководству"],
      pathways: [
        { title: "Свободно владеть SQL", detail: "Реальные запросы, не игрушечные. Дашборды на публичных данных." },
        { title: "Провести эксперимент end-to-end", detail: "Гипотеза → дизайн → анализ → отчёт." },
        { title: "Бакалавриат Stats / CS / Econ", detail: "Упор на каузальные методы." },
        { title: "Стажировка в data-driven компании", detail: "Tech, finance или biotech — где есть культура экспериментов." },
      ],
    },
    uz: {
      title: "Data Scientist",
      summary: "Ma'lumotlardan biznes qarorlari uchun insayt chiqaradi — eksperimentlar, modellashtirish, sabab-oqibat tahlili.",
      aiRiskRationale:
        "Tadqiqot tahlili va dashboardlar tobora avtomatlashtiriladi. Sabab-oqibat xulosa chiqarish, eksperiment dizayni va stakeholderlar uchun tarjima qimmatli bo'lib qoladi.",
      requiredEducation: "STEM bakalavri; magistr keng tarqalgan",
      keySkills: ["SQL", "Python/R", "Statistika", "Eksperimentlar", "Kommunikatsiya"],
      tasks: ["SQL va ma'lumot ekstraktsiyasi", "Tadqiqot tahlili", "A/B testlarni loyihalash", "Sabab-oqibat tahlili", "Rahbariyatga taqdimot"],
      pathways: [
        { title: "SQL'ni mukammal bilib oling", detail: "O'yinchoq emas, haqiqiy so'rovlar. Ochiq ma'lumotlardan dashbordlar." },
        { title: "Eksperimentni end-to-end o'tkazing", detail: "Gipoteza → dizayn → tahlil → hisobot." },
        { title: "Stats / CS / Econ bakalavri", detail: "Kauzal usullarga urg'u." },
        { title: "Data-driven kompaniyada amaliyot", detail: "Tech, moliya yoki biotex — haqiqiy eksperiment madaniyati bor joyda." },
      ],
    },
  },

  "cybersecurity-analyst": {
    ru: {
      title: "Аналитик по кибербезопасности",
      summary: "Защищает системы от противника — мониторинг, реагирование на инциденты, поиск уязвимостей, управление рисками.",
      aiRiskRationale:
        "Давление противника растёт по обе стороны баррикад. Защитники, эффективно использующие ИИ-инструменты, в дефиците.",
      requiredEducation: "Бакалавриат CS/IT + сертификаты (CISSP, OSCP)",
      keySkills: ["Сетевая безопасность", "Моделирование угроз", "Реагирование на инциденты", "Облачная безопасность", "Скрипты"],
      tasks: ["Мониторинг событий", "Реагирование на инциденты", "Threat hunting", "Поиск уязвимостей", "Оценка рисков"],
      pathways: [
        { title: "Практика CTF", detail: "TryHackMe, HackTheBox, picoCTF. Прокачайте хакерскую интуицию." },
        { title: "Сертификация Security+", detail: "Дешёвая, признанная, входной билет." },
        { title: "Бакалавриат CS с электвами по безопасности", detail: "Или специализированная программа в WGU / RIT / CMU." },
        { title: "Стажировка SOC-аналитиком", detail: "Триаж реальных алертов — самый быстрый цикл обучения." },
      ],
    },
    uz: {
      title: "Kiberxavfsizlik tahlilchisi",
      summary: "Tizimlarni dushman tahdidlardan himoya qiladi — monitoring, hodisalarga javob, zaifliklarni qidirish, boshqaruv.",
      aiRiskRationale:
        "Dushman bosimi ikki tomondan ham o'sadi. AI vositalarini samarali ishlatadigan himoyachilar tanqis.",
      requiredEducation: "CS/IT bakalavri + sertifikatlar (CISSP, OSCP)",
      keySkills: ["Tarmoq xavfsizligi", "Tahdid modellashtirish", "Hodisalarga javob", "Cloud xavfsizligi", "Skriptlash"],
      tasks: ["Xavfsizlik hodisalarini kuzatish", "Hodisalarga javob", "Tahdid izlash", "Zaifliklarni tadqiq qilish", "Xavf baholash"],
      pathways: [
        { title: "CTF amaliyoti", detail: "TryHackMe, HackTheBox, picoCTF. Xaker intuitsiyasini quring." },
        { title: "Security+ sertifikati", detail: "Arzon, tan olingan, kirish darvozasi." },
        { title: "Xavfsizlik fanlari bilan CS bakalavri", detail: "Yoki ixtisoslashgan dastur: WGU / RIT / CMU." },
        { title: "SOC analitik amaliyoti", detail: "Haqiqiy alert triage — eng tez o'rganish sikli." },
      ],
    },
  },

  "robotics-engineer": {
    ru: {
      title: "Инженер по робототехнике",
      summary: "Проектирует и строит робототехнические системы — механика, электроника, ПО управления, автономность.",
      aiRiskRationale:
        "Воплощённый интеллект — следующий рубеж. Интеграция с физическим миром всё ещё сложна для одного ИИ. Спрос от логистики, производства и здравоохранения ускоряется.",
      requiredEducation: "Бакалавриат ME/EE/CS; магистратура предпочтительна для автономности",
      keySkills: ["ROS", "Системы управления", "CAD", "C++/Python", "Сенсорная слияние"],
      tasks: ["Механический дизайн", "Настройка систем управления", "ПО восприятия", "Интеграция железа", "Полевые тесты и итерации"],
      pathways: [
        { title: "Тиньонг с Arduino / ROS", detail: "Собрать что-то, что двигается и чувствует." },
        { title: "Робототехнический клуб / соревнования", detail: "FRC, FIRST, университетские команды — софт-скиллы суммируются." },
        { title: "Бакалавриат ME или EE", detail: "Программы с активными робо-лабами (CMU, GA Tech, MIT)." },
        { title: "Стажировка в робототехнике", detail: "Boston Dynamics, Figure, Tesla, ABB — выбрать стэк автономности." },
      ],
    },
    uz: {
      title: "Robototexnika muhandisi",
      summary: "Robototexnika tizimlarini loyihalaydi va quradi — mexanika, elektronika, boshqaruv dasturi, avtonomlik.",
      aiRiskRationale:
        "Embodied AI — keyingi chegara. Jismoniy dunyo bilan integratsiya hali ham AI uchun qiyin. Logistika, ishlab chiqarish, sog'liqdan talab tezlashmoqda.",
      requiredEducation: "ME/EE/CS bakalavri; avtonomlik rollari uchun magistr afzal",
      keySkills: ["ROS", "Boshqaruv tizimlari", "CAD", "C++/Python", "Sensor fusion"],
      tasks: ["Mexanik dizayn", "Boshqaruv tizimi sozlash", "Idrok dasturi", "Apparat integratsiyasi", "Dala sinov va iteratsiya"],
      pathways: [
        { title: "Arduino / ROS bilan tajriba", detail: "Harakatlanadigan va his qiladigan narsa quring." },
        { title: "Robototexnika klubi / musobaqalar", detail: "FRC, FIRST, universitet jamoalari — soft skill'lar to'planadi." },
        { title: "ME yoki EE bakalavri", detail: "Faol robo-laboratoriyali dasturlar (CMU, GA Tech, MIT)." },
        { title: "Robototexnika amaliyoti", detail: "Boston Dynamics, Figure, Tesla, ABB — avtonomlik stekini tanlang." },
      ],
    },
  },

  "biomedical-engineer": {
    ru: {
      title: "Биомедицинский инженер",
      summary: "Проектирует медицинские устройства, протезы, диагностику и биотех-системы на стыке биологии и инженерии.",
      aiRiskRationale:
        "Регуляторная строгость, физическое тестирование и пациентоориентированный дизайн сохраняют поле за человеком. ИИ помогает в анализе изображений и симуляциях дизайна.",
      requiredEducation: "Бакалавриат BME или смежный; магистратура распространена",
      keySkills: ["Анатомия и физиология", "CAD", "Регуляторика (FDA)", "MATLAB", "Материаловедение"],
      tasks: ["Дизайн устройств", "Координация клинических испытаний", "Регуляторные подачи", "Анализ изображений", "Совместные исследования"],
      pathways: [
        { title: "AP Bio + AP Physics", detail: "Двойной фундамент важнее, чем признают." },
        { title: "Волонтёрство в больнице / shadowing", detail: "Поймите реальный воркфлоу, который будете дизайнить." },
        { title: "Бакалавриат BME", detail: "Топ-программы: Johns Hopkins, Duke, Stanford, Georgia Tech." },
        { title: "Стажировка в медицинских устройствах", detail: "Medtronic, Stryker, BD — или венчурный стартап." },
      ],
    },
    uz: {
      title: "Biomeditsina muhandisi",
      summary: "Tibbiy qurilmalar, protezlar, diagnostika va biotex tizimlarini biologiya va muhandislik chorrahasida loyihalaydi.",
      aiRiskRationale:
        "Tartibga solish qat'iyligi, jismoniy sinov va bemorga moslangan dizayn sohani inson qo'lida saqlaydi. AI tasvir tahlili va dizayn simulyatsiyasiga yordam beradi.",
      requiredEducation: "BME yoki yondosh bakalavr; magistr keng tarqalgan",
      keySkills: ["Anatomiya va fiziologiya", "CAD", "Tartibga solish (FDA)", "MATLAB", "Materialshunoslik"],
      tasks: ["Qurilma dizayni", "Klinik sinov koordinatsiyasi", "Tartibga solish hujjatlari", "Tasvir tahlili", "Tadqiqot hamkorligi"],
      pathways: [
        { title: "AP Bio + AP Physics", detail: "Ikki tomonlama poydevor tan olinganidan ko'ra muhimroq." },
        { title: "Kasalxonada volontyorlik / shadowing", detail: "Loyihalaydigan haqiqiy ish jarayonini tushuning." },
        { title: "BME bakalavri", detail: "Top dasturlar: Johns Hopkins, Duke, Stanford, Georgia Tech." },
        { title: "Tibbiy qurilmalar amaliyoti", detail: "Medtronic, Stryker, BD — yoki venchur startap." },
      ],
    },
  },

  "nurse-practitioner": {
    ru: {
      title: "Медсестра-практикант (NP)",
      summary: "Медсестра продвинутой практики — диагностика, лечение, первичная помощь, часто с правом выписки рецептов.",
      aiRiskRationale:
        "Уход у постели, физический осмотр и эмоциональная поддержка — глубоко человеческие. Документация может автоматизироваться; клиническое суждение — нет.",
      requiredEducation: "Магистратура (MSN) или DNP + лицензия RN",
      keySkills: ["Клиническая оценка", "Фармакология", "Коммуникация с пациентом", "EHR-системы", "Координация ухода"],
      tasks: ["Оценка пациента", "Диагностика и план лечения", "Документация", "Обучение пациента", "Проведение процедур"],
      pathways: [
        { title: "Волонтёрство в местах ухода", detail: "Хоспис, ER, клиника — убедитесь, что любите контакт с пациентами." },
        { title: "Сертификация CNA", detail: "Учиться-зарабатывая, точка входа." },
        { title: "Программа BSN", detail: "Прямые программы экономят 2 года." },
        { title: "MSN со специализацией NP", detail: "Семейная, острая, психиатрическая — выберите популяцию." },
      ],
    },
    uz: {
      title: "Hamshira-amaliyotchi (NP)",
      summary: "Yuqori darajadagi hamshira — diagnostika, davolash, birlamchi yordam; ko'pincha retsept yozish huquqi bilan.",
      aiRiskRationale:
        "Yotoq yonidagi parvarish, jismoniy ko'rik va hissiy yordam — chuqur insoniy. Hujjatlar avtomatlashishi mumkin; klinik hukm yo'q.",
      requiredEducation: "Hamshirachilik magistri (MSN) yoki DNP + RN litsenziya",
      keySkills: ["Klinik baholash", "Farmakologiya", "Bemor bilan muloqot", "EHR tizimlari", "Parvarish koordinatsiyasi"],
      tasks: ["Bemorni baholash", "Diagnoz va davolash rejasi", "Hujjatlashtirish", "Bemorni o'qitish", "Protseduralar"],
      pathways: [
        { title: "Parvarish joylarida volontyorlik", detail: "Hospis, ER, klinika — bemor bilan muloqotni sevishingizni tasdiqlang." },
        { title: "CNA sertifikati", detail: "O'rganib-ishlab kirish nuqtasi." },
        { title: "BSN dasturi", detail: "To'g'ridan-to'g'ri dasturlar 2 yilni tejaydi." },
        { title: "NP yo'nalishi bilan MSN", detail: "Oilaviy, akut, psixiatrik — bemor populyatsiyasini tanlang." },
      ],
    },
  },

  "physical-therapist": {
    ru: {
      title: "Физиотерапевт",
      summary: "Восстанавливает движение и функцию через мануальную терапию, лечебные упражнения и реабилитацию.",
      aiRiskRationale:
        "Мануальный осмотр, ручная терапия и мотивационный коучинг физически и эмоционально воплощены. ИИ помогает только с трекингом упражнений.",
      requiredEducation: "Доктор физиотерапии (DPT)",
      keySkills: ["Анатомия", "Мануальная терапия", "Назначение упражнений", "Мотивация пациента", "План реабилитации"],
      tasks: ["Мануальная терапия", "Назначение упражнений", "Документация", "Мотивация пациента", "Оценка прогресса"],
      pathways: [
        { title: "Shadowing PT 50+ часов", detail: "Большинство DPT-программ это требуют. Начните рано." },
        { title: "Курсы анатомии и физиологии", detail: "Pre-DPT prereqs — начните в школе, если можно." },
        { title: "Бакалавриат кинезиологии / спорт. науки", detail: "Сильный GPA важен — поступление в DPT конкурентно." },
        { title: "Доктор физиотерапии", detail: "3-летняя магистратура. Специализация через резидентуру после." },
      ],
    },
    uz: {
      title: "Fizioterapevt",
      summary: "Qo'l terapiyasi, davolovchi mashqlar va reabilitatsiya orqali harakat va funksiyani tiklaydi.",
      aiRiskRationale:
        "Qo'l ko'rigi, manual terapiya va motivatsion kouching jismoniy va hissiy jihatdan embodied. AI faqat mashqlarni kuzatishda yordam beradi.",
      requiredEducation: "Fizioterapiya doktori (DPT)",
      keySkills: ["Anatomiya", "Manual terapiya", "Mashq tayinlash", "Bemor motivatsiyasi", "Reabilitatsiya rejasi"],
      tasks: ["Manual terapiya", "Mashq tayinlash", "Hujjatlashtirish", "Bemor motivatsiyasi", "Taraqqiyot baholash"],
      pathways: [
        { title: "50+ soat PT bilan shadowing", detail: "Aksariyat DPT dasturlari talab qiladi. Erta boshlang." },
        { title: "Anatomiya va fiziologiya kurslari", detail: "Pre-DPT prereqs — agar imkon bo'lsa, maktabdayoq." },
        { title: "Kinesiologiya yoki sport fanlari bakalavri", detail: "Kuchli GPA muhim — DPT'ga kirish raqobatli." },
        { title: "Fizioterapiya doktori", detail: "3 yillik magistratura. Bitirgach rezidentlik orqali ixtisoslashuv." },
      ],
    },
  },

  "mental-health-counselor": {
    ru: {
      title: "Психолог-консультант",
      summary: "Терапевтическая помощь по эмоциональным, поведенческим и психическим вопросам в разных группах.",
      aiRiskRationale:
        "Чат-боты дают первичную поддержку, но терапевтический альянс, клиническое суждение в кризисе и лицензированное лечение серьёзных расстройств остаются за человеком. Спрос намного превышает предложение.",
      requiredEducation: "Магистратура по психологии, консультированию или социальной работе + лицензия",
      keySkills: ["Активное слушание", "КПТ / доказательные методы", "Кризисная интервенция", "Культурная компетентность", "Документация"],
      tasks: ["Проведение терапии", "Оценка кризиса", "Документация", "План лечения", "Семейные/групповые сессии"],
      pathways: [
        { title: "Волонтёр на кризисной линии", detail: "Самый строгий ранний сигнал: действительно ли вам это близко?" },
        { title: "Психология или соцработа в вузе", detail: "Сильный статистический и методологический фундамент." },
        { title: "Магистратура", detail: "MSW, MA Counseling или PhD Clinical Psych — по объёму." },
        { title: "Супервизируемые клинические часы", detail: "~2 года после диплома до независимой лицензии." },
      ],
    },
    uz: {
      title: "Ruhiy salomatlik maslahatchisi",
      summary: "Hissiy, xulqiy va ruhiy salomatlik bo'yicha terapevtik yordam.",
      aiRiskRationale:
        "Chatbotlar birinchi qator yordamni beradi, lekin terapevtik ittifoq, inqirozdagi klinik hukm va jiddiy ruhiy kasalliklarni davolash insonda qoladi. Talab takliftan ko'p marta yuqori.",
      requiredEducation: "Psixologiya, maslahat yoki sotsial ish magistri + litsenziya",
      keySkills: ["Faol tinglash", "KBT / dalilga asoslangan usullar", "Inqirozda aralashuv", "Madaniy kompetentsiya", "Hujjatlashtirish"],
      tasks: ["Terapevtik sessiya o'tkazish", "Inqirozni baholash", "Hujjatlashtirish", "Davolash rejasi", "Oila/guruh fasilitatsiyasi"],
      pathways: [
        { title: "Inqiroz xizmatida volontyor", detail: "Eng qattiq erta signal: bu ish sizga haqiqatan ham yoqadimi?" },
        { title: "Psixologiya yoki sotsial ish bakalavri", detail: "Statistika va metodologiya bo'yicha kuchli asos." },
        { title: "Magistratura", detail: "MSW, MA Counseling yoki PhD Clinical Psych — ko'lamga qarab." },
        { title: "Nazorat ostidagi klinik soatlar", detail: "Mustaqil litsenziyaga ~2 yil." },
      ],
    },
  },

  "physician-surgeon": {
    ru: {
      title: "Врач / Хирург",
      summary: "Медицинский доктор — диагностика, лечение и хирургия по специальностям.",
      aiRiskRationale:
        "Радиология и патология имеют наибольшее пересечение с ИИ; хирургические и сложные клинические специальности устойчивы. Лицензирование и ответственность замедляют замещение.",
      requiredEducation: "MD или DO + 3–7 лет резидентуры",
      keySkills: ["Клиническое мышление", "Анатомия", "Процедурные навыки", "Коммуникация с пациентом", "Постоянное обучение"],
      tasks: ["Диагностика", "План лечения", "Хирургические операции", "Документация", "Консультирование пациентов"],
      pathways: [
        { title: "Pre-med фундамент", detail: "Био, химия, мат. анализ — пятёрки во всех трёх." },
        { title: "Клинический опыт", detail: "Scribe или EMT — приёмные комиссии это ценят." },
        { title: "Бакалавриат + MCAT", detail: "Major не важен; GPA важен." },
        { title: "Мед. школа + резидентура", detail: "10+ лет обязательств после бакалавриата." },
      ],
    },
    uz: {
      title: "Shifokor / Jarroh",
      summary: "Tibbiyot doktori — diagnoz, davolash va jarrohlik turli mutaxassisliklarda.",
      aiRiskRationale:
        "Radiologiya va patologiya AI bilan eng ko'p kesishadi; jarrohlik va murakkab klinik mutaxassisliklar barqaror qoladi. Litsenziya va javobgarlik almashuvni sekinlashtiradi.",
      requiredEducation: "MD yoki DO + 3–7 yil rezidentlik",
      keySkills: ["Klinik fikrlash", "Anatomiya", "Protsedural ko'nikma", "Bemor bilan muloqot", "Doimiy o'rganish"],
      tasks: ["Diagnoz", "Davolash rejasi", "Jarrohlik amaliyotlari", "Hujjatlashtirish", "Bemor maslahati"],
      pathways: [
        { title: "Pre-med poydevor", detail: "Bio, kim, calc — uchchalasida ham a'lo." },
        { title: "Klinik tajriba", detail: "Scribe yoki EMT — qabul komissiyalari buni yuqori baholaydi." },
        { title: "Bakalavr + MCAT tayyorgarlik", detail: "Major muhim emas; GPA muhim." },
        { title: "Tibbiyot maktabi + rezidentlik", detail: "Bakalavrdan keyin 10+ yil majburiyat." },
      ],
    },
  },

  "electrician": {
    ru: {
      title: "Электрик",
      summary: "Устанавливает, обслуживает и ремонтирует электрические системы в жилых, коммерческих и промышленных объектах.",
      aiRiskRationale:
        "Embodied, регулируемое кодом, решение задач в грязных физических условиях. Электрификация всего (EV, солнечные, тепловые насосы) создаёт структурный всплеск спроса.",
      requiredEducation: "Ученичество + лицензия журнимена (диплом не требуется)",
      keySkills: ["Электротехника", "Соблюдение норм", "Поиск неисправностей", "Чтение чертежей", "Безопасность"],
      tasks: ["Прокладка кабеля", "Поиск неисправностей", "Проверка соответствия нормам", "Общение с клиентом", "Оценка работ"],
      pathways: [
        { title: "Производственные занятия / vo-tech", detail: "Лучший путь в школе. Возьмитесь за провод руками." },
        { title: "Pre-ученическая программа", detail: "IBEW или non-union; оба работают. Учитесь, получая зарплату." },
        { title: "4-летнее ученичество", detail: "Оплачиваемое. Экзамен на журнимена в конце." },
        { title: "Специализация или своё дело", detail: "Solar / EV / промышленные системы дают премию." },
      ],
    },
    uz: {
      title: "Elektrik",
      summary: "Turar joy, tijorat va sanoat ob'ektlarida elektr tizimlarini o'rnatadi, xizmat ko'rsatadi va ta'mirlaydi.",
      aiRiskRationale:
        "Embodied, kod bilan tartibga solingan, murakkab jismoniy sharoitlarda muammolarni hal qilish. Hamma narsani elektrlashtirish (EV, quyosh, issiqlik nasoslari) strukturaviy talabni oshiradi.",
      requiredEducation: "Shogirdlik + jurnimen litsenziyasi (diplom shart emas)",
      keySkills: ["Elektr nazariyasi", "Normalar", "Nosozlikni topish", "Chizmalarni o'qish", "Xavfsizlik"],
      tasks: ["Sim o'rnatish", "Nosozlikni aniqlash", "Normalarga muvofiqlikni tekshirish", "Mijoz bilan muloqot", "Ish bahosi"],
      pathways: [
        { title: "Ishlab chiqarish darslari / vo-tech", detail: "Maktabdagi eng yaxshi yo'l. Simga qo'l tegizing." },
        { title: "Shogirdlik oldidan dastur", detail: "IBEW yoki non-union; ikkalasi ham ishlaydi. O'rganib-ishlang." },
        { title: "4 yillik shogirdlik", detail: "Maoshli. Oxirida jurnimen imtihoni." },
        { title: "Ixtisoslashish yoki o'z biznes", detail: "Quyosh / EV / sanoat tizimlari premium beradi." },
      ],
    },
  },

  "renewable-energy-tech": {
    ru: {
      title: "Техник по возобновляемой энергии",
      summary: "Устанавливает и обслуживает солнечные, ветровые, геотермальные системы и накопители энергии.",
      aiRiskRationale:
        "Структурный рост от энергоперехода. Физическая работа на объекте, которую ИИ не заменит; ПО помогает в диагностике.",
      requiredEducation: "Сертификация или 2-летний associate's",
      keySkills: ["Solar PV", "Системы накопления", "Электрика", "Безопасность / высота", "Сервис"],
      tasks: ["Установка панелей", "Ввод в эксплуатацию", "Диагностика", "Оценка площадки"],
      pathways: [
        { title: "Курс основ Solar", detail: "Бесплатно на Coursera, edX или гайды NABCEP." },
        { title: "NABCEP Associate", detail: "Признанный входной сертификат." },
        { title: "Полевой опыт + journeyman", detail: "Год hands-on — то, за что платят работодатели." },
        { title: "NABCEP PV Installation Professional", detail: "Топ-сертификат, ведёт к премиальной зарплате." },
      ],
    },
    uz: {
      title: "Qayta tiklanadigan energiya texnigi",
      summary: "Quyosh, shamol, geotermal tizimlar va batareya saqlash tizimlarini o'rnatadi va xizmat ko'rsatadi.",
      aiRiskRationale:
        "Energiya o'tishidan strukturaviy o'sish. AI almashtira olmaydigan ob'ektdagi jismoniy ish; dasturlar diagnostikada yordam beradi.",
      requiredEducation: "Sertifikatsiya yoki 2 yillik associate's",
      keySkills: ["Solar PV", "Batareya tizimlari", "Elektr asoslari", "Xavfsizlik / balandlik", "Mijozga xizmat"],
      tasks: ["Panellarni o'rnatish", "Tizimni ishga tushirish", "Diagnostika", "Sayt baholash"],
      pathways: [
        { title: "Solar asoslari kursi", detail: "Coursera, edX yoki NABCEP qo'llanmalarida bepul." },
        { title: "NABCEP Associate", detail: "Soha tan olgan kirish sertifikati." },
        { title: "Dala tajribasi + journeyman", detail: "Ish beruvchilar qadrlaydigan hands-on yil." },
        { title: "NABCEP PV Installation Professional", detail: "Eng yuqori sertifikat, premium maosh." },
      ],
    },
  },

  "hvac-technician": {
    ru: {
      title: "HVAC-техник",
      summary: "Устанавливает и обслуживает системы отопления, вентиляции, кондиционирования и холодильную технику.",
      aiRiskRationale: "Руками-диагностическая работа в уникальных домах и зданиях. Электрификация (тепловые насосы) тянет спрос.",
      requiredEducation: "Профшкола / ученичество + сертификат EPA",
      keySkills: ["Холодильные циклы", "Электрика", "Диагностика", "Сервис"],
      tasks: ["Установка системы", "Диагностика отказов", "Общение с клиентом", "Оценка работ"],
      pathways: [
        { title: "Vo-tech программа HVAC", detail: "Большинство школ предлагает. Бесплатный сертификат." },
        { title: "Сертификация EPA 608", detail: "Обязательна для работы с хладагентами. Дёшево." },
        { title: "Ученичество / journeyman", detail: "3–5 лет на реальных объектах." },
        { title: "Специализация или свой бизнес", detail: "Промышленное холодильное — премиальные ставки." },
      ],
    },
    uz: {
      title: "HVAC texnigi",
      summary: "Isitish, shamollatish, konditsioner va sovutish tizimlarini o'rnatadi va xizmat ko'rsatadi.",
      aiRiskRationale: "Noyob uy va binolarda qo'l-diagnostik ish. Issiqlik nasoslari elektrlashtirish talabni oshiradi.",
      requiredEducation: "Hunar maktabi / shogirdlik + EPA sertifikati",
      keySkills: ["Sovutish sikllari", "Elektr asoslari", "Diagnostika", "Mijozga xizmat"],
      tasks: ["Tizimni o'rnatish", "Nosozlikni aniqlash", "Mijoz bilan muloqot", "Ish bahosi"],
      pathways: [
        { title: "Vo-tech HVAC dasturi", detail: "Aksariyat maktablar taklif qiladi. Bepul sertifikat." },
        { title: "EPA 608 sertifikati", detail: "Sovutuvchilar bilan ishlash uchun majburiy. Arzon." },
        { title: "Shogirdlik / journeyman", detail: "Haqiqiy ob'ektlarda 3–5 yil." },
        { title: "Ixtisoslashish yoki o'z biznes", detail: "Sanoat sovutish — premium narxlar." },
      ],
    },
  },

  "ux-designer": {
    ru: {
      title: "UX / Продуктовый дизайнер",
      summary: "Проектирует цифровые продукты — исследует пользователей, прототипирует интерфейсы и отгружает интуитивные решения.",
      aiRiskRationale:
        "Pixel pushing и базовые макеты автоматизируются. Синтез пользовательских исследований, вкус и кросс-функциональные переговоры остаются устойчивыми.",
      requiredEducation: "Бакалавриат дизайна/HCI/CS или самообучение с сильным портфолио",
      keySkills: ["Figma", "Исследования пользователей", "Дизайн взаимодействия", "Визуальная иерархия", "Кросс-функциональная коммуникация"],
      tasks: ["Каркасы", "Исследования пользователей", "Прототипы", "Дизайн-системы", "Воркшопы со стейкхолдерами"],
      pathways: [
        { title: "Освоить Figma глубоко", detail: "Не просто кнопки — auto-layout, варианты, компоненты." },
        { title: "Три кейса", detail: "Реальные задачи, реальные исследования, реальный шиппинг. Никаких фейк-редизайнов Spotify." },
        { title: "Бакалавриат или топ-буткемп", detail: "Designlab, Memorisely, или HCI (CMU, GA Tech)." },
        { title: "Стажировка в product-led компании", detail: "Не агентство. Цикл обратной связи быстрее in-house." },
      ],
    },
    uz: {
      title: "UX / Mahsulot dizayneri",
      summary: "Raqamli mahsulotlarni loyihalaydi — foydalanuvchilarni o'rganadi, prototip yaratadi va intuitiv yechimlarni chiqaradi.",
      aiRiskRationale:
        "Piksel surish va oddiy mockup'lar tobora avtomatlashtiriladi. Foydalanuvchi tadqiqoti sintezi, did va kross-funksional muzokara barqaror qoladi.",
      requiredEducation: "Dizayn/HCI/CS bakalavri yoki kuchli portfel bilan mustaqil o'rganish",
      keySkills: ["Figma", "Foydalanuvchi tadqiqoti", "O'zaro ta'sir dizayni", "Vizual ierarxiya", "Kross-funksional muloqot"],
      tasks: ["Wireframing", "Foydalanuvchi tadqiqoti", "Prototip", "Dizayn tizimlari", "Stakeholder vorkshoplari"],
      pathways: [
        { title: "Figma'ni chuqur o'rganing", detail: "Faqat tugmalar emas — auto-layout, variantlar, komponentlar." },
        { title: "Uchta keys", detail: "Haqiqiy muammolar, tadqiqot, shipping. Spotify'ning soxta redizaynlari emas." },
        { title: "Bakalavr yoki top bootcamp", detail: "Designlab, Memorisely yoki HCI (CMU, GA Tech)." },
        { title: "Product-led kompaniyada amaliyot", detail: "Agentlik emas. In-house teskari aloqa sikli tezroq." },
      ],
    },
  },

  "product-manager": {
    ru: {
      title: "Продуктовый менеджер",
      summary: "Задаёт продуктовую стратегию, приоритизирует дорожную карту и выравнивает инженерию, дизайн и бизнес к результатам.",
      aiRiskRationale:
        "Написание PRD и аналитические запросы автоматизируются. Суждение в неоднозначности, управление стейкхолдерами и приоритизация остаются ключевыми.",
      requiredEducation: "Бакалавриат любой; MBA опционально",
      keySkills: ["Приоритизация", "Работа с данными", "Коммуникация", "Эмпатия к пользователю", "Стратегия"],
      tasks: ["Написание спецификаций", "Анализ метрик", "Ревью со стейкхолдерами", "Приоритизация дорожной карты", "Интервью с пользователями"],
      pathways: [
        { title: "Отгрузить что-то маленькое", detail: "Сайд-проект, школьный продукт — что-то, на что можно указать как 'я это шипанул'." },
        { title: "Стажировки в смежных ролях", detail: "Аналитик, ops, инженерия — прямые PM-стажировки редки." },
        { title: "Любой количественный бакалавриат", detail: "Эконом, CS, прикл. матем., дизайн — разнообразие помогает." },
        { title: "APM-программа", detail: "Google, Meta, Stripe, Atlassian — самый быстрый вход." },
      ],
    },
    uz: {
      title: "Mahsulot menejeri",
      summary: "Mahsulot strategiyasini belgilaydi, yo'l xaritasini ustuvorlashtiradi va muhandislik, dizayn va biznesni natijalarga moslaydi.",
      aiRiskRationale:
        "PRD yozish va analitik so'rovlar avtomatlashtiriladi. Noaniqlikda hukm, stakeholder menejmenti va ustuvorlashtirish asosiy inson ishi bo'lib qoladi.",
      requiredEducation: "Har qanday bakalavr; MBA ixtiyoriy",
      keySkills: ["Ustuvorlashtirish", "Ma'lumotlarni o'qish", "Kommunikatsiya", "Foydalanuvchiga empatiya", "Strategiya"],
      tasks: ["Spetsifikatsiya yozish", "Metrikalarni tahlil qilish", "Stakeholder ko'rib chiqishi", "Yo'l xaritasi ustuvorlashtirish", "Foydalanuvchi intervyusi"],
      pathways: [
        { title: "Kichik narsani chiqaring", detail: "Yon loyiha, maktab mahsuloti — 'men buni chiqardim' deb ayta oladigan narsa." },
        { title: "Yondosh rollarda amaliyot", detail: "Analitik, ops, muhandislik — to'g'ridan-to'g'ri PM amaliyoti kam." },
        { title: "Har qanday miqdoriy bakalavr", detail: "Iqtisod, CS, amaliy matematika, dizayn — xilma-xillik foydali." },
        { title: "APM dasturi", detail: "Google, Meta, Stripe, Atlassian — eng tez kirish yo'li." },
      ],
    },
  },

  "industrial-designer": {
    ru: {
      title: "Промышленный дизайнер",
      summary: "Проектирует физические продукты — форма, функция, производительность — в потреб., медицинских и промышленных областях.",
      aiRiskRationale:
        "Генерация концепций всё чаще с помощью ИИ. Производственные ограничения, эргономика и финальное эстетическое суждение остаются за человеком.",
      requiredEducation: "Бакалавриат промышленного дизайна",
      keySkills: ["CAD (Solidworks, Rhino)", "Скетчинг", "Прототипирование", "Материалы", "Исследования пользователей"],
      tasks: ["Концептуальные скетчи", "3D-моделирование", "Прототипирование", "Подбор материалов", "Связь с производством"],
      pathways: [
        { title: "Дисциплина скетчбука", detail: "Рисовать каждый день год. Объём бьёт гениальность." },
        { title: "Освоить один CAD-инструмент", detail: "Solidworks или Rhino. Сделать пять реальных объектов." },
        { title: "BFA Industrial Design", detail: "Топ-программы: ArtCenter, RISD, Pratt, CCS." },
        { title: "Студия или in-house стажировка", detail: "Frog, IDEO, Apple, Dyson — по уровню ремесла, не бренду." },
      ],
    },
    uz: {
      title: "Sanoat dizayneri",
      summary: "Jismoniy mahsulotlarni loyihalaydi — shakl, funksiya, ishlab chiqaruvchanlik — iste'mol, tibbiy va sanoat sohalarida.",
      aiRiskRationale:
        "Konsept generatsiyasi tobora AI yordamida. Ishlab chiqarish cheklovlari, ergonomik sinov va yakuniy estetik hukm inson qo'lida qoladi.",
      requiredEducation: "Sanoat dizayni bakalavri",
      keySkills: ["CAD (Solidworks, Rhino)", "Skettching", "Prototip", "Materiallar", "Foydalanuvchi tadqiqoti"],
      tasks: ["Konseptual skettch", "3D modellashtirish", "Prototip", "Material tanlash", "Ishlab chiqarish bilan aloqa"],
      pathways: [
        { title: "Skettchbook intizomi", detail: "Bir yil davomida kuniga chizing. Hajm dahodan ustun." },
        { title: "Bitta CAD vositani chuqur o'rganing", detail: "Solidworks yoki Rhino. Beshta haqiqiy ob'ekt qiling." },
        { title: "BFA Industrial Design", detail: "Top dasturlar: ArtCenter, RISD, Pratt, CCS." },
        { title: "Studiya yoki in-house amaliyot", detail: "Frog, IDEO, Apple, Dyson — hunarmandlik darajasi bo'yicha tanlang." },
      ],
    },
  },

  "filmmaker": {
    ru: {
      title: "Режиссёр кино",
      summary: "Рассказывает визуальные истории — режиссура, продюсирование и формирование творческого видения.",
      aiRiskRationale:
        "Generative-видео быстро растёт в короткой форме и рекламе. Полнометражный нарратив, лидерство на площадке и оригинальное видение остаются за человеком — пока.",
      requiredEducation: "Переменно — школа кино полезна, но не обязательна; портфолио решает всё",
      keySkills: ["Режиссура", "Сторителлинг", "Кино-грамотность", "Управление проектом", "Видение"],
      tasks: ["Сценарий", "Режиссура на площадке", "Супервизия монтажа", "Питчинг", "Управление командой"],
      pathways: [
        { title: "Снять 10 короткометражек", detail: "Телефон сойдёт. Объём строит вкус быстрее теории." },
        { title: "Подачи на фестивали", detail: "Местные фестивали достижимы и дают обратную связь." },
        { title: "Кино-программа или пропустить", detail: "USC, NYU, AFI если элита. Иначе ученичество на реальных съёмках." },
        { title: "Работа в продакшен-компании", detail: "PA → AD → режиссёр. Годы." },
      ],
    },
    uz: {
      title: "Kino rejissyori",
      summary: "Vizual hikoyalar — rejissyorlik, prodyuserlik va ijodiy ko'rinishni shakllantirish.",
      aiRiskRationale:
        "Generativ video qisqa shakl va reklamada tez o'sayotir. Uzun nutqiy hikoya, sahnada yetakchilik va o'ziga xos ko'rinish hozircha inson qo'lida.",
      requiredEducation: "O'zgaruvchan — kino maktabi foydali, lekin shart emas; portfel hal qiluvchi",
      keySkills: ["Rejissyorlik", "Hikoya aytish", "Kino savodxonligi", "Loyiha boshqaruvi", "Ko'rinish"],
      tasks: ["Stsenariy yozish", "Sahnada rejissyorlik", "Montaj nazorati", "Pitching", "Jamoa boshqaruvi"],
      pathways: [
        { title: "10 ta qisqa metrajli film qiling", detail: "Telefon yetadi. Hajm did nazariyasidan tezroq quradi." },
        { title: "Festivallarga topshirish", detail: "Mahalliy kino festivallari erishish mumkin va teskari aloqali." },
        { title: "Kino dasturi yoki o'tkazib yuborish", detail: "USC, NYU, AFI agar elit. Aks holda haqiqiy syomkalarda shogird." },
        { title: "Prodakshen kompaniyada ish", detail: "PA → AD → rejissyor. Yillar." },
      ],
    },
  },

  "music-producer": {
    ru: {
      title: "Музыкальный продюсер",
      summary: "Формирует записанную музыку — звукорежиссура, аранжировка, микс и творческое направление.",
      aiRiskRationale:
        "Генерация AI стэмов, вокала и треков быстро улучшается. Топ-продюсеры останутся; средний сегмент сжимается.",
      requiredEducation: "Самообучение + портфолио; некоторые идут в Berklee / Full Sail",
      keySkills: ["DAW (Ableton, Logic, Pro Tools)", "Микс", "Мастеринг", "Аранжировка", "Работа с артистами"],
      tasks: ["Создание битов / аранжировок", "Микс", "Мастеринг", "Коучинг артистов", "Лидерство в студии"],
      pathways: [
        { title: "Выберите один DAW и освойте", detail: "Ableton или Logic. 1000 часов — не обсуждается." },
        { title: "Публиковать релизы", detail: "Distrokid, Bandcamp, SoundCloud. Публичные репы строят вкус." },
        { title: "Сотрудничать с вокалистами", detail: "Самая сложная часть — люди; начинайте рано." },
        { title: "Звукорежиссура в реальной студии", detail: "Репы с топ-оборудованием и реальными артистами." },
      ],
    },
    uz: {
      title: "Musiqa prodyuseri",
      summary: "Yozilgan musiqani shakllantiradi — ovoz muhandisligi, aranjirovka, miks va ijodiy yo'nalish.",
      aiRiskRationale:
        "AI stem, vokal va treklarni tez yaxshilamoqda. Top prodyuserlar qoladi; o'rtacha bozor siqilmoqda.",
      requiredEducation: "Mustaqil o'rganish + portfel; ba'zilar Berklee / Full Sail'ga boradi",
      keySkills: ["DAW (Ableton, Logic, Pro Tools)", "Miks", "Mastering", "Aranjirovka", "Artist bilan ishlash"],
      tasks: ["Bit / aranjirovka yaratish", "Miks", "Mastering", "Artist kouchingi", "Studiya sessiya yetakchiligi"],
      pathways: [
        { title: "Bitta DAW'ni o'zlashtiring", detail: "Ableton yoki Logic. 1000 soat majburiy." },
        { title: "Ommaviy chiqaring", detail: "Distrokid, Bandcamp, SoundCloud. Ommaviy mashqlar did quradi." },
        { title: "Vokalistlar bilan hamkorlik", detail: "Eng qiyin qism — odamlar; erta boshlang." },
        { title: "Haqiqiy studiyada muhandislik", detail: "Yaxshi jihoz va haqiqiy artistlar bilan mashq." },
      ],
    },
  },

  "investment-banker": {
    ru: {
      title: "Инвестбанкир",
      summary: "Консультирует компании по M&A, привлечению капитала и стратегическим сделкам — долгие часы, высокая компенсация в начале карьеры.",
      aiRiskRationale:
        "Производство презентаций, фин-моделирование и DD-поддержка уже сильно усилены ИИ. Клиентские отношения и суждение по сделкам остаются за человеком; junior headcount сжимается.",
      requiredEducation: "Топ-вуз; финансы/экономика предпочтительны",
      keySkills: ["Финансовое моделирование", "Оценка", "PowerPoint", "Коммуникация с клиентом", "Выносливость"],
      tasks: ["Финансовые модели", "Pitchbook'и", "Due diligence", "Встречи с клиентами", "Переговоры по сделкам"],
      pathways: [
        { title: "Excel + бухучёт", detail: "В идеале до вуза." },
        { title: "Курс моделирования", detail: "Wall Street Prep, Breaking Into Wall Street." },
        { title: "Target school undergrad", detail: "Penn, NYU, Michigan и т.д. Нетворкинг — половина игры." },
        { title: "Bulge bracket / EB summer", detail: "Второкурсник — реальная планка." },
      ],
    },
    uz: {
      title: "Investitsion bankir",
      summary: "Kompaniyalarga M&A, kapital jalb qilish va strategik bitimlar bo'yicha maslahat — uzun soatlar, karyera boshida yuqori kompensatsiya.",
      aiRiskRationale:
        "Pitch-deck ishlab chiqarish, moliyaviy modellashtirish va DD qo'llab-quvvatlash allaqachon AI bilan kuchaytirilgan. Mijoz munosabatlari va bitim hukmi inson qo'lida; junior headcount siqilishi mumkin.",
      requiredEducation: "Top universitet; moliya/iqtisod afzal",
      keySkills: ["Moliyaviy modellashtirish", "Baholash", "PowerPoint", "Mijoz bilan muloqot", "Chidamlilik"],
      tasks: ["Moliyaviy modellar qurish", "Pitchbook ishlab chiqarish", "Due diligence", "Mijozlar bilan uchrashuv", "Bitim muzokaralari"],
      pathways: [
        { title: "Excel + buxgalteriya hisobi", detail: "Universitetdan oldin yaxshisi." },
        { title: "Modellashtirish kursi", detail: "Wall Street Prep, Breaking Into Wall Street." },
        { title: "Target school bakalavr", detail: "Penn, NYU, Michigan va h.k. Networking — o'yinning yarmi." },
        { title: "Bulge bracket / EB summer amaliyot", detail: "Ikkinchi kurs — haqiqiy chegara." },
      ],
    },
  },

  "consultant": {
    ru: {
      title: "Бизнес-консультант",
      summary: "Консультирует компании по стратегии, операциям и трансформации — структурированное решение задач в индустриях.",
      aiRiskRationale:
        "Производство слайдов, синтез ресёрча и анализы сильно усилены ИИ. Клиентские отношения, change management и старшее суждение остаются устойчивыми.",
      requiredEducation: "Топ-вуз; MBA для старших треков",
      keySkills: ["Структурное решение задач", "Коммуникация", "Excel/PowerPoint", "Управление клиентами", "Количественный анализ"],
      tasks: ["Ресёрч и синтез", "Excel-моделирование", "Слайды", "Воркшопы с клиентом", "Сопровождение внедрения"],
      pathways: [
        { title: "Практика кейсов", detail: "Case In Point, Crack the Case — со школы." },
        { title: "Кейс-клубы", detail: "В вузе клубы ведут моки еженедельно." },
        { title: "Target school", detail: "MBB набирают из конкретных школ." },
        { title: "Summer associate в MBB или T2", detail: "McKinsey, BCG, Bain или Big 4 strategy." },
      ],
    },
    uz: {
      title: "Biznes konsultant",
      summary: "Kompaniyalarga strategiya, operatsiyalar va transformatsiya bo'yicha maslahat — sohalararo tizimli muammolarni hal qilish.",
      aiRiskRationale:
        "Slayd ishlab chiqarish, tadqiqot sintezi va tahlillar AI bilan kuchli kuchaytirilgan. Mijoz munosabatlari, change management va katta hukm barqaror qoladi.",
      requiredEducation: "Top universitet; katta yo'nalishlar uchun MBA",
      keySkills: ["Tizimli muammoni hal qilish", "Kommunikatsiya", "Excel/PowerPoint", "Mijozni boshqarish", "Miqdoriy tahlil"],
      tasks: ["Tadqiqot va sintez", "Excel modellashtirish", "Slayd ishlab chiqarish", "Mijoz vorkshoplari", "Joriy etish nazorati"],
      pathways: [
        { title: "Case amaliyoti", detail: "Case In Point, Crack the Case — maktabdayoq boshlang." },
        { title: "Case klublar", detail: "Universitet klublari haftalik mock intervyu." },
        { title: "Target school", detail: "MBB ma'lum maktablardan ko'p oladi." },
        { title: "MBB yoki T2'da summer associate", detail: "McKinsey, BCG, Bain yoki Big 4 strategy." },
      ],
    },
  },

  "k12-teacher": {
    ru: {
      title: "Учитель школы",
      summary: "Учит учеников начальной и средней школы — преподавание, наставничество, дизайн учебных программ.",
      aiRiskRationale:
        "Планирование уроков и проверка работ частично автоматизируются. Живое присутствие в классе, наставничество и управление поведением остаются незаменимо человеческими.",
      requiredEducation: "Бакалавриат + педагогическая лицензия",
      keySkills: ["Педагогика", "Управление классом", "Предметная экспертиза", "Коммуникация", "Дифференцированное обучение"],
      tasks: ["Проведение уроков", "Планирование уроков", "Проверка работ", "Конференции с учениками", "Дизайн программы"],
      pathways: [
        { title: "Репетиторство младшего ученика", detail: "Самый честный сигнал: нравится ли вам реальная работа?" },
        { title: "Введение в педагогику", detail: "Lemov: Teach Like a Champion." },
        { title: "Бакалавриат + педагогический минор", detail: "Major по предмету + педагогический минор или post-bac сертификация." },
        { title: "Студенческая практика", detail: "1 год менторской работы в классе." },
      ],
    },
    uz: {
      title: "Maktab o'qituvchisi",
      summary: "Boshlang'ich va o'rta maktab o'quvchilarini o'qitadi — sinfda o'qitish, mentorlik, o'quv dasturini loyihalash.",
      aiRiskRationale:
        "Dars rejalashtirish va baholash qisman avtomatlashtiriladi. Sinfda jonli ishtirok, mentorlik va xulqni boshqarish o'rnini bosib bo'lmas inson ishi.",
      requiredEducation: "Bakalavr + o'qituvchilik litsenziyasi",
      keySkills: ["Pedagogika", "Sinfni boshqarish", "Mavzu mutaxassisligi", "Kommunikatsiya", "Tabaqalashtirilgan ta'lim"],
      tasks: ["Dars o'tish", "Dars rejalashtirish", "Baholash", "O'quvchi bilan suhbat", "O'quv dasturini loyihalash"],
      pathways: [
        { title: "Kichik o'quvchiga tyutorlik", detail: "Eng halol erta signal: haqiqiy ishni yoqtirasizmi?" },
        { title: "Pedagogika nazariyasiga oid", detail: "Lemov: Teach Like a Champion'ni o'qing." },
        { title: "Bakalavr + pedagogika", detail: "Mavzu major + pedagogika minor yoki post-bac sertifikatsiya." },
        { title: "Talaba amaliyoti", detail: "Sinfda 1 yil mentor bilan." },
      ],
    },
  },

  "professor": {
    ru: {
      title: "Преподаватель университета",
      summary: "Преподаёт и ведёт исследования в университете — tenure track или non-tenure track.",
      aiRiskRationale:
        "Лекционный контент всё более заменим; оригинальные исследования, руководство аспирантами и дисциплинарное лидерство остаются за человеком. Структура tenure тормозит дизрапцию.",
      requiredEducation: "PhD + постдок",
      keySkills: ["Дизайн исследований", "Письмо", "Преподавание", "Грантрайтинг", "Наставничество"],
      tasks: ["Преподавание курсов", "Проведение исследований", "Написание грантов", "Руководство студентами", "Peer review"],
      pathways: [
        { title: "Найти научного руководителя", detail: "Чем раньше, тем лучше. Пишите профессорам напрямую." },
        { title: "Исследования в бакалавриате", detail: "REU летом; со-автор статьи, если получится." },
        { title: "PhD программа", detail: "Только с финансированием. Никогда не платите за PhD по гуманитарным." },
        { title: "Постдок + поиск tenure-track", detail: "Жестокий рынок. Имейте план Б." },
      ],
    },
    uz: {
      title: "Universitet professori",
      summary: "Universitetda o'qitadi va tadqiqot olib boradi — tenure track yoki non-tenure track.",
      aiRiskRationale:
        "Lektsiya tarkibi tobora almashinadi; original tadqiqot, doktoranturani boshqarish va sohani yetakchilik inson qo'lida qoladi. Tenure tuzilmasi disruption'ni sekinlashtiradi.",
      requiredEducation: "PhD + postdok",
      keySkills: ["Tadqiqot dizayni", "Yozish", "O'qitish", "Grant yozish", "Mentorlik"],
      tasks: ["Kurslarni o'qitish", "Tadqiqot olib borish", "Grant yozish", "Talabalarni boshqarish", "Peer review"],
      pathways: [
        { title: "Ilmiy mentor topish", detail: "Qancha erta — shuncha yaxshi. Universitet professorlariga to'g'ridan-to'g'ri yozing." },
        { title: "Bakalavr tadqiqot", detail: "Yozda REU; agar imkon bo'lsa, maqola hammuallifi." },
        { title: "PhD dasturi", detail: "Faqat moliyalanishtirilgan. Insoniyat fanlari PhD'siga hech qachon to'lamang." },
        { title: "Postdok + tenure-track izlash", detail: "Shafqatsiz bozor. Plan B bo'lsin." },
      ],
    },
  },

  "lawyer-litigation": {
    ru: {
      title: "Адвокат-литигатор",
      summary: "Представляет клиентов в суде — аргументация, доказательства, переговоры, защита.",
      aiRiskRationale:
        "Просмотр документов и составление brief'ов сильно усилены ИИ. Адвокатура в суде, суждение и переговоры остаются устойчивыми. Работа junior-ассоциатов сжимается.",
      requiredEducation: "JD + bar exam",
      keySkills: ["Юридический ресёрч", "Убеждающее письмо", "Адвокатура", "Переговоры", "Стратегия дела"],
      tasks: ["Юридический ресёрч", "Составление документов", "Адвокатура в суде", "Консультация клиента", "Депоновки"],
      pathways: [
        { title: "Дебаты / mock trial", detail: "Ближе всего к реальной практике. Со школы." },
        { title: "Сильный writing-heavy major", detail: "Философия, история, английский, эконом. GPA важен для LSAT-adjusted приёма." },
        { title: "LSAT + JD", detail: "Top-14 школы доминируют в big-law и клерках." },
        { title: "Клерк или associate в фирме", detail: "Первые два года определяют траекторию." },
      ],
    },
    uz: {
      title: "Sud advokati",
      summary: "Mijozlarni sudda ifodalaydi — argumentatsiya, dalillar, muzokaralar, himoya.",
      aiRiskRationale:
        "Hujjat ko'rib chiqish va brief tuzish AI bilan kuchli kuchaytirilgan. Sud advokatura, hukm va muzokaralar barqaror qoladi. Junior associate ishi siqilmoqda.",
      requiredEducation: "JD + bar exam",
      keySkills: ["Yuridik tadqiqot", "Ishontiruvchi yozish", "Advokatura", "Muzokaralar", "Ish strategiyasi"],
      tasks: ["Yuridik tadqiqot", "Hujjat tuzish", "Sud advokaturasi", "Mijoz maslahati", "Deponovkalar"],
      pathways: [
        { title: "Debate / mock trial", detail: "Haqiqiy amaliyotga eng yaqin analog. Maktabdayoq boshlang." },
        { title: "Yozish-og'ir major", detail: "Falsafa, tarix, ingliz, iqtisod. GPA LSAT-adjusted qabul uchun muhim." },
        { title: "LSAT + JD", detail: "Top-14 maktablar big-law va clerkship'larda hukmron." },
        { title: "Clerkship yoki firma associate", detail: "Birinchi ikki yil yo'nalishni belgilaydi." },
      ],
    },
  },

  "paralegal": {
    ru: {
      title: "Параюрист",
      summary: "Поддерживает юристов в ресёрче, подготовке документов и ведении дел.",
      aiRiskRationale:
        "Просмотр документов, проверка цитирования и шаблонные документы — именно те задачи, в которых LLM сильны. Роль вероятно консолидируется в меньшее число высококвалифицированных позиций.",
      requiredEducation: "Associate's или сертификат",
      keySkills: ["Юридический ресёрч", "Составление документов", "Системы кейс-менеджмента", "Внимание к деталям"],
      tasks: ["Просмотр документов", "Проверка цитирования", "Управление файлами", "Приём клиентов"],
      pathways: [
        { title: "Подумать о росте в сторону юр. школы", detail: "Дно параюриста размывается." },
        { title: "Сертификат ABA-программы", detail: "Если продолжать — целить в AI-augmented практику." },
        { title: "Нишировать в litigation support / e-discovery", detail: "Технический край поля устойчивее." },
        { title: "Поворот в JD или смежный operations", detail: "Legal ops, compliance, contract management." },
      ],
    },
    uz: {
      title: "Yuridik yordamchi",
      summary: "Yuristlarga tadqiqot, hujjat tayyorlash va ish boshqarishda yordam beradi.",
      aiRiskRationale:
        "Hujjat ko'rib chiqish, iqtibos tekshirish va shablon tuzish — LLM ustun bo'lgan vazifalar. Rol kamroq, lekin yuqori malakali pozitsiyalarga konsolidatsiyalanadi.",
      requiredEducation: "Associate's yoki sertifikat",
      keySkills: ["Yuridik tadqiqot", "Hujjat tuzish", "Ish boshqaruv tizimi", "Detallarga e'tibor"],
      tasks: ["Hujjat ko'rib chiqish", "Iqtibos tekshirish", "Fayl boshqaruvi", "Mijozni qabul qilish"],
      pathways: [
        { title: "Yuridik maktab tomon o'sishni o'ylab ko'ring", detail: "Paralegal tagi qattiq emas." },
        { title: "ABA-tasdiqlangan dastur sertifikati", detail: "Agar davom etsangiz, AI-augmented amaliyotga moslang." },
        { title: "Litigation support / e-discovery'ga nishshalashing", detail: "Sohaning texnik tomoni barqarorroq." },
        { title: "JD pivot yoki yondosh operations", detail: "Legal ops, compliance, contract management." },
      ],
    },
  },

  "accountant": {
    ru: {
      title: "Бухгалтер",
      summary: "Готовит и анализирует финансовые отчёты, аудит и налоги.",
      aiRiskRationale:
        "Бухучёт и налоговая подготовка всё больше автоматизируются. CPA-уровень advisory, сложные аудиты и forensic accounting остаются устойчивыми.",
      requiredEducation: "Бакалавриат бухучёта + CPA для роста",
      keySkills: ["Финансовая отчётность", "Налоговое право", "Аудит", "Excel", "GAAP"],
      tasks: ["Бухучёт", "Подготовка налогов", "Полевой аудит", "Финансовое советничество", "Forensic-анализ"],
      pathways: [
        { title: "Пересмотрите scope", detail: "Чистый бухучёт умирает. CPA-track advisory — нет." },
        { title: "Бакалавриат бухучёта", detail: "Требуется для CPA в большинстве штатов." },
        { title: "CPA-экзамен", detail: "Четыре части. Отличает от автоматизируемой работы." },
        { title: "Ниша advisory / forensics", detail: "Области, где суждение важнее вычислений." },
      ],
    },
    uz: {
      title: "Hisobchi",
      summary: "Moliyaviy hisobotlar, audit va soliqlarni tayyorlaydi va tahlil qiladi.",
      aiRiskRationale:
        "Bookkeeping va soliq tayyorlash tobora avtomatlashmoqda. CPA darajadagi maslahat, murakkab audit va forensic accounting barqaror qoladi.",
      requiredEducation: "Buxgalteriya bakalavri + o'sish uchun CPA",
      keySkills: ["Moliyaviy hisobot", "Soliq qonuni", "Audit", "Excel", "GAAP"],
      tasks: ["Bookkeeping", "Soliq tayyorlash", "Audit ishi", "Moliyaviy maslahat", "Forensik tahlil"],
      pathways: [
        { title: "Ko'lamni qayta ko'rib chiqing", detail: "Sof bookkeeping o'lmoqda. CPA-yo'lli maslahat emas." },
        { title: "Buxgalteriya bakalavri", detail: "Aksariyat shtatlarda CPA uchun talab qilinadi." },
        { title: "CPA imtihoni", detail: "To'rt qism. Avtomatlashtiriladigan ishdan ajratadi." },
        { title: "Advisory / forensics'da ixtisoslashing", detail: "Hukm hisoblashdan muhimroq sohalar." },
      ],
    },
  },

  "translator": {
    ru: {
      title: "Переводчик / Устный переводчик",
      summary: "Переводит письменный или устный контент — исторически профессиональная услуга.",
      aiRiskRationale:
        "Машинный перевод достиг паритета с человеческим для большинства коммерческих кейсов к 2024 году. Live-интерпретация в высокоставочных сеттингах (юр., мед., дипломатия) остаётся устойчивой нишей.",
      requiredEducation: "Бакалавриат + нативная свобода",
      keySkills: ["Билингвальное владение", "Культурный контекст", "Предметная экспертиза", "Скорость"],
      tasks: ["Письменный перевод", "Локализация документов", "Живая интерпретация (мед./юр.)", "Культурное консультирование"],
      pathways: [
        { title: "Поворот в высокоставочную интерпретацию", detail: "Суд, медицина, конференция. Защищённая ниша." },
        { title: "Сертификация (суд / мед.)", detail: "ATA-сертификация, госуд. судебная." },
        { title: "Развить SME (юр./мед.) экспертизу", detail: "Перевода уже недостаточно." },
        { title: "Полный поворот в лингвистику, право или преподавание", detail: "Будьте честны с траекторией." },
      ],
    },
    uz: {
      title: "Tarjimon",
      summary: "Yozma yoki og'zaki kontentni tarjima qiladi — tarixan professional xizmat.",
      aiRiskRationale:
        "Mashina tarjimasi 2024-yilga kelib aksariyat tijorat ehtiyojlari uchun inson tarjimasi bilan tenglashdi. Yuqori xavfli sohalarda (yuridik, tibbiy, diplomatik) jonli tarjimonlik barqaror nisha bo'lib qoladi.",
      requiredEducation: "Bakalavr + manba tilda mahalliy darajada",
      keySkills: ["Ikki tilli bilim", "Madaniy kontekst", "Sohaviy mutaxassislik", "Tezlik"],
      tasks: ["Yozma tarjima", "Hujjat lokalizatsiyasi", "Jonli tarjima (tibbiy/yuridik)", "Madaniy maslahat"],
      pathways: [
        { title: "Yuqori xavfli tarjimonlikka burilish", detail: "Sud, tibbiyot, konferentsiya. Himoyalangan nisha." },
        { title: "Sertifikatsiya (sud/tibbiy)", detail: "ATA sertifikati, davlat sud sertifikati." },
        { title: "SME (yuridik/tibbiy) mutaxassislik qurish", detail: "Faqat tarjima endi yetarli emas." },
        { title: "Til, huquq yoki o'qituvchilikka to'liq burilish", detail: "Yo'nalishga halol qarang." },
      ],
    },
  },

  "journalist": {
    ru: {
      title: "Журналист",
      summary: "Сообщает и пишет новости, расследования и истории в печати, цифре, эфире.",
      aiRiskRationale:
        "Рутинная отчётность и саммари автоматизируются. Расследовательская журналистика, репортажи с места и работа с источниками остаются устойчивыми, но бизнес-модель отрасли продолжает сжиматься.",
      requiredEducation: "Бакалавриат + портфолио публикаций",
      keySkills: ["Письмо", "Интервью", "Ресёрч", "Верификация", "Мультимедиа"],
      tasks: ["Wire-репортинг", "Long-form расследование", "Работа с источниками", "Мультимедиа-продакшен", "Фактчек"],
      pathways: [
        { title: "Писать публично каждую неделю", detail: "Substack, Medium, газета — массив работы важен." },
        { title: "Beat-опыт", detail: "Местный суд, совет, школьный совет. Где живут реальные истории." },
        { title: "Журналистика или самостоятельное портфолио", detail: "Оба варианта; портфолио важнее." },
        { title: "Стажировка в редакции + фриланс", detail: "Независимые потоки дохода критичны." },
      ],
    },
    uz: {
      title: "Jurnalist",
      summary: "Yangiliklar, tadqiqotlar va hikoyalarni bosma, raqamli, eshittirishlarda yoritadi va yozadi.",
      aiRiskRationale:
        "Oddiy hisobot va xulosa yozish avtomatlashtiriladi. Original tergov jurnalistikasi, hodisa joyidagi hisobot va manba ishi barqaror qoladi, lekin soha biznes-modeli siqilishda davom etadi.",
      requiredEducation: "Bakalavr + chop etilgan ishlar portfeli",
      keySkills: ["Yozish", "Suhbat", "Tadqiqot", "Verifikatsiya", "Multimedia"],
      tasks: ["Wire reporting", "Uzun shakl tergov", "Manba ishlashi", "Multimedia ishlab chiqarish", "Faktcheck"],
      pathways: [
        { title: "Har hafta ommaviy yozing", detail: "Substack, Medium, maktab gazetasi — ish hajmi muhim." },
        { title: "Beat tajriba", detail: "Mahalliy sud, kengash, maktab kengashi. Haqiqiy hikoyalar yashaydigan joy." },
        { title: "Jurnalistika diplomi yoki o'z portfeli", detail: "Ikkisi ham ishlaydi; portfel muhimroq." },
        { title: "Tahririyat amaliyoti + frilans", detail: "Mustaqil daromad oqimlari kritik." },
      ],
    },
  },

  "veterinarian": {
    ru: {
      title: "Ветеринар",
      summary: "Диагностирует и лечит животных — компаньоны, скот, экзотика или wildlife.",
      aiRiskRationale:
        "Физический осмотр, хирургические процедуры и эмоциональная поддержка владельцам — глубоко человеческие. ИИ помогает в анализе изображений.",
      requiredEducation: "DVM (4-летний ветеринарный докторат)",
      keySkills: ["Анатомия животных", "Хирургия", "Фармакология", "Коммуникация с клиентом", "Диагностика"],
      tasks: ["Физический осмотр", "Хирургия", "Интерпретация диагностики", "Документация", "Консультация клиента"],
      pathways: [
        { title: "Часы с животными", detail: "Приют, клиника, ферма. DVM-приём требует." },
        { title: "Pre-vet бакалавриат", detail: "Сильный био + химия + органика." },
        { title: "DVM программа", detail: "Только ~30 школ в США. Конкурентно." },
        { title: "Резидентура по специальности", detail: "Хирургия, кардиология, онкология — премия." },
      ],
    },
    uz: {
      title: "Veterinar shifokor",
      summary: "Hayvonlarni diagnoz qiladi va davolaydi — uy hayvonlari, chorva, ekzotik yoki yovvoyi.",
      aiRiskRationale:
        "Jismoniy ko'rik, jarrohlik amaliyotlari va egalariga hissiy yordam — chuqur insoniy. AI tasvir tahlilida yordam beradi.",
      requiredEducation: "DVM (4 yillik veterinariya doktori)",
      keySkills: ["Hayvonlar anatomiyasi", "Jarrohlik", "Farmakologiya", "Mijoz bilan muloqot", "Diagnostik fikrlash"],
      tasks: ["Jismoniy ko'rik", "Jarrohlik", "Diagnostik talqin", "Hujjatlashtirish", "Mijoz maslahati"],
      pathways: [
        { title: "Hayvonlar bilan soatlar", detail: "Boshpana, klinika, ferma. DVM qabuli talab qiladi." },
        { title: "Pre-vet bakalavri", detail: "Kuchli bio + kimyo + organik kimyo." },
        { title: "DVM dasturi", detail: "AQShda atigi ~30 maktab. Raqobatli." },
        { title: "Amaliyot + ixtisoslik rezidenturasi", detail: "Jarrohlik, kardiologiya, onkologiya — premium." },
      ],
    },
  },

  "research-scientist": {
    ru: {
      title: "Научный исследователь",
      summary: "Ведёт оригинальные исследования в академии или индустрии — life sciences, physical sciences, computing.",
      aiRiskRationale:
        "Обзор литературы и рутинный анализ сильно усилены ИИ. Генерация гипотез, дизайн экспериментов и фронтирная интуиция остаются за человеком.",
      requiredEducation: "PhD типично; магистратура для индустрии",
      keySkills: ["Дизайн экспериментов", "Статистика", "Предметная экспертиза", "Письмо", "Грантрайтинг"],
      tasks: ["Обзор литературы", "Дизайн экспериментов", "Анализ данных", "Написание статей", "Генерация гипотез"],
      pathways: [
        { title: "Волонтёрство в лаборатории", detail: "Местный университет. Холодная почта профессорам — многие согласятся." },
        { title: "Летние REU исследования", detail: "Программы NSF — подавать со школы." },
        { title: "Сильный STEM бакалавриат", detail: "Математика, CS, биология, физика — по целевому полю." },
        { title: "Финансированный PhD", detail: "Выбирайте советника, не школу. Travel дешевле оттуда." },
      ],
    },
    uz: {
      title: "Tadqiqotchi olim",
      summary: "Akademiyada yoki sanoatda original tadqiqot olib boradi — life sciences, fizika, hisoblash.",
      aiRiskRationale:
        "Adabiyotni ko'rib chiqish va oddiy tahlil AI bilan kuchli kuchaytirilgan. Gipoteza generatsiyasi, eksperiment dizayni va frontir intuitsiyasi inson qo'lida qoladi.",
      requiredEducation: "PhD odatiy; sanoat uchun magistr",
      keySkills: ["Eksperiment dizayni", "Statistika", "Sohaviy mutaxassislik", "Yozish", "Grant yozish"],
      tasks: ["Adabiyotni ko'rib chiqish", "Eksperiment dizayni", "Ma'lumotlar tahlili", "Maqola yozish", "Gipoteza generatsiyasi"],
      pathways: [
        { title: "Laboratoriyada volontyorlik / shadowing", detail: "Mahalliy universitet. Professorlarga sovuq xat — ko'pi rozi bo'ladi." },
        { title: "Yozgi tadqiqot (REU)", detail: "NSF moliyalashtirgan dasturlar — maktabdayoq topshiring." },
        { title: "Kuchli STEM bakalavri", detail: "Matematika, CS, biologiya, fizika — sohaga qarab." },
        { title: "Moliyalashtirilgan PhD", detail: "Maktabni emas, mentor tanlang. Sayohat o'sha yerdan arzon." },
      ],
    },
  },

  "civil-engineer": {
    ru: {
      title: "Гражданский инженер",
      summary: "Проектирует и курирует инфраструктурные проекты — здания, мосты, транспорт, водные системы.",
      aiRiskRationale:
        "Инструменты оптимизации дизайна ускоряют работу, но надзор на объекте, регуляторная навигация и координация со стейкхолдерами остаются за человеком. Инфраструктурные траты — попутный ветер.",
      requiredEducation: "Бакалавриат CE + лицензия PE",
      keySkills: ["Структурный дизайн", "CAD", "Управление проектом", "Регуляторика", "Надзор на объекте"],
      tasks: ["Расчёты дизайна", "Инспекция объекта", "Разрешительные работы", "Управление проектом", "Встречи с клиентом"],
      pathways: [
        { title: "Физика + матанализ", detail: "Фундамент любого CE-курса." },
        { title: "AutoCAD / Revit основы", detail: "Бесплатные студенческие лицензии." },
        { title: "Бакалавриат Civil Engineering", detail: "Только ABET-аккредитованная программа." },
        { title: "EIT → PE лицензия", detail: "Тесты обрамляют карьеру; PE — главный гейт." },
      ],
    },
    uz: {
      title: "Fuqarolik muhandisi",
      summary: "Infratuzilma loyihalarini loyihalaydi va nazorat qiladi — binolar, ko'priklar, transport, suv tizimlari.",
      aiRiskRationale:
        "Dizayn optimallashtirish vositalari ishni tezlashtiradi, lekin ob'ektdagi nazorat, qonuniy navigatsiya va stakeholderlar bilan koordinatsiya inson qo'lida. Infratuzilma harajatlari yordamchi shamol.",
      requiredEducation: "CE bakalavri + PE litsenziyasi",
      keySkills: ["Konstruktiv dizayn", "CAD", "Loyihani boshqarish", "Tartibga solish kodlari", "Ob'ekt nazorati"],
      tasks: ["Dizayn hisoblari", "Ob'ekt tekshiruvi", "Ruxsat / tartibga solish ishi", "Loyihani boshqarish", "Mijozlar bilan uchrashuv"],
      pathways: [
        { title: "Fizika + matematika tahlili", detail: "Har bir CE kursining poydevori." },
        { title: "AutoCAD / Revit asoslari", detail: "Bepul talabalar litsenziyasi." },
        { title: "Fuqarolik muhandisligi bakalavri", detail: "Faqat ABET-akkreditatsiyalangan dastur qabul qilinadi." },
        { title: "EIT → PE litsenziya", detail: "Imtihonlar karyerani belgilaydi; PE asosiy darvoza." },
      ],
    },
  },

  "pilot": {
    ru: {
      title: "Коммерческий пилот",
      summary: "Управляет коммерческими воздушными судами — авиалинии, карго, чартер или спец. операции.",
      aiRiskRationale:
        "Автопилот ведёт большую часть круиза. Принятие решений, аварийные ситуации и регуляторное требование двух пилотов остаются. Single-pilot операции — долгосрочная угроза (десятилетия).",
      requiredEducation: "ATP сертификат + 1500 лётных часов",
      keySkills: ["Системы ВС", "Решения под давлением", "Коммуникация", "Регуляторика", "Выносливость"],
      tasks: ["Управление ВС", "Pre-flight планирование", "Реакция на аварии", "Координация экипажа"],
      pathways: [
        { title: "Private pilot license", detail: "С 17 лет. ~$15K, но окупается." },
        { title: "Instrument rating + commercial", detail: "Стэкайте рейтинги." },
        { title: "CFI (инструктор)", detail: "Накопление часов к ATP-минимуму." },
        { title: "Региональная → магистральная авиалиния", detail: "Большая зарплата через 5–7 лет seniority." },
      ],
    },
    uz: {
      title: "Tijoriy uchuvchi",
      summary: "Tijoriy havo kemalarini boshqaradi — havo yo'llari, yuk, charter yoki maxsus operatsiyalar.",
      aiRiskRationale:
        "Avtopilot kruizning aksariyatini ushlab turadi. Qaror qabul qilish, favqulodda holatlar va ikki uchuvchi talabi qoladi. Single-pilot operatsiyalar — uzoq muddatli tahdid (o'n yilliklar).",
      requiredEducation: "ATP sertifikat + 1500 uchish soati",
      keySkills: ["Havo kemasi tizimlari", "Bosim ostida qaror", "Kommunikatsiya", "Qonuniy bilim", "Chidamlilik"],
      tasks: ["Havo kemasini boshqarish", "Pre-flight rejalashtirish", "Favqulodda javob", "Ekipaj koordinatsiyasi"],
      pathways: [
        { title: "Private pilot license", detail: "17 yoshdan. ~$15K, lekin qaytaradi." },
        { title: "Instrument rating + commercial", detail: "Reytinglarni to'plang." },
        { title: "Flight instructor (CFI)", detail: "ATP minimumiga soat to'plash." },
        { title: "Mintaqaviy → asosiy havo yo'li", detail: "Katta maosh 5–7 yil seniority'dan keyin." },
      ],
    },
  },

  "marketing-manager": {
    ru: {
      title: "Маркетинговый менеджер",
      summary: "Планирует и реализует маркетинговую стратегию — бренд, перформанс, рост — по каналам.",
      aiRiskRationale:
        "Производство контента, тестирование копий и базовая аналитика сильно автоматизированы. Бренд-стратегия, кросс-функциональное лидерство и инсайт клиента остаются устойчивыми.",
      requiredEducation: "Бакалавриат + портфолио результатов",
      keySkills: ["Бренд-стратегия", "Перформанс-маркетинг", "Аналитика", "Копирайтинг", "Кросс-функциональное лидерство"],
      tasks: ["Концепция кампании", "Копирайтинг", "Анализ метрик", "Кросс-функциональное лидерство", "Бренд-позиционирование"],
      pathways: [
        { title: "Запустить реальную кампанию", detail: "Что угодно. Локальный бизнес, клуб. Реальные затраты, реальные результаты." },
        { title: "Бесплатные сертификации Google / Meta", detail: "Дёшево, признанные." },
        { title: "Бакалавриат любой", detail: "Маркетинг ОК, но не обязателен." },
        { title: "Growth или brand стажировка", detail: "Direct-response шоп или потребительский бренд." },
      ],
    },
    uz: {
      title: "Marketing menejeri",
      summary: "Marketing strategiyasini rejalashtiradi va amalga oshiradi — brend, samaradorlik, o'sish — kanallarda.",
      aiRiskRationale:
        "Kontent ishlab chiqarish, matn variantlarini sinash va oddiy analitika kuchli avtomatlashtirilgan. Brend strategiyasi, kross-funksional yetakchilik va mijoz insayti barqaror qoladi.",
      requiredEducation: "Bakalavr + natijalar portfeli",
      keySkills: ["Brend strategiyasi", "Samaradorlik marketingi", "Analitika", "Kopirayting", "Kross-funksional yetakchilik"],
      tasks: ["Kampaniya konsepti", "Kopirayting", "Analitika ko'rib chiqish", "Kross-funksional yetakchilik", "Brend pozitsiyalash"],
      pathways: [
        { title: "Haqiqiy kampaniya o'tkazing", detail: "Har qanday. Mahalliy biznes, maktab klubi. Haqiqiy xarajat, haqiqiy natija." },
        { title: "Bepul Google / Meta sertifikatlari", detail: "Arzon, tan olingan." },
        { title: "Har qanday bakalavr", detail: "Marketing major yaxshi, lekin majburiy emas." },
        { title: "Growth yoki brend amaliyoti", detail: "Direct-response shop yoki iste'mol brendi." },
      ],
    },
  },

  "chef": {
    ru: {
      title: "Шеф-повар",
      summary: "Разрабатывает меню, ведёт кухни и создаёт food-впечатления в ресторанах, отелях и частных контекстах.",
      aiRiskRationale:
        "Готовка фундаментально физическая и сенсорная. Часть back-of-house планирования помогает ИИ; творческое направление и гостеприимство — нет.",
      requiredEducation: "Кулинарная школа опционально; обычно ученичество",
      keySkills: ["Работа с ножом", "Сочетания вкусов", "Лидерство на кухне", "Управление себестоимостью", "Mise en place"],
      tasks: ["Готовка и подача", "Разработка меню", "Лидерство на кухне", "Инвентарь и себестоимость"],
      pathways: [
        { title: "Stage в реальной кухне", detail: "Даже одна смена открывает глаза. Бесплатно, часто доступно." },
        { title: "Линейный повар", detail: "Те самые репы, которые делают настоящего шефа." },
        { title: "Кулинарная школа или 5 лет стажа", detail: "Оба пути работают; репы выигрывают в долгую." },
        { title: "Sous chef → chef de cuisine", detail: "Годы прогрессии. Своё место к 10+ году." },
      ],
    },
    uz: {
      title: "Oshpaz",
      summary: "Menyu ishlab chiqadi, oshxonalarni boshqaradi va restoranlar, mehmonxonalar va xususiy joylarda taom tajribasini yaratadi.",
      aiRiskRationale:
        "Pishirish tubdan jismoniy va sensorik. Back-of-house rejalashtirishning bir qismi AI yordamida bo'lishi mumkin; ijodiy yo'nalish va mehmondo'stlik almashinmas.",
      requiredEducation: "Kulinariya maktabi ixtiyoriy; shogirdlik odatiy",
      keySkills: ["Pichoq ko'nikmasi", "Ta'm uyg'unligi", "Oshxona yetakchiligi", "Xarajat boshqaruvi", "Mise en place"],
      tasks: ["Pishirish va plating", "Menyu ishlab chiqish", "Oshxona yetakchiligi", "Inventarizatsiya va xarajat"],
      pathways: [
        { title: "Haqiqiy oshxonada stage", detail: "Hatto bir smena ko'zni ochadi. Bepul, ko'pincha mavjud." },
        { title: "Line cook pozitsiyasi", detail: "Haqiqiy oshpaz quradigan mashqlar." },
        { title: "Kulinariya maktabi yoki 5 yil stage", detail: "Ikki yo'l ham ishlaydi; mashq uzoq muddatli yutadi." },
        { title: "Sous chef → chef de cuisine", detail: "Yillar yangilanish. 10+ yilga o'z joyi." },
      ],
    },
  },
};
