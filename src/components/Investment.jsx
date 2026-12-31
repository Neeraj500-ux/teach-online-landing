import { motion, MotionConfig } from 'framer-motion'
import { config } from '../config'

const charges = [
  ['Initial Investment', '#4F46E5'],
  ['Platform Setup Charges', '#FF6B2C'],
  ['Marketing Support Charges', '#16A34A'],
]
const digits = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
const floating = [[6, 12, 0], [18, 70, 1.2], [44, 8, 2.1], [78, 76, 0.6], [92, 22, 1.7]]

const css = `
@keyframes invest-spin { to { transform: translate(-50%, -50%) rotate(360deg) } }
@keyframes invest-float { 0%, 100% { transform: translateY(0) rotate(-10deg) } 50% { transform: translateY(-22px) rotate(12deg) } }
@keyframes invest-shine { 0%, 55% { left: -40% } 100% { left: 140% } }
.invest-beam { animation: invest-spin 5s linear infinite; }
.invest-float { animation: invest-float 5s ease-in-out infinite; }
@keyframes invest-pulse { 0% { opacity: .5; transform: scale(1) } 80%, 100% { opacity: 0; transform: scale(1.08, 1.4) } }
.invest-pulse { animation: invest-pulse 2s ease-out infinite; }
@keyframes invest-turn { 0%, 45% { border-color: #FF8A3D; background: #FFF1E9; color: #0F1535; transform: scale(1.03); box-shadow: 0 16px 30px -14px #FF6B2C; } 55%, 95% { border-color: transparent; transform: scale(1); } }
.invest-turn { animation: invest-turn 6s ease-in-out infinite; }
.invest-shine { left: -40%; animation: invest-shine 3.5s ease-in-out infinite; }
#investment a:focus-visible { outline: 3px solid #4F46E5; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .invest-beam, .invest-float, .invest-shine { animation: none; } .invest-shine, .invest-pulse { display: none; } .invest-turn { animation: none; } }
`

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 },
  viewport: { once: true }, transition: { delay, duration: 0.6 },
})

export default function Investment() {
  return (
    <MotionConfig reducedMotion="user">
      <style>{css}</style>
      <section id="investment" aria-labelledby="investment-title" className="relative isolate overflow-hidden bg-gradient-to-br from-[#EEF1FF] via-white to-[#FFF1E9] py-14 text-center text-[#0F1535] sm:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <motion.div className="absolute -left-28 -top-20 h-80 w-80 rounded-full bg-[#4F46E5]/25 blur-3xl" animate={{ x: [0, 80, 0], y: [0, 50, 0] }} transition={{ duration: 12, repeat: Infinity }} />
          <motion.div className="absolute -bottom-20 -right-24 h-80 w-80 rounded-full bg-[#FF8A3D]/30 blur-3xl" animate={{ x: [0, -70, 0], y: [0, -40, 0] }} transition={{ duration: 10, repeat: Infinity }} />
          {floating.map(([left, top, delay]) => (
            <span key={left} className="invest-float absolute text-3xl font-extrabold text-[#4F46E5]/20 sm:text-5xl" style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${-delay}s` }}>₹</span>
          ))}
        </div>

        <div className="mx-auto w-full max-w-6xl px-4 sm:px-8">
          <motion.p {...rise()} className="inline-block rounded-full border border-[#4F46E5]/20 bg-white px-4 py-1.5 text-sm font-bold text-[#4F46E5] shadow-lg shadow-[#4F46E5]/15">
            Big Dreams. Zero Upfront Costs.
          </motion.p>
          <motion.h2 {...rise(0.1)} id="investment-title" className="mx-auto mt-5 max-w-3xl text-balance text-[clamp(1.75rem,7vw,3.25rem)] font-extrabold leading-[1.18] tracking-tight">
            Your Knowledge Is Your{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[#4F46E5] to-[#FF6B2C] bg-clip-text pb-1 text-transparent">Only Investment.</span>
              <svg aria-hidden viewBox="0 0 300 16" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full">
                <motion.path d="M4 11 Q80 2 160 8 T296 6" fill="none" stroke="#FF6B2C" strokeWidth="4" strokeLinecap="round"
                  initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.6, duration: 0.9 }} />
              </svg>
            </span>
          </motion.h2>

          <ul className="my-8 grid gap-4 sm:my-12 md:grid-cols-3 md:gap-6">
            {charges.map(([label, color], i) => (
              <motion.li key={label} initial={{ opacity: 0, scale: 0.6, rotate: -6 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }} transition={{ type: 'spring', stiffness: 120, damping: 12, delay: i * 0.15 }}>
                <motion.div whileHover={{ y: -10, scale: 1.03 }} className="relative h-full overflow-hidden rounded-[2rem] p-[3px]" style={{ boxShadow: `0 24px 40px -18px ${color}` }}>
                  <div aria-hidden className="invest-beam absolute left-1/2 top-1/2 aspect-square w-[170%] -translate-x-1/2 -translate-y-1/2" style={{ background: `conic-gradient(#fff, ${color}, #fff 35%, #fff 55%, ${color}, #fff 85%)`, animationDelay: `${-i * 1.6}s` }} />
                  <div className="relative h-full overflow-hidden rounded-[calc(2rem-3px)] flex items-center gap-4 px-5 py-5 text-left md:block md:px-4 md:py-10 md:text-center" style={{ background: `linear-gradient(145deg, #fff 50%, color-mix(in srgb, ${color} 14%, #fff))` }}>
                    <span aria-hidden className="invest-shine absolute inset-y-0 w-10 -skew-x-12 bg-white/70 blur-md" style={{ animationDelay: `${i * 0.5}s` }} />
                    <p className="flex shrink-0 justify-center text-6xl font-extrabold leading-none md:text-7xl lg:text-8xl" style={{ color }}>
                      <span className="sr-only">₹0</span>
                      <span aria-hidden>₹</span>
                      <span aria-hidden className="block h-[1em] overflow-hidden">
                        <motion.span className="block" initial={{ y: 0 }} whileInView={{ y: '-9em' }} viewport={{ once: true }}
                          transition={{ duration: 1.6, delay: 0.3 + i * 0.25, ease: [0.2, 0.8, 0.2, 1] }}>
                          {digits.map(n => <span key={n} className="block h-[1em] tabular-nums">{n}</span>)}
                        </motion.span>
                      </span>
                    </p>
                    <p className="min-w-0 text-base font-bold leading-snug sm:text-lg md:mt-4">{label}</p>
                  </div>
                </motion.div>
              </motion.li>
            ))}
          </ul>

          <div className="mx-auto max-w-2xl space-y-3 font-semibold leading-7 sm:text-lg sm:leading-8">
            {[
              'We believe financial barriers should never stop you from pursuing your passion for teaching.',
              'Start your journey without worrying about upfront setup or promotional expenses.',
            ].map((line, i) => (
              <motion.div key={line} initial={{ opacity: 0, x: i ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.9, duration: 0.6 }}>
                <p className="invest-turn rounded-2xl border-2 border-transparent bg-white/80 px-4 py-3 text-slate-700 sm:px-6 sm:py-4" style={{ animationDelay: `${i * 3}s` }}>
                  {line}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div {...rise(0.3)} className="mt-8">
            <div className="relative sm:inline-block">
            <span aria-hidden className="invest-pulse absolute inset-0 rounded-full bg-[#FF8A3D]" />
            <motion.a href={config.signupUrl} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }}
              className="relative flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-[#FF6B2C] to-[#FF8A3D] px-9 py-4 text-lg font-bold text-white shadow-xl shadow-[#FF6B2C]/40 sm:inline-flex">
              <span aria-hidden className="invest-shine absolute inset-y-0 w-10 -skew-x-12 bg-white/40 blur-sm" />
              <span className="relative">Get Started</span>
            </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
