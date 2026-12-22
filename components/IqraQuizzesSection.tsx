const IQRA_BASE_URL = "https://iqrar.vercel.app";

// [path, title, group, easy, intermediate, advanced]
type Quiz = [string, string, string, number, number, number];

const S = "Islamic Studies", Q = "Surah Studies", T = "தமிழ்", A = "Arabic";

const IQRA_QUIZZES: Quiz[] = [
  ["quran", "📖 Quran", S, 30, 10, 30],
  ["tafsir", "📜 Tafsir", S, 40, 40, 40],
  ["seerah", "🐪 Seerah", S, 40, 40, 40],
  ["hadeeth", "🗣️ Hadeeth", S, 40, 40, 39],
  ["aqeedah", "☝️ Aqeedah", S, 36, 36, 36],
  ["shirk", "⚠️ Shirk", S, 36, 36, 36],
  ["bidah", "🚧 Bidah", S, 36, 36, 36],
  ["new-muslims", "🌱 New Muslims", S, 30, 10, 30],
  ["salah", "🕌 Salah", S, 30, 30, 30],
  ["sawm", "🌙 Sawm", S, 29, 32, 35],
  ["charity", "🤲 Zakat & Sadaqah", S, 36, 36, 36],
  ["hajj", "🕋 Hajj", S, 40, 30, 30],
  ["fiqh", "⚖️ Fiqh", S, 40, 40, 40],
  ["madhab", "📚 Madhabs", S, 36, 36, 36],
  ["inheritance", "📑 Inheritance", S, 36, 36, 36],
  ["tazkiyah", "💖 Tazkiyah", S, 30, 10, 30],
  ["history", "🏛️ Islamic History", S, 40, 40, 40],
  ["dawah", "🧭 Dawah", S, 40, 40, 40],
  ["comparative", "🔍 Comparative Religion", S, 30, 10, 30],
  ["christ", "✝️ Christianity", S, 30, 10, 30],
  ["hindu", "🪔 Hinduism", S, 30, 10, 30],
  ["islamic-finance", "💰 Islamic Finance", S, 30, 50, 40],
  ["riba", "🚫 Riba", S, 40, 30, 30],
  ["takaful", "🛡️ Takaful", S, 35, 31, 27],
  ["crypto", "🔗 Crypto & Blockchain", S, 30, 10, 30],
  ["marriage", "💍 Marriage & Family", S, 36, 36, 36],
  ["parenting", "👨‍👩‍👧 Islamic Parenting", S, 30, 10, 30],
  ["dating", "💬 Dating", S, 33, 34, 33],
  ["gender", "👥 Gender", S, 30, 10, 30],
  ["lgbtq", "❓ Islam and LGBTQIA+", S, 30, 30, 30],
  ["psych", "🧠 Islamic Psychology", S, 30, 10, 30],
  ["islamic-medical-ethics", "🩺 Medical Ethics", S, 40, 40, 40],
  ["islamic-alcohol-drugs", "⛔ Alcohol & Drugs in Islam", S, 34, 33, 33],
  ["music", "🎵 Music in Islam", S, 40, 30, 30],
  ["imagery", "🖼️ Images & Animation", S, 36, 36, 36],
  ["peace", "🕊️ Peace", S, 30, 10, 30],
  ["fitnah", "🌪️ Fitnah", S, 36, 36, 36],
  ["islamic-eschatology", "⏳ Islamic End-Days", S, 34, 33, 33],
  ["surah-78", "📖 Surah An-Naba (78)", Q, 35, 35, 35],
  ["surah-79", "📖 Surah An-Naziat (79)", Q, 35, 35, 35],
  ["surah-80", "📖 Surah Abasa (80)", Q, 30, 35, 35],
  ["surah-81", "📖 Surah At-Takwir (81)", Q, 30, 35, 35],
  ["surah-82", "📖 Surah Al-Infitar (82)", Q, 35, 35, 35],
  ["ta-quran", "📖 குர்ஆன்", T, 30, 10, 30],
  ["ta-aqeedah", "☝️ அகீதா", T, 36, 36, 36],
  ["ta-salah", "🕌 தொழுகை (ஸலாஹ்)", T, 30, 30, 30],
  ["ta-charity", "🤲 ஸகாத் மற்றும் தர்மம்", T, 36, 36, 36],
  ["ta-fiqh", "⚖️ ஃபிக்ஹ்", T, 40, 40, 40],
  ["quranic-arabic-01", "🔤 Quranic Arabic", A, 125, 125, 125],
  ["modern-arabic-01", "🗨️ Modern Standard Arabic", A, 167, 167, 166],
];

export const IQRA_QUIZ_COUNT = IQRA_QUIZZES.length;

export default function IqraQuizzesSection() {
  return (
    <section id="iqra-quizzes" className="mb-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-2xl font-bold">8. IQRA Quizzes</h2>
          <p className="text-muted-foreground">
            Test yourself subject by subject, in sections of ten questions, at three levels
          </p>
        </div>
        <span className="text-sm text-muted-foreground">{IQRA_QUIZ_COUNT} Modules</span>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {IQRA_QUIZZES.map(([slug, title, group, easy, mid, adv]) => (
          <article key={slug} className="flex flex-col rounded-lg border bg-card p-6 text-card-foreground shadow-sm transition-shadow hover:shadow-md">
            <div className="mb-3 flex gap-2 text-xs font-medium">
              <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-blue-800 dark:bg-blue-900 dark:text-blue-100">{group}</span>
              <span className="rounded-full border px-2.5 py-0.5">IQRA</span>
            </div>
            <h3 className="mb-2 text-lg font-semibold">{title}</h3>
            <p className="mb-4 flex-1 text-sm text-muted-foreground">
              {easy} easy, {mid} intermediate and {adv} advanced questions.
            </p>
            <a
              href={`${IQRA_BASE_URL}/subjects/${slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-blue-800 px-4 py-2 text-center text-sm font-medium text-white hover:bg-blue-900"
            >
              Launch Game
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
