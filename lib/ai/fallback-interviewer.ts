import type { TraitKey } from "./traits";
import { TRAIT_KEYS } from "./traits";
import type { Locale } from "../i18n";

// Deterministic fallback for when no AI backend is configured.
// Six scenario questions per language; trait extraction via keyword affinity.

export const FALLBACK_QUESTIONS_EN = [
  "Hey — glad you're here. Quick way to start: when you've gotten genuinely lost in something this past year (school or not), what was it? What pulled you in?",
  "Okay, that's interesting. When you're working on something that actually matters to you, do you tend to disappear into it alone, or do you want people around you? Why?",
  "Got it. Now — think about the last group project, club, or team thing that went off the rails. Where did you find yourself in the room? Leading? Fixing? Stepping back?",
  "Tell me about the last thing you made or built — could be a doc, a video, code, a recipe, a song, anything — that you were proud of. What was it, and what made it good?",
  "If you could spend your life doing work that mattered, what would it actually be moving? More people getting healthcare? A piece of culture you love? A specific kind of problem solved? Be specific if you can.",
  "Last one. What's actually true about your situation right now that I should know? Geography, family, money, time horizon — anything that's a real constraint on the kind of path you can pick.",
] as const;

export const FALLBACK_QUESTIONS_RU = [
  "Привет. Начнём просто: за последний год ты по-настоящему увлекался чем-то — в школе или вне её. Чем именно? Что зацепило?",
  "Хорошо, интересно. Когда ты работаешь над чем-то важным для тебя — ты обычно уходишь в это один, в наушниках, или тебе нужны люди рядом? Почему так?",
  "Понятно. Теперь подумай о последнем групповом проекте, клубе или команде, где всё пошло не так. Где ты оказался в этой комнате? Вёл? Чинил? Отступил?",
  "Расскажи о последнем, что ты сделал или построил — текст, видео, код, рецепт, трек, что угодно — чем ты гордился. Что это было и почему получилось хорошо?",
  "Если бы ты мог посвятить жизнь работе, которая что-то меняет, — что бы конкретно сдвигалось? Больше людей с медициной? Какая-то культура, которую ты любишь? Конкретный тип проблемы решённой? Будь конкретен, если можешь.",
  "Последний. Что важного я должен знать о твоей ситуации сейчас? География, семья, деньги, горизонт планирования — любое реальное ограничение для выбора пути.",
] as const;

export const FALLBACK_QUESTIONS_UZ = [
  "Salom. Sodda boshlaymiz: o'tgan yil ichida — maktabda yoki undan tashqarida — biror narsaga haqiqatan berilib ketgansiz. Nima edi u? Sizni nima ushlab qoldi?",
  "Qiziq. O'zingiz uchun muhim narsada ishlayotganingizda — odatda yolg'iz, naushnikda chuqurlikka kirib ketasizmi yoki yoningizda odamlar bo'lishini istaysizmi? Nima uchun shunday?",
  "Tushunarli. Endi so'nggi marta guruh loyihasi, klub yoki jamoaviy ish noto'g'ri ketganini eslang. O'sha xonada qaerda edingiz? Yetakchilik? Tuzatish? Bir oz orqaga chekinish?",
  "So'nggi marta nimani qildingiz yoki qurdingiz — hujjat, video, kod, retsept, qo'shiq — bunga faxr qildingiz. Bu nima edi va nima uni yaxshi qildi?",
  "Agar hayotingizni haqiqiy ahamiyatga ega ishga bag'ishlay olsangiz, aniq nima o'zgarardi? Ko'proq odamlar tibbiyotga ega bo'lishimi? Sevgan madaniyatingizmi? Hal qilinadigan aniq muammomi? Agar imkon bo'lsa, aniq ayting.",
  "Oxirgisi. Hozirgi vaziyatingiz haqida nimani bilishim kerak? Geografiya, oila, pul, vaqt — yo'l tanlashga ta'sir qiluvchi har qanday haqiqiy cheklov.",
] as const;

export const FALLBACK_QUESTIONS = FALLBACK_QUESTIONS_EN; // back-compat

export function fallbackQuestion(locale: Locale, index: number): string {
  const set =
    locale === "ru" ? FALLBACK_QUESTIONS_RU : locale === "uz" ? FALLBACK_QUESTIONS_UZ : FALLBACK_QUESTIONS_EN;
  return set[Math.min(index, set.length - 1)];
}

export function fallbackCompletionMessage(locale: Locale): string {
  if (locale === "ru") return "Этого хватит, чтобы составить настоящий портрет. Посмотрим, что подходит.";
  if (locale === "uz") return "Haqiqiy portret tuzish uchun yetarli. Nima mos kelishini ko'ramiz.";
  return "That's enough to give you a real picture. Let's see what fits.";
}

type Keywords = Partial<Record<TraitKey, string[]>>;

// English keywords
const KW_EN: Keywords = {
  analytical: ["analy", "logic", "reason", "figure out", "puzzle", "math", "data", "why does", "how does"],
  creative: ["draw", "design", "write", "make", "create", "imagine", "story", "music", "art"],
  quantitative: ["math", "number", "stat", "data", "calcul", "equation"],
  verbal: ["write", "speak", "argue", "essay", "story", "debate", "language"],
  spatial: ["build", "draw", "3d", "diagram", "model", "physical", "space"],
  hands_on: ["build", "made", "fix", "tinker", "physical", "hands", "tool", "workshop"],
  investigative: ["research", "experiment", "investigate", "study", "lab", "data", "science"],
  artistic: ["art", "draw", "music", "design", "creative", "write", "perform"],
  helping: ["help", "people", "care", "teach", "mentor", "support", "community"],
  enterprising: ["business", "lead", "start", "pitch", "sell", "convince", "club president"],
  structured_data: ["organize", "list", "spreadsheet", "track", "schedule", "plan"],
  technological: ["code", "computer", "ai", "tech", "program", "software", "robot"],
  life_sciences: ["bio", "medic", "health", "animal", "plant", "doctor", "nurse"],
  design_aesthetic: ["beautiful", "aesthetic", "design", "look", "feel", "interface"],
  independence: ["alone", "solo", "by myself", "independent", "quiet", "deep end"],
  collaboration: ["team", "group", "together", "people around", "collaborate", "with others"],
  risk_tolerance: ["risk", "try", "experiment", "bold", "uncertain", "scared", "anyway"],
  structure_preference: ["plan", "schedule", "structure", "organized", "system", "routine"],
  impact_motivation: ["matter", "important", "change", "help", "impact", "world", "cause"],
  status_motivation: ["prestige", "elite", "top", "best", "successful", "well-known"],
  learning_orientation: ["learn", "curious", "wonder", "read", "study", "figure out"],
  craft_orientation: ["master", "deep", "quality", "craft", "skill", "perfect", "obsess"],
  people_facing: ["people", "talk", "communicat", "social", "team", "client"],
  data_facing: ["data", "analy", "spreadsheet", "model", "numbers"],
  physical_facing: ["physical", "outside", "hands", "build", "move", "outdoor"],
  extraversion: ["people", "talk", "energy", "social", "group", "team"],
  openness: ["new", "explore", "different", "unusual", "curious", "experiment"],
  conscientiousness: ["plan", "organize", "schedule", "deadline", "thorough", "careful"],
  agreeableness: ["help", "kind", "team", "support", "considerate"],
  stability: ["calm", "steady", "handle", "manage stress", "ok with"],
  intuitive: ["feel", "sense", "intuition", "gut", "vibe", "instinct"],
  systematic: ["step", "process", "method", "systematic", "framework", "structured"],
};

// Russian keywords (stems, lowercased)
const KW_RU: Keywords = {
  analytical: ["анализ", "логик", "разобрат", "понять как", "почему", "паззл", "матем", "данны"],
  creative: ["рисов", "дизайн", "пиш", "созда", "придум", "истори", "музык", "искусств"],
  quantitative: ["матем", "цифр", "числ", "стат", "вычисл", "уравнен"],
  verbal: ["писа", "говор", "спор", "эссе", "дебат", "язык"],
  spatial: ["строи", "рисов", "3d", "диаграмм", "модел", "физическ", "пространств"],
  hands_on: ["строи", "сделал", "почини", "руками", "инструмент", "мастерск"],
  investigative: ["исследова", "эксперимент", "изуча", "лаборатор", "наука", "научн"],
  artistic: ["искусств", "рисов", "музык", "дизайн", "творч", "пиш", "выступ"],
  helping: ["помога", "люд", "забот", "учи", "поддерж", "сообществ"],
  enterprising: ["бизнес", "веду", "запуст", "продава", "убежда", "лидер"],
  structured_data: ["организ", "спис", "табл", "график", "план"],
  technological: ["код", "компьютер", "ии", "технолог", "программ", "робот"],
  life_sciences: ["биолог", "медиц", "здоров", "животн", "растен", "врач", "медсестр"],
  design_aesthetic: ["красив", "эстетик", "дизайн", "выгляд", "интерфейс"],
  independence: ["один", "соло", "сам", "независим", "тих", "наушник"],
  collaboration: ["команд", "групп", "вместе", "коллектив", "сотрудни"],
  risk_tolerance: ["риск", "попроб", "эксперимент", "смел", "несмотря"],
  structure_preference: ["план", "график", "структур", "организован", "систем", "режим"],
  impact_motivation: ["важн", "имеет значен", "измен", "помога", "влиян", "мир"],
  status_motivation: ["престиж", "элит", "топ", "лучш", "успешн", "известн"],
  learning_orientation: ["учи", "любопыт", "интерес", "чита", "изуча"],
  craft_orientation: ["мастер", "глубок", "качеств", "ремесл", "навык", "совершен", "обсесс"],
  people_facing: ["люд", "разговар", "общ", "социал", "команд", "клиент"],
  data_facing: ["данн", "анализ", "табл", "модел", "числ"],
  physical_facing: ["физическ", "улиц", "руками", "строи", "двиг", "природ"],
  extraversion: ["люд", "говор", "энерг", "социал", "групп", "команд"],
  openness: ["новое", "иссле", "разн", "необычн", "любопыт"],
  conscientiousness: ["план", "организ", "график", "дедлайн", "тщатель", "аккурат"],
  agreeableness: ["помога", "добр", "команд", "поддерж", "внимат"],
  stability: ["спокой", "ровн", "справ", "стресс"],
  intuitive: ["чувств", "интуиц", "нутр", "вайб", "инстинкт"],
  systematic: ["шаг", "процесс", "метод", "систем", "фреймворк"],
};

// Uzbek keywords (Latin script, stems)
const KW_UZ: Keywords = {
  analytical: ["tahlil", "mantiq", "tushun", "nima uchun", "qanday", "matem", "ma'lumot"],
  creative: ["chizg", "dizayn", "yoz", "yarat", "tasavvur", "hikoy", "musiqa", "san'at"],
  quantitative: ["matem", "raqam", "stat", "ma'lumot", "hisob", "tenglam"],
  verbal: ["yoz", "gapir", "munozara", "esse", "debate", "til"],
  spatial: ["qur", "chizg", "3d", "diagramma", "model", "fazoviy"],
  hands_on: ["qur", "qildim", "tuzatdim", "qo'l", "asbob", "ustaxon"],
  investigative: ["tadqiqot", "tajriba", "o'rgan", "lab", "fan"],
  artistic: ["san'at", "chizg", "musiqa", "dizayn", "ijod", "yoz"],
  helping: ["yordam", "odamlar", "g'amxo'r", "o'qit", "qo'llab", "jamoa"],
  enterprising: ["biznes", "yetakchi", "boshla", "soti", "ishontir", "klub raisi"],
  structured_data: ["tartib", "ro'yxat", "jadval", "kuzat", "reja"],
  technological: ["kod", "kompyuter", "ai", "tex", "dastur", "robot"],
  life_sciences: ["bio", "tibbi", "salomatlik", "hayvon", "o'simlik", "shifokor"],
  design_aesthetic: ["chiroyli", "estetik", "dizayn", "ko'rin", "interfeys"],
  independence: ["yolg'iz", "yakka", "o'zim", "mustaqil", "tinch", "chuqur"],
  collaboration: ["jamoa", "guruh", "birga", "yonimda", "hamkor"],
  risk_tolerance: ["xavf", "harakat", "tajriba", "jasur", "qo'rqit", "baribir"],
  structure_preference: ["reja", "jadval", "tartib", "tashkil", "tizim", "rejim"],
  impact_motivation: ["muhim", "ahamiyatli", "o'zgar", "yordam", "ta'sir", "dunyo"],
  status_motivation: ["nufuz", "elit", "top", "eng yaxshi", "muvaffaqiyat", "mashhur"],
  learning_orientation: ["o'rgan", "qiziq", "o'qi", "tadqiq"],
  craft_orientation: ["usta", "chuqur", "sifat", "hunar", "ko'nikma", "mukammal", "obsess"],
  people_facing: ["odamlar", "gapir", "muloqot", "ijtimoiy", "jamoa", "mijoz"],
  data_facing: ["ma'lumot", "tahlil", "jadval", "model", "raqam"],
  physical_facing: ["jismoniy", "tashqari", "qo'l", "qur", "harakat", "tabiat"],
  extraversion: ["odamlar", "gapir", "energ", "ijtimoiy", "guruh", "jamoa"],
  openness: ["yangi", "tadqiq", "boshqacha", "g'ayrioddiy", "qiziq"],
  conscientiousness: ["reja", "tashkil", "jadval", "muddat", "puxta", "ehtiyot"],
  agreeableness: ["yordam", "mehribon", "jamoa", "qo'llab"],
  stability: ["xotirjam", "barqaror", "uddalad", "stress"],
  intuitive: ["his", "intuitsi", "ich", "instinkt"],
  systematic: ["qadam", "jarayon", "usul", "tizim", "freymvork"],
};

export function fallbackExtract(
  transcript: Array<{ role: "assistant" | "user"; content: string }>,
  locale: Locale = "en"
) {
  const userText = transcript
    .filter((t) => t.role === "user")
    .map((t) => t.content.toLowerCase())
    .join(" ");

  const KW = locale === "ru" ? KW_RU : locale === "uz" ? KW_UZ : KW_EN;

  const traits: Record<TraitKey, number> = {} as any;
  for (const k of TRAIT_KEYS) traits[k] = 0.5;

  for (const [trait, kws] of Object.entries(KW) as Array<[TraitKey, string[]]>) {
    let hits = 0;
    for (const kw of kws) if (userText.includes(kw)) hits += 1;
    if (hits > 0) traits[trait] = Math.min(0.95, 0.55 + 0.12 * hits);
  }

  if (traits.collaboration > 0.7) traits.independence = Math.min(traits.independence, 0.45);
  if (traits.independence > 0.7) traits.collaboration = Math.min(traits.collaboration, 0.45);

  const narrative =
    locale === "ru"
      ? composeNarrativeRu(traits, userText)
      : locale === "uz"
        ? composeNarrativeUz(traits, userText)
        : composeNarrativeEn(traits, userText);
  return { traits, narrative };
}

function composeNarrativeUz(t: Record<TraitKey, number>, raw: string): string {
  const strong: string[] = [];
  if (t.creative > 0.7 || t.artistic > 0.7) strong.push("sizda haqiqiy ijodiy tomoning bor");
  if (t.analytical > 0.7 || t.investigative > 0.7) strong.push("\"qanday\" va \"nima uchun\" savollari atrofida jonlanasiz");
  if (t.helping > 0.7) strong.push("siz odamlar haqida qayg'urishga moyilsiz");
  if (t.hands_on > 0.7) strong.push("haqiqiy dunyoda haqiqiy narsalar qilishni xohlaysiz");
  if (t.technological > 0.75) strong.push("texnologiya bilan o'zingizni uy hisoblayotgandek");
  if (t.collaboration > 0.7) strong.push("jamoada gullaysiz");
  if (t.independence > 0.7) strong.push("eng yaxshi ishingizni chuqur, sokin diqqatda bajarasiz");

  const lead = strong.length
    ? `Aytganlaringizdan: ${strong.slice(0, 2).join(" va ")}.`
    : "Aytganlaringizdan ko'rinib turibdiki, hali ishingiz qanday shaklga kirishini aniqlash bosqichidasiz — bu foydali joy.";

  const middle =
    raw.length < 100
      ? "Javoblaringiz qisqa edi — EduVision sizni siz tadqiq qilarkansiz, o'rganishda davom etadi."
      : "Aytib bergan aniq narsalar — umumiy javoblar emas — mosliklaringizga asos bo'ladi.";

  const close = t.learning_orientation > 0.65
    ? "Ishning o'zi sizga nimadir o'rgatishda davom etadigan kasblarni qidiramiz."
    : "Tashqi ko'rinishga emas, vaqtingizni qanday o'tkazishni yoqtirasizga mos kasblarni ustun qo'yamiz.";

  return `${lead} ${middle} ${close}`;
}

function composeNarrativeEn(t: Record<TraitKey, number>, raw: string): string {
  const strong: string[] = [];
  if (t.creative > 0.7 || t.artistic > 0.7) strong.push("you've got a real creative streak");
  if (t.analytical > 0.7 || t.investigative > 0.7) strong.push("you light up around how-and-why questions");
  if (t.helping > 0.7) strong.push("you're wired to look out for people");
  if (t.hands_on > 0.7) strong.push("you want to make real things in the real world");
  if (t.technological > 0.75) strong.push("you're at home with technology");
  if (t.collaboration > 0.7) strong.push("you thrive with a team around you");
  if (t.independence > 0.7) strong.push("you do your best work in deep, quiet focus");

  const lead = strong.length
    ? `From what you shared, ${strong.slice(0, 2).join(" and ")}.`
    : "From what you shared, you're still in the middle of figuring out what shape your work wants to take — and that's a useful place to be.";

  const middle =
    raw.length < 100
      ? "Your answers were brief — EduVision will keep learning about you as you explore."
      : "The specific things you described — not the generic answers — are what we'll use to anchor your matches.";

  const close = t.learning_orientation > 0.65
    ? "We'll look for careers where the work itself keeps teaching you something."
    : "We'll prioritize careers that fit how you actually like to spend your time, not how the field looks from the outside.";

  return `${lead} ${middle} ${close}`;
}

function composeNarrativeRu(t: Record<TraitKey, number>, raw: string): string {
  const strong: string[] = [];
  if (t.creative > 0.7 || t.artistic > 0.7) strong.push("у тебя есть настоящая творческая жилка");
  if (t.analytical > 0.7 || t.investigative > 0.7) strong.push("ты оживаешь вокруг вопросов «как» и «почему»");
  if (t.helping > 0.7) strong.push("ты по складу заботишься о людях");
  if (t.hands_on > 0.7) strong.push("ты хочешь делать настоящие вещи в настоящем мире");
  if (t.technological > 0.75) strong.push("ты как дома с технологиями");
  if (t.collaboration > 0.7) strong.push("ты раскрываешься в команде");
  if (t.independence > 0.7) strong.push("ты лучше всего работаешь в тишине и глубокой концентрации");

  const lead = strong.length
    ? `Из того, что ты рассказал, ${strong.slice(0, 2).join(" и ")}.`
    : "Из того, что ты рассказал — ты ещё в процессе того, чтобы понять, какую форму примет твоя работа, и это полезное место.";

  const middle =
    raw.length < 100
      ? "Твои ответы были краткими — EduVision продолжит узнавать тебя, пока ты исследуешь."
      : "Конкретные вещи, которые ты описал — не общие ответы — это то, что мы используем как опору для совпадений.";

  const close = t.learning_orientation > 0.65
    ? "Будем искать профессии, в которых сама работа продолжает чему-то учить."
    : "Будем выбирать карьеры по тому, как тебе реально нравится проводить время — а не по тому, как профессия выглядит снаружи.";

  return `${lead} ${middle} ${close}`;
}
