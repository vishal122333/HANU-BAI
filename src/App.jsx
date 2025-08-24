import { motion } from "framer-motion";

// Simple reusable animation wrappers
const FadeIn = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

const HoverCard = ({ children, className = "" }) => (
  <motion.div
    whileHover={{ y: -4 }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-800 selection:bg-pink-100">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <a href="#home" className="flex items-center gap-2">
            <span className="inline-grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-pink-500 to-red-600 text-white shadow-sm shadow-pink-300/50">H</span>
            <span className="text-lg font-bold tracking-wide">HANU Youth</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a href="#research" className="transition-colors hover:text-pink-600">Research Hub</a>
            <a href="#revibe" className="transition-colors hover:text-pink-600">Revibe Lab</a>
            <a href="#fun" className="transition-colors hover:text-pink-600">Fun Zone</a>
          </nav>

          <a
            href="#get-involved"
            className="rounded-full bg-gradient-to-r from-pink-600 to-red-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-pink-300/40 transition hover:shadow-lg hover:brightness-105"
          >
            Get involved
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-24 top-[-6rem] h-64 w-64 rounded-full bg-pink-200/40 blur-3xl" />
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-red-200/40 blur-3xl" />
          <div className="absolute bottom-[-6rem] left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-purple-200/40 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <FadeIn>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200">
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-pink-500 to-red-500" />
              Empowering youth with knowledge, creativity, and play
            </span>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Build, learn, and thrive with HANU Youth
            </h1>
            <p className="mt-4 max-w-xl text-slate-600">
              A modern space where research meets creativity and fun. Explore curated resources, prototype ideas,
              and unwind — all in one place.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#research"
                className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:translate-y-[-1px] hover:shadow-lg"
              >
                Explore Research Hub
              </a>
              <a
                href="#revibe"
                className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-pink-300 hover:text-pink-700 hover:shadow"
              >
                Join Revibe Lab
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-pink-200 via-rose-100 to-white blur-2xl" />
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { emoji: "🎓", title: "UNESCO", text: "Education, culture & science resources" },
                    { emoji: "����", title: "Research", text: "Insights, data, and global reports" },
                    { emoji: "⚙️", title: "Revibe", text: "Build ideas with rapid prototyping" },
                    { emoji: "🎨", title: "Create", text: "Design, art, and storytelling" },
                    { emoji: "🌍", title: "Sustain", text: "Climate, water & AI ethics" },
                    { emoji: "🎮", title: "Fun", text: "Play, learn, and explore" },
                  ].map((card, i) => (
                    <HoverCard key={i} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 shadow-sm">
                      <div className="text-2xl">{card.emoji}</div>
                      <div className="mt-2 font-semibold">{card.title}</div>
                      <div className="text-sm text-slate-600">{card.text}</div>
                    </HoverCard>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <FadeIn>
            <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">What you can do here</h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
              Dive into research, prototype your ideas, and keep the spirit of play alive.
            </p>
          </FadeIn>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <HoverCard className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <div className="text-3xl">📚</div>
              <h3 className="mt-3 text-lg font-semibold">Curated Research</h3>
              <p className="mt-1 text-sm text-slate-600">
                Access carefully selected resources from UNESCO and beyond across education, culture, and science.
              </p>
            </HoverCard>

            <HoverCard className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <div className="text-3xl">🧪</div>
              <h3 className="mt-3 text-lg font-semibold">Revibe Lab</h3>
              <p className="mt-1 text-sm text-slate-600">
                Prototype fast with community feedback, visual storytelling, and practical frameworks.
              </p>
            </HoverCard>

            <HoverCard className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <div className="text-3xl">🎉</div>
              <h3 className="mt-3 text-lg font-semibold">Fun Zone</h3>
              <p className="mt-1 text-sm text-slate-600">
                Learn through play—quizzes, micro-games, and creative challenges that spark curiosity.
              </p>
            </HoverCard>
          </div>
        </div>
      </section>

      {/* Sections */}
      <section id="research" className="mx-auto max-w-7xl px-4 py-16">
        <FadeIn>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Research Hub</h2>
              <p className="mt-2 max-w-2xl text-slate-600">
                Explore global knowledge—reports, data, and insights on education, culture, heritage, sustainability, and AI ethics.
              </p>
            </div>
            <a href="#get-involved" className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-pink-300 hover:text-pink-700">
              Browse resources
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "🎓",
                title: "Education",
                text: "Literacy, higher education, and SDG-aligned research.",
              },
              {
                icon: "🌍",
                title: "Culture & Heritage",
                text: "World Heritage Sites, preservation, and local knowledge.",
              },
              { icon: "🔬", title: "Science", text: "Climate, water, AI ethics, and sustainability." },
            ].map((item, i) => (
              <HoverCard key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="text-2xl">{item.icon}</div>
                <div className="mt-3 font-semibold">{item.title}</div>
                <p className="text-sm text-slate-600">{item.text}</p>
              </HoverCard>
            ))}
          </div>
        </FadeIn>
      </section>

      <section id="revibe" className="bg-gradient-to-b from-rose-50 to-white">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <FadeIn>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Revibe Lab</h2>
                <p className="mt-2 max-w-2xl text-slate-600">
                  Turn ideas into prototypes with collaborative workflows and creative tooling.
                </p>
              </div>
              <a href="#get-involved" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:translate-y-[-1px] hover:shadow-lg">
                Start prototyping
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                { icon: "🧭", title: "Briefs", text: "Clear problem statements and outcomes." },
                { icon: "🧩", title: "Modules", text: "Toolkits for design, research, and dev." },
                { icon: "📈", title: "Feedback", text: "Share, iterate, and improve fast." },
              ].map((item, i) => (
                <HoverCard key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="text-2xl">{item.icon}</div>
                  <div className="mt-3 font-semibold">{item.title}</div>
                  <p className="text-sm text-slate-600">{item.text}</p>
                </HoverCard>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section id="fun" className="mx-auto max-w-7xl px-4 py-16">
        <FadeIn>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Fun Zone</h2>
              <p className="mt-2 max-w-2xl text-slate-600">
                Learn through play—micro-games, quick challenges, and creative prompts to keep curiosity alive.
              </p>
            </div>
            <a href="#get-involved" className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-pink-300 hover:text-pink-700">
              Try a challenge
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <HoverCard className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-2xl">🧩</div>
              <div className="mt-3 font-semibold">Daily Quiz</div>
              <p className="text-sm text-slate-600">5 questions to spark new ideas every day.</p>
            </HoverCard>
            <HoverCard className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-2xl">🎭</div>
              <div className="mt-3 font-semibold">Creative Prompt</div>
              <p className="text-sm text-slate-600">A theme that challenges your imagination.</p>
            </HoverCard>
          </div>
        </FadeIn>
      </section>

      {/* CTA */}
      <section id="get-involved" className="relative overflow-hidden border-t border-slate-200 bg-slate-900">
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-pink-600/20 via-fuchsia-500/10 to-rose-400/20" />
        <div className="mx-auto max-w-7xl px-4 py-16">
          <FadeIn>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="text-2xl font-bold text-white sm:text-3xl">Ready to contribute or explore more?</h2>
                <p className="mt-2 max-w-2xl text-slate-300">
                  Join the community—share research, build prototypes, or simply learn something new today.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="#research" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:translate-y-[-1px] hover:shadow-lg">
                  Browse Research
                </a>
                <a href="#revibe" className="rounded-full border border-white/30 bg-transparent px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                  Join Revibe Lab
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <span className="inline-grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-pink-500 to-red-600 text-white">H</span>
              <span className="text-sm font-semibold">HANU Youth</span>
            </div>
            <p className="text-center text-xs text-slate-500 sm:text-right">
              © {new Date().getFullYear()} HANU Youth. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
