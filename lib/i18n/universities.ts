import type { Locale } from "./index";
import type { University } from "../db/schema";

export type UniversityOverride = {
  // Universities keep their original names — proper nouns aren't translated.
  // We translate the description, scholarship note, and rationale strings.
  description?: string;
  scholarshipNote?: string;
  careerFit?: Array<{ rationale: string }>; // same order as base
};

export const UNIVERSITIES_I18N: Record<string, Partial<Record<Locale, UniversityOverride>>> = {
  mit: {
    ru: {
      description:
        "Глобальный центр инженерии, computer science и AI-исследований. CSAIL — одна из крупнейших AI-лабораторий в мире. Сильный акцент на предпринимательство — компании выпускников генерируют $1.9 трлн годовой выручки.",
      scholarshipNote:
        "Need-blind приём для всех абитуриентов. ~58% бакалавров получают финансовую помощь; средний грант покрывает 75% обучения.",
    },
    uz: {
      description:
        "Muhandislik, kompyuter fanlari va AI tadqiqotlari bo'yicha global markaz. CSAIL — dunyodagi eng katta AI laboratoriyalaridan biri. Tadbirkorlikka kuchli urg'u — bitiruvchilar kompaniyalari yiliga $1.9 trillion daromad ishlab chiqaradi.",
      scholarshipNote:
        "Barcha abituriyentlar uchun need-blind qabul. Bakalavrlarning ~58% moliyaviy yordam oladi; o'rtacha grant o'qish to'lovining 75% qoplaydi.",
    },
  },
  stanford: {
    ru: {
      description:
        "Интеллектуальное сердце Silicon Valley. Stanford AI Lab (SAIL), основанная Джоном Маккарти, — родина современного AI. Выпускники основали Google, Yahoo, NVIDIA, Cisco, Instagram, LinkedIn, Netflix.",
      scholarshipNote: "Бесплатное обучение для семей с доходом ниже $150K. Need-based помощь для большинства студентов.",
    },
    uz: {
      description:
        "Silicon Valley'ning intellektual yuragi. Stanford AI Lab (SAIL) zamonaviy AI'ning beshigi. Bitiruvchilar Google, Yahoo, NVIDIA, Cisco, Instagram, LinkedIn, Netflix kabi kompaniyalarni asos solgan.",
      scholarshipNote: "Daromadi $150K'dan past oilalar uchun bepul o'qish. Aksariyat talabalar uchun need-based yordam.",
    },
  },
  cmu: {
    ru: {
      description:
        "Дом первой AI-программы в мире (1956) и Robotics Institute. По версии US News — сильнейший CS-факультет глобально, особенно по системам, AI и машинному обучению.",
    },
    uz: {
      description:
        "Dunyodagi birinchi AI dasturining (1956) va Robotics Institute'ning uyi. US News'ga ko'ra — global miqyosda eng kuchli CS bo'limi, ayniqsa tizimlar, AI va mashinaviy o'rganishda.",
    },
  },
  berkeley: {
    ru: {
      description:
        "Топ-государственный университет в мире. BAIR (Berkeley AI Research) — одна из самых цитируемых AI-лабораторий. Сильные междисциплинарные программы и исключительная ценность для резидентов Калифорнии.",
    },
    uz: {
      description:
        "Dunyodagi top davlat universiteti. BAIR (Berkeley AI Research) — eng ko'p iqtibos qilingan AI laboratoriyalaridan biri. Kuchli kross-disiplinar dasturlar va Kaliforniya rezidentlari uchun ajoyib qiymat.",
    },
  },
  harvard: {
    ru: {
      description:
        "Самый престижный университет в мире. Сильный во всех областях, особенно элитные результаты в праве, медицине, бизнесе, государственной службе и гуманитарных науках.",
    },
    uz: {
      description:
        "Dunyodagi eng nufuzli universitet. Barcha sohalarda kuchli, ayniqsa huquq, tibbiyot, biznes, davlat boshqaruvi va gumanitar fanlarda elit natijalar.",
    },
  },
  oxford: {
    ru: {
      description:
        "Старейший англоязычный университет. Система тьюторов даёт интенсивное индивидуальное обучение. Сильный во всех областях с элитными гуманитарными, естественными науками и PPE.",
    },
    uz: {
      description:
        "Eng qadimgi inglizzabon universitet. Tyutorlik tizimi qattiq individual ta'lim beradi. Barcha sohalarda kuchli, ayniqsa elit gumanitar, tabiiy fanlar va PPE.",
    },
  },
  cambridge: {
    ru: {
      description:
        "Глобальная элита. 121 Нобелевский лауреат среди аффилированных. Сильный в математике, естественных науках, computing и инженерии с легендарной системой колледжей.",
    },
    uz: {
      description:
        "Global elit. 121 Nobel sovrindori. Matematika, fan, computing va muhandislikda kuchli, mashhur kollej tizimi bilan.",
    },
  },
  "eth-zurich": {
    ru: {
      description:
        "Топ-технический университет континентальной Европы. Мирового класса инженерия, AI, робототехника и науки. Обучение менее $1,500/год независимо от гражданства.",
    },
    uz: {
      description:
        "Kontinental Yevropaning top texnik universiteti. Jahon darajasidagi muhandislik, AI, robototexnika va fanlar. Fuqarolikdan qat'iy nazar yiliga $1,500'dan kam o'qish.",
    },
  },
  nus: {
    ru: {
      description:
        "Топ-университет Азии. Сильный в computing, инженерии, бизнесе и медицине. Стратегическое расположение Сингапура даёт несравненный доступ к рынкам APAC.",
    },
    uz: {
      description:
        "Osiyoning top universiteti. Computing, muhandislik, biznes va tibbiyotda kuchli. Singapurning strategik joylashuvi APAC bozorlariga tengsiz kirish beradi.",
    },
  },
  tsinghua: {
    ru: {
      description:
        "Главный университет Китая по науке и инженерии. Огромный объём AI-исследований. Сильный пайплайн в китайские техногиганты.",
    },
    uz: {
      description:
        "Xitoyning fan va muhandislik bo'yicha asosiy universiteti. Katta hajmdagi AI tadqiqotlari. Xitoy tex-gigantlariga kuchli yo'l.",
    },
  },
  "u-toronto": {
    ru: {
      description:
        "Родина современного глубокого обучения (Джеффри Хинтон). Партнёрство с Vector Institute делает UofT одним из топ-университетов по AI-исследованиям глобально.",
    },
    uz: {
      description:
        "Zamonaviy chuqur o'rganishning beshigi (Geoffrey Hinton). Vector Institute bilan hamkorlik UofT'ni AI tadqiqotida global top universitetlardan biriga aylantiradi.",
    },
  },
  mipt: {
    ru: {
      description:
        "Главный физико-технический университет России. Система Физтеха фокусируется на ранней работе в индустрии. Сильные программы по AI, физике, математике.",
    },
    uz: {
      description:
        "Rossiyaning birinchi fizika-texnika universiteti. Phystech tizimi sanoatga erta jalb qilishga qaratilgan. AI, fizika, matematika bo'yicha kuchli dasturlar.",
    },
  },
  hse: {
    ru: {
      description:
        "Ведущий российский университет по экономике и социальным наукам. Сильные программы прикладной математики, data science и CS, разработанные совместно с Яндексом.",
    },
    uz: {
      description:
        "Iqtisodiyot va ijtimoiy fanlar bo'yicha Rossiyaning yetakchi universiteti. Yandex bilan birgalikda ishlab chiqilgan amaliy matematika, data science va CS bo'yicha kuchli dasturlar.",
    },
  },
  itmo: {
    ru: {
      description:
        "Технологический тяжеловес Санкт-Петербурга. 7-кратный чемпион мира ACM ICPC (больше, чем у любого университета в истории). Сильный в алгоритмическом программировании и AI.",
    },
    uz: {
      description:
        "Sankt-Peterburgning texnologiya gigantli. ACM ICPC jahon chempioni — 7 marta (tarixda hech qaysi universitetdan ko'p). Algoritmik dasturlash va AI'da kuchli.",
    },
  },
  tuit: {
    ru: {
      description:
        "Ведущий IT-университет Узбекистана. Сильные прикладные программы по software engineering, телекому и кибербезопасности. Растущий фокус на AI и data science.",
    },
    uz: {
      description:
        "O'zbekistonning yetakchi IT universiteti. Dasturiy ta'minot muhandisligi, telekommunikatsiya va kiberxavfsizlik bo'yicha kuchli amaliy dasturlar. AI va data science'ga e'tibor ortib bormoqda.",
    },
  },
  "inha-tashkent": {
    ru: {
      description:
        "Филиал Inha University (Южная Корея) в Ташкенте. Англоязычное обучение. Сильный CS и инженерия с возможностью перевода в Корею для магистратуры.",
    },
    uz: {
      description:
        "Inha University (Janubiy Koreya)ning Toshkentdagi filiali. Inglizcha o'qish. Magistratura uchun Koreyaga o'tish imkoniyati bilan kuchli CS va muhandislik.",
    },
  },
  "westminster-tashkent": {
    ru: {
      description:
        "Британский бизнес и IT-университет в Ташкенте. Дипломы выдаёт University of Westminster (Лондон). Сильное размещение в региональные финансы и консалтинг.",
    },
    uz: {
      description:
        "Toshkentdagi Britaniya biznes va IT universiteti. Diplomlar London Westminster Universiteti tomonidan beriladi. Mintaqaviy moliya va konsalting'ga kuchli joylashtirish.",
    },
  },
  nuuz: {
    ru: {
      description:
        "Старейший и крупнейший комплексный университет Узбекистана. Сильный в математике, физике, биологии и гуманитарных науках. Растущий фокус на прикладной математике и CS.",
    },
    uz: {
      description:
        "O'zbekistonning eng qadimgi va eng yirik kompleks universiteti. Matematika, fizika, biologiya va gumanitar fanlarda kuchli. Amaliy matematika va CS'ga e'tibor ortib bormoqda.",
    },
  },
};

export function localizeUniversity(u: University, locale: Locale): University {
  if (locale === "en") return u;
  const override = UNIVERSITIES_I18N[u.slug]?.[locale];
  if (!override) return u;
  const careerFit =
    override.careerFit && u.careerFit
      ? u.careerFit.map((cf, i) => ({
          ...cf,
          rationale: override.careerFit?.[i]?.rationale ?? cf.rationale,
        }))
      : u.careerFit;
  return {
    ...u,
    description: override.description ?? u.description,
    scholarshipNote: override.scholarshipNote ?? u.scholarshipNote,
    careerFit,
  };
}
