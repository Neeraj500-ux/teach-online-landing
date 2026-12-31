import { motion, MotionConfig, useReducedMotion } from 'framer-motion'

const qa = [
  ['Is it really free to get started?', 'Yes. You can start your online teaching journey without any upfront investment.'],
  ['Do I need to pay for marketing on Leteski?', 'No. Leteski helps you promote your classes for free.'],
  ['Do I need my own website?', 'No. Leteski helps you set up your online teaching platform.'],
  ['Can I sign up on Leteski without teaching experience?', 'Yes. Both first-time teachers and experienced educators can register.'],
  ['What subjects can I teach?', 'You can teach academic subjects, technical skills, creative arts, professional skills, languages, and other areas of expertise, subject to platform requirements.'],
  ['Can I teach from home on Leteski?', 'Yes. You can run your online classes from home.'],
  ['Can I earn through this platform?', 'Online teaching provides potential earning opportunities. Earnings depend on student enrolments, course pricing, and applicable platform terms.'],
  ['Will Leteski help me promote my classes?', 'Yes. Leteski provides marketing support to help your classes reach potential learners.'],
  ['How do I become a teacher on Leteski?', 'Complete the teacher registration form. The Leteski team will contact you to explain the next steps.'],
]
const colors = ['#4F46E5', '#FF6B2C', '#0EA5A4', '#DB2777', '#7C3AED']

const css = `
#faq details { interpolate-size: allow-keywords; }
#faq details::details-content { height: 0; overflow: clip; transition: height .4s ease, content-visibility .4s allow-discrete; }
#faq details[open]::details-content { height: auto; }
@keyframes faq-in { from { opacity: 0; transform: translateY(-10px) } }
#faq details[open] .faq-answer { animation: faq-in .45s ease both; }
@keyframes faq-shine { 0%, 65% { left: -30% } 100% { left: 130% } }
#faq summary { position: relative; overflow: hidden; }
#faq summary::after { content: ''; position: absolute; top: 0; bottom: 0; left: -30%; width: 3rem; transform: skewX(-20deg); background: color-mix(in srgb, var(--c) 14%, transparent); filter: blur(6px); animation: faq-shine 5s ease-in-out infinite; pointer-events: none; }
#faq summary::-webkit-details-marker { display: none; }
#faq summary:focus-visible { outline: 3px solid #4F46E5; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { #faq details::details-content, #faq .faq-answer { transition: none; animation: none !important; } #faq summary::after { display: none; } #faq .faq-num { transition: none; } }
`

const inView = { once: true, amount: 0.3 }

export default function FAQ() {
  const still = useReducedMotion()
  const loop = (animate, duration) =>
    still ? {} : { animate, transition: { duration, repeat: Infinity, ease: 'linear' } }

  return (
    <MotionConfig reducedMotion="user">
      <style>{css}</style>
      <section id="faq" className="relative isolate overflow-hidden bg-gradient-to-b from-white via-[#EEF1FF] to-white px-4 py-14 text-[#0F1535] sm:px-8 sm:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <motion.div className="absolute -left-32 top-24 h-80 w-80 rounded-full bg-[#4F46E5]/20 blur-3xl" {...loop({ x: [0, 90, 0], y: [0, 60, 0] }, 14)} />
          <motion.div className="absolute -right-28 bottom-16 h-80 w-80 rounded-full bg-[#FF8A3D]/20 blur-3xl" {...loop({ x: [0, -80, 0], y: [0, -50, 0] }, 12)} />
          <div className="absolute inset-0 [background-image:linear-gradient(rgba(79,70,229,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(79,70,229,.07)_1px,transparent_1px)] [background-size:44px_44px]" />
        </div>

        <div className="mx-auto max-w-3xl">
          <motion.div className="text-center" initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ duration: 0.6 }}>
            <p className="mb-4 inline-block rounded-full border border-[#FF6B2C]/30 bg-white px-4 py-1.5 text-sm font-bold text-[#C2410C] shadow-md shadow-[#FF6B2C]/20">
              Everything You Need to Know
            </p>
            <h2 className="text-[clamp(1.6rem,8vw,3rem)] font-extrabold leading-snug tracking-tight">
              <span className="block">Have Questions?</span>
              <motion.span className="block bg-gradient-to-r from-[#4F46E5] via-[#FF6B2C] to-[#4F46E5] bg-[length:200%_auto] bg-clip-text text-transparent" {...loop({ backgroundPosition: ['0% 50%', '200% 50%'] }, 5)}>
                Leteski Has Answers.
              </motion.span>
            </h2>
            <motion.div aria-hidden className="mx-auto mt-3 h-1.5 w-32 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#FF6B2C]"
              initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={inView} transition={{ delay: 0.4, duration: 0.8 }} />
          </motion.div>

          <div className="mt-8 space-y-3 sm:mt-10">
            {qa.map(([q, a], i) => {
              const color = colors[i % colors.length]
              return (
                <motion.div key={q} initial={{ opacity: 0, x: i % 2 ? 40 : -40, scale: 0.92 }} whileInView={{ opacity: 1, x: 0, scale: 1 }} viewport={inView} transition={{ type: 'spring', stiffness: 100, damping: 16 }}>
                  <details name="faq" style={{ '--c': color, background: `linear-gradient(120deg, #fff 55%, ${color}1a)`, boxShadow: `0 14px 26px -18px ${color}` }}
                    className="group overflow-hidden rounded-2xl border-2 border-white transition-all duration-300 open:border-[var(--c)] hover:-translate-y-1 hover:border-[var(--c)]">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl p-4 text-sm font-extrabold sm:p-5 sm:text-lg">
                      <span aria-hidden className="faq-num grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--c)] text-sm font-black text-white transition-transform duration-500 group-open:rotate-[360deg] group-open:scale-110 sm:h-11 sm:w-11 sm:text-base">{i + 1}</span>
                      <span className="min-w-0 flex-1">{q}</span>
                      <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#EEF1FF] text-2xl leading-none text-[var(--c)] transition-all duration-500 group-open:rotate-[135deg] group-open:bg-[var(--c)] group-open:text-white">+</span>
                    </summary>
                    <p className="faq-answer px-4 pb-5 text-sm font-medium leading-7 text-slate-600 sm:px-5 sm:text-base">{a}</p>
                  </details>
                </motion.div>
              )
            })}
          </div>

        </div>
      </section>
    </MotionConfig>
  )
}
