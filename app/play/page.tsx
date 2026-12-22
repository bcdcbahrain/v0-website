import React from 'react'; 
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IQRA_QUIZZES } from "@/lib/iqra-quizzes";
import {
  Gamepad2,
  BookOpen,
  Heart,
  Compass,
  ExternalLink,
  GraduationCap,
  Sparkles,
  Languages,
  ShieldQuestion,
  Route,
  BriefcaseBusiness,
} from "lucide-react";

const BCDC_BASE_URL = "https://cvemrafi.vercel.app";
const KALAM_BASE_URL = "https://v0-kalam.vercel.app";
const IQRA_BASE_URL = "https://iqrar.vercel.app";

const SURAH_QUIZ_NAMES = [
  [55, "Ar-Rahman"],
  [67, "Al-Mulk"],
  [77, "Al-Mursalat"],
  [78, "An-Naba"],
  [79, "An-Nazi'at"],
  [80, "Abasa"],
  [81, "At-Takwir"],
  [82, "Al-Infitar"],
  [83, "Al-Mutaffifin"],
  [84, "Al-Inshiqaq"],
  [85, "Al-Buruj"],
  [86, "At-Tariq"],
  [87, "Al-A'la"],
  [88, "Al-Ghashiyah"],
  [89, "Al-Fajr"],
  [90, "Al-Balad"],
  [91, "Ash-Shams"],
  [92, "Al-Layl"],
  [93, "Ad-Duha"],
  [94, "Ash-Sharh"],
  [95, "At-Tin"],
  [96, "Al-Alaq"],
  [97, "Al-Qadr"],
  [98, "Al-Bayyinah"],
  [99, "Az-Zalzalah"],
  [100, "Al-Adiyat"],
  [101, "Al-Qariah"],
  [102, "At-Takathur"],
  [103, "Al-Asr"],
  [104, "Al-Humazah"],
  [105, "Al-Fil"],
  [106, "Quraysh"],
  [107, "Al-Ma'un"],
  [108, "Al-Kawthar"],
  [109, "Al-Kafirun"],
  [110, "An-Nasr"],
  [111, "Al-Masad"],
] as const;

const additionalSurahQuizzes: GameModule[] =
  SURAH_QUIZ_NAMES.map(([number, name]) => ({
    title: `📖 Surah ${name} Quiz (${number})`,
    description: `Test your knowledge and vocabulary from Surah ${name}.`,
    category: "Surah Quiz",
    path: `/quizzes/surah/${number}`,
    external: true,
    tag: "KALAM",
    baseUrl: KALAM_BASE_URL,
  }));

const iqraQuizModules: GameModule[] = IQRA_QUIZZES.map(
  ([slug, title, group, easy, intermediate, advanced]) => ({
    title,
    description: `${easy} easy, ${intermediate} intermediate and ${advanced} advanced questions.`,
    category: group,
    path: `/subjects/${slug}`,
    external: true,
    tag: "IQRA",
    baseUrl: IQRA_BASE_URL,
  })
);

export const metadata = {
  title: 'Play (Learn via Fun & Games) - BCDC',
  description: 'Interactive Islamic educational games, puzzles, journeys, and quizzes designed for New Muslims and beginners.',
};

interface GameModule {
  title: string;
  description: string;
  category: string;
  path: string;
  tag?: string;
  baseUrl?: string;
  external?: boolean;
}

interface LearningSection {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  badgeColor: string;
  modules: GameModule[];
}

const gameSections: LearningSection[] = [
  {
    id: "foundations",
    title: "1. Core Beliefs & Foundations",
    subtitle: "Start here: essential beliefs, Islamic vocabulary, and learning about Allah",
    icon: Heart,
    badgeColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200",
    modules: [
      {
        title: "🌱 Islam Basics 1️⃣",
        description: "Foundational teachings and creed in 5 interactive sessions of 10 questions each.",
        category: "Aqeedah",
        path: "/web/ky-islam-basics.html",
        tag: "Recommended First",
      },
       {
        title: "👌 Islam Easy Quiz ✅",
        description: "Quiz module on GORAP, or intro to Islamic knowledge in 5 short sessions of 10 easy questions each.",
        category: "Quiz",
        path: "/web/ky-islam-easy-quiz.html",
      },
       {
        title: "🕌 Islamic Foundations Match -I 🔗",
        description: "Master the pillars of Islam, Imaan, Salah, Sawm, Zakah & Hajj ->foundational.",
        category: "Matching",
        path: "/web/four-foundations-match.html",
      },
      {
        title: "🕌 Islamic Foundations Match -II 🔗",
        description: "Master the pillars of  Wudu, Shahadah Conditions, Levels of Din & Maqasid al-Shariah.",
        category: "Matching",
        path: "/web/islamic-foundations-match.html",
       },
       {
        title: "📢 Islamophobia Quiz 🤝",
        description: "Think of a number and get a bonus thought on Islamophobia!",
        category: "Islamophobia",
        path: "/web/islamophobia-quiz.html",
        tag: "Fun-Fact",
      },
      {
        title: "🧩Asma-Ul-Husna Puzzle 🎮",
        description: "Match jumbled Arabic and English Names of Allah through this Concentration or Memory game.",
        category: "Names of Allah",
        path: "/games/matching/divine-attributes",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
      {
        title: "9️⃣9️⃣Attributes Match (English)",
        description: "Drag-and-drop matching game to learn the 99 Names of Allah and His attributes in English.",
        category: "Names of Allah",
        path: "/web/attributes-match.html",
      },
      {
        title: "9️⃣9️⃣ Attributes Match (ௐ Tamil)",
        description: "Drag-and-drop game to learn the 99 Names of Allah and His attributes  in Tamil.",
        category: "Names of Allah",
        path: "/web/tamil-attributes.html",
      },
     ],
  },
  {
  id: "worship",
    title: "2. Daily Worship & Living",
    subtitle: "Learn practical worship, the Islamic calendar, and everyday ethical choices",
    icon: Compass,
    badgeColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200",
    modules: [
      {
        title: "🏛️Arkans of Salah 🕌",
        description: "Interactive module detailing the 14 essential pillars (Arkans) of prayer with a quiz.",
        category: "Prayer Guide",
        path: "/web/arkans-salah.html",
        tag: "Essential",
      },
      {
        title: "🌙 Islamic Months Quiz 🗓️",
        description: "Learn and test your knowledge of the Hijri calendar and sacred milestones.",
        category: "Calendar",
        path: "/web/islamic-months-quiz.html",
      },
      {
        title: "🤷 Life Choices Quiz ⌛",
        description: "Interactive scenario quiz training everyday ethical choices and spiritual reflection.",
        category: "Ethics",
        path: "/web/life-choices-quiz.html",
      },
      {
        title: "🕌 Islamic Finance Game 💰",
        description: "Navigate ethical financial decisions and learn Islamic principles through interactive scenarios and choices.",
        category: "Finance",
        path: "https://isfin.vercel.app/",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
      {
        title: "💰 Loan Outcomes & Takaful Quiz 🏆",
        description: "Explore Islamic finance principles, cooperative systems, and economic ethics.",
        category: "Finance",
        path: "/web/islam-loan.html",
      },
        {
        title: "💖 Polishing the Heart 💛 (Tazkiyah Visualizer)",
        description: "Tazkiyah Visualizer & Daily Sunnah Tracker in Tamil, Malayalam, English",
        category: "Worship",
        path: "/web/heart-tazkiyah.html",
      },
      {
        title: "🦠 COVID & Qawaid ⚖️",
        description: "Discover how the 8Ws of COVID-19—from hygiene to vaccines—align with Legal Maxims or Qawaaid",
        category: "Disaster Living",
        path: "/web/qawaid-covid.html",
      },
      {
        title: "💖 For All Moms 👩(Ummi)",
        description: "Animative, heartfelt compendium of supplications (Duas) for mothers.",
        category: "Dua",
        path: "/web/ummi.html",
      },
    ],
  },
  {
    id: "arabic",
    title: "3. Quranic Arabic & Vocabulary",
    subtitle: "Learn useful Arabic words and structures through games, matching, and puzzles",
    icon: Languages,
    badgeColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200",
    modules: [
      {
        title: "🐪 Memory Match 🌴",
        description: "Match Arabic words with their English translations to strengthen memory and vocabulary.",
        category: "Vocabulary Game",
        path: "/games/memory",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
      {
        title: "📖 General Quiz 🏆",
        description: "Comprehensive quiz covering 400 words from the Quranic dictionary in multiple sessions.",
        category: "Vocabulary Quiz",
        path: "/quizzes?mode=general",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
      {
        title: "🔄 Reverse Word Quiz 💡",
        description: "Challenge yourself by selecting the correct Arabic word from English meanings. Has 200 words.",
        category: "Vocabulary Quiz",
        path: "/quizzes/reverse",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
       {
        title: "📖 Divine Attributes Quiz ✅",
        description: "Explore 99 Arabic names and attributes of Allah across 10 sessions.",
        category: "Vocabulary Quiz",
        path: "/quizzes/categories/divine-attributes",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
         {
        title: "👥 Prophets Quiz 💡",
        description: "Explore 50 Quran-based questions about the prophets across five sessions.",
        category: "Vocabulary Quiz",
        path: "/quizzes/categories/prophets",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
         {
        title: "🪦 Quiz on the Afterlife 🏆",
        description: "Challenge yourself and learn 128 Quranic terms and concepts about the Hereafter.",
        category: "Vocabulary Quiz",
        path: "/quizzes/categories/afterlife",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
       {
        title: "🪧 Signs of the Quran 📗",
        description: "Read the emojis and identify what it is from the Quran they describe.",
        category: "Vocabulary",
        tag: "Fun-Fact",
        path: "/web/quran-signs.html",
      },
      {
        title: "🌿 Ethics & Morality Quiz ⌛",
        description: "Build your understanding of 130 Quranic words for character and conduct in 13 sessions.",
        category: "Vocabulary Quiz",
        path: "/quizzes/categories/ethics",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
        {
        title: "🕋 Quiz on Worship 📖",
        description: "Learn 118 Arabic terms connected with worship and pilgrimage in 12 sessions.",
        category: "Vocabulary Quiz",
        path: "/quizzes/categories/worship",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
         {
        title: "🌄 Quiz on Creation 🌏",
        description: "Explore 137 Quranic words about the heavens, earth, weather and living things in 14 sessions.",
        category: "Vocabulary Quiz",
        path: "/quizzes/categories/creation",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
      {
        title: "📖 Quiz on Quranic Stories 🗣️",
        description: "Explore 136 words and story-related terms from Quranic narratives in 14 sessions.",
        category: "Vocabulary Quiz",
        path: "/quizzes/categories/stories",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
       {
        title: "🏆 Quiz on Revelation 📄",
        description: "Learn 127 terms connected with revelation, scripture and recitation in 13 sessions.",
        category: "Vocabulary Quiz",
        path: "/quizzes/categories/revelation",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
         {
        title: "🐪 Arabic Quiz 📝",
        description: "Answer 100 questions on conversational Arabic, begining with: What is your name?",
        category: "Conversational Arabic",
        tag: "MSA",
        path: "/web/arabic-quiz.html",
      },
        {
        title: "🌴 Arabic Pronouns 📝",
        description: "Learn core Arabic pronouns by tapping matching cards.",
        category: "Grammar Game",
        path: "/web/arabic-pronouns.html",
      },
      {
        title: "🦁 Arabic Animals & Birds 🦚",
        description: "Learn Arabic words of animals and birds.",
        category: "Vocabulary",
        path: "/web/arabic-animals-birds.html",
      },
      {
        title: "🔡 Arabic Wordfind 📌",
        description: "Interactive grid puzzle to locate Quranic Arabic words.",
        category: "Word Game",
        path: "/web/arabic-wordfind.html",
      },
      {
        title: "🌴 Arabic Cases ➕ Idafah: Word 👊",
        description: "Dropdown and drag-and-drop challenges for noun cases and possession constructs.",
        category: "Grammar Drill",
        path: "/web/arabic-idafah-i.html",
      },
       {
        title: "💫 Arabic Cases 🎮 50 Sentences 🎯",
        description: "A fun, interactive full-sentence drills on cases built just for English speakers.",
        category: "Grammar Game",
        path: "/web/irab.html",
      },
    ],
  },
  {
    id: "prophets",
    title: "4. Prophets, Seerah & Islamic History",
    subtitle: "Discover the Prophets, the Prophet's migration, and key events in Islamic history",
    icon: Route,
    badgeColor: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-200",
    modules: [
      {
        title: "Missions of Prophets",
        description: "Interactive bilingual quiz exploring the missions of 25 Prophets in Islam.",
        category: "Prophets",
        path: "/web/prophets-mission-quiz.html",
      },
      {
        title: "Prophets in the Quran",
        description: "Explore the stories and attributes of the prophets mentioned in the Quran and their significance.",
        category: "Prophets",
        path: "/prophets",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
      {
        title: "Hijra Journey Quiz",
        description: "Test your knowledge of the key events, locations, and Quranic references pertaining to the Prophet's migration.",
        category: "Seerah Quiz",
        path: "/hijra/quiz",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
      {
        title: "40 Hadith of Imam Nawawi",
        description: "Interactive quiz testing comprehension of essential prophetic sayings.",
        category: "Hadith",
        path: "/web/hadith-40.html",
      },
    ],
  },
  {
    id: "interactive-journeys",
    title: "5. Interactive Islamic Journeys",
    subtitle: "Explore major events and acts of worship through interactive storytelling and guided journeys",
    icon: BriefcaseBusiness,
    badgeColor: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-200",
    modules: [
         {
        title: "Hijra Journey",
        description: "Discover the historic journey of Prophet Muhammad (PBUH) with interactive maps and historical context.",
        category: "Interactive Journey",
        path: "/hijra",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
      {
        title: "Isra & Miraj",
        description: "Follow the Prophet's journey from Mecca to Jerusalem and ascension to the heavens with interactive storytelling.",
        category: "Interactive Story",
        path: "/isra-miraj",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
      {
        title: "Hajj Tamattu Journey",
        description: "Follow the sacred pilgrimage steps with interactive guidance through Umrah and Hajj rituals.",
        category: "Hajj Journey",
        path: "https://tamatu.vercel.app/",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
       {
        title: "Barzaq: Hereafter Journey",
        description: "An educational game based on authentic Islamic teachings about the afterlife journey.",
        category: "Interactive Journey",
        path: "https://v0-barzaq.vercel.app/",
      },
    ],
  },
  {
    id: "dawah-interfaith",
    title: "6. Dawah & Interfaith Learning",
    subtitle: "For the New Muslim who is ready to understand, discuss, and share Islam thoughtfully",
    icon: ShieldQuestion,
    badgeColor: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-200",
    modules: [
      {
        title: "🦜 Canary GORAP (Dawah Guide) 🧭",
        description: "Interactive guide teaching the GORAP method for sharing Islam in dialogues.",
        category: "Dawah",
        path: "/web/canary-gorap.html",
      },
        {
        title: "☝️ Aladdin Dawah Game 💻",
        description: "You as Aladdin can track your personal best score for trying your Dawah skills on four online visitors.",
        category: "Dawah",
        tag: "Simulation",
        path: "/web/aladdin-dawah-game.html",
      },
      {
        title: "☝️ WhatsApp Dawah Game 💻",
        description: "You as Daee can respond using prompted suggestions to online visitors seeking clarity on their faith.",
        category: "Dawah",
        tag: "Draft",
        path: "/web/whatsapp-dawah.html",
      },
       {
        title: "☝️ Aisha's Dawah Quest 🎮",
        description: "Aisha interacts with hostel residents of 12 different beliefs, trying to share clarity through dawah.",
        category: "Dawah",
        tag: "Simulation",
        path: "/web/alibaba-game.html",
      },
      {
        title: "☝️ Daee's Selfie 🪞",
        description: "A audit system for daees facing friction on street, face-2-face, or in 1-on-1 online chatrooms.",
        category: "Dawah",
        tag: "Draft",
        path: "/web/daee-selfie.html",
      },
       {
        title: "🎄 X'Mas & New Year Dreams🦌",
        description: "Contemplate the Oneness of Allah through Surah Al-Ikhlas and privately record your dreams for Islam in the New Year.",
        category: "Dawah",
        path: "/web/xmas-dreams.html",
      },
      {
        title: "✝️ Bible Quiz & Comparative Exploration 🛐",
        description: "Comparative scriptural knowledge quiz framework for interfaith conversations.",
        category: "Interfaith",
        path: "/web/bible-quiz.html",
      },
    ],
  },
  {
    id: "quran",
    title: "7. Quran & Short Surahs",
    subtitle: "Build a first connection with the Quran through short, familiar Surahs and playful activities",
    icon: BookOpen,
    badgeColor: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-200",
    modules: [
       {
        title: "📖 Make Quranic Ayats 🧩",
        description: "Arrange Arabic words in the correct order to form complete Quranic ayats.",
        category: "Quran Puzzle",
        path: "/games/quranic-ayats",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
      {
        title: "1️⃣1️⃣4️⃣ Surah Quest 🏆",
        description: "This challenge, available in 3 Languages connects every Surah’s number, Arabic name and English meaning.",
        category: "Recitation",
        tag: "In 𝖾𐓣𝗀ᥣ𝗂𝗌ɦ ௐ മലയാളം",
        path: "/web/surah-quest.html",
      },
      {
        title: "🏆 Top 10 Quranic Surahs 📖",
        description: "Listen to beautiful recitations of essential Surahs by Sheikh Mahmoud Khalil Al-Husary.",
        category: "Recitation",
        path: "/web/top-ten-quran.html",
      },
      {
        title: "📖 Al-Fatiha Quiz 1️⃣",
        description: "Comprehensive quiz covering the Opening Surah of the Noble Quran in a single session.",
        category: "Surah Quiz",
        path: "/quizzes/surah/1",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
       {
        title: "📖 Surah An-Nas Quiz 1️⃣1️⃣4️⃣",
        description: "Test your knowledge and vocabulary from the last chapter: Surah An-Nas.",
        category: "Surah Quiz",
        path: "/quizzes/surah/114",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
       {
        title: "📖 Surah Al-Falaq Quiz 1️⃣1️⃣3️⃣",
        description: "Learn vocabulary, related hadeeth, tafsir and reasons for revelation of Surah Al-Falaq.",
        category: "Surah Quiz",
        path: "/quizzes/surah/113",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
      {
        title: "📖 Surah Al-Ikhlas Quiz 1️⃣1️⃣2️⃣",
        description: "Challenge yourself by testing your knowledge of Surah Al-Ikhlas.",
        category: "Surah Quiz",
        path: "/quizzes/surah/112",
        external: true,
        tag: "KALAM",
        baseUrl: KALAM_BASE_URL,
      },
         ...additionalSurahQuizzes,
        ],
      },
      {
        id: "iqra-quizzes",
        title: "8. IQRA Quizzes",
        subtitle: "Test yourself subject by subject, in sections of ten questions, at three levels",
        icon: GraduationCap,
        badgeColor: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-200",
        modules: iqraQuizModules,
      },
    ];    
    ],
  },
];

export default function PlayPage() {
  // Calculate the grand total of all modules across all 7 sections
  const totalModules = gameSections.reduce(
    (sum, section) => sum + section.modules.length,
    0
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-sm font-medium">
            <Gamepad2 className="w-4 h-4" />
            <span>Interactive Educational Portal • {totalModules} Activities</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Play & Learn
          </h1>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn Islam through fun puzzles, quizzes, interactive journeys, games, and language drills.
            Specially organized as a progressive learning path for New Muslims and beginners.
          </p>
        </div>

        <div className="space-y-12">
          {gameSections.map((section) => {
            const Icon = section.icon;
            const sectionCount = section.modules.length;

            return (
              <section key={section.id} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${section.badgeColor}`}>
                      <Icon className="w-6 h-6" />
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold">{section.title}</h2>
                      <p className="text-sm text-muted-foreground">{section.subtitle}</p>
                    </div>
                  </div>

                  <Badge variant="secondary" className="self-start sm:self-center text-xs font-medium px-3 py-1">
                    {sectionCount} {sectionCount === 1 ? 'Module' : 'Modules'}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {section.modules.map((module) => {
                    const href = module.path.startsWith("http")
                      ? module.path
                      : `${module.baseUrl ?? BCDC_BASE_URL}${module.path}`;

                    return (
                      <Card
                        key={`${module.title}-${module.path}`}
                        className="flex flex-col hover:shadow-md transition-shadow"
                      >
                        <CardHeader className="pb-3">
                          <div className="flex justify-between items-start gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">
                              {module.category}
                            </Badge>

                            {module.tag && (
                              <Badge className="bg-emerald-600 text-white text-xs">
                                <Sparkles className="w-3 h-3 mr-1 inline" />
                                {module.tag}
                              </Badge>
                            )}
                          </div>

                          <CardTitle className="text-lg">{module.title}</CardTitle>
                        </CardHeader>

                        <CardContent className="flex-1 flex flex-col justify-between space-y-4">
                          <CardDescription className="text-sm leading-relaxed">
                            {module.description}
                          </CardDescription>

                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 w-full px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-md transition-colors"
                          >
                            <span>
                              {module.category === "Interactive Journey" ||
                              module.category === "Interactive Story" ||
                              module.category === "Hajj Journey"
                                ? "Explore"
                                : "Launch Game"}
                            </span>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
