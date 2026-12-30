import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { config } from '../config'

const promises = ['Teach What You Love.', 'Inspire More Minds.', 'Build Your Future.']
const inView = { once: true, amount: 0.4 }
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: inView,
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})
const btn = 'relative flex w-full items-center justify-center overflow-hidden rounded-full px-7 py-4 text-base font-extrabold sm:w-auto sm:text-lg'

export default function FinalCTA() {
  const still = useReducedMotion()
  const loop = (animate, duration, ease = 'easeInOut') =>
    still ? {} : { animate, transition: { duration, repeat: Infinity, ease } }

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#EEF1FF] via-white to-[#FFE3D3] px-3 py-12 sm:px-8 sm:py-24">
        <motion.div aria-hidden className="absolute -left-24 top-0 -z-10 h-72 w-72 rounded-full bg-[#818CF8]/40 blur-3xl sm:h-[28rem] sm:w-[28rem]" {...loop({ x: [0, 80, 0], y: [0, 60, 0] }, 12)} />
        <motion.div aria-hidden className="absolute -right-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-[#FF8A3D]/35 blur-3xl sm:h-[28rem] sm:w-[28rem]" {...loop({ x: [0, -80, 0], y: [0, -60, 0] }, 10)} />
        <motion.div initial={{ opacity: 0, scale: 0.9, y: 40 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 80, damping: 15 }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] p-[3px] shadow-2xl shadow-[#4F46E5]/40">
          {/* rotating light border */}
          <div aria-hidden className="absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 sm:w-[150%]">
            <motion.div className="h-full w-full bg-[conic-gradient(#4F46E5,#FF8A3D,#c7d2fe,#4F46E5,#FF8A3D,#c7d2fe,#4F46E5)]" {...loop({ rotate: 360 }, 8, 'linear')} />
          </div>

          <div className="relative isolate overflow-hidden rounded-[calc(2rem-3px)] bg-gradient-to-br from-[#EEF1FF] via-white to-[#FFF1E9] px-4 py-10 text-center text-[#0F1535] sm:px-10 sm:py-16">
            <motion.div aria-hidden className="absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[#818CF8]/25 blur-3xl" {...loop({ x: [0, 90, 0], y: [0, 50, 0] }, 11)} />

            <motion.p {...rise()} className="mb-4 text-sm font-bold text-[#C2410C] sm:text-base">The Future of Teaching Starts With You.</motion.p>
            <h2 className="text-[clamp(1.15rem,6vw,3.25rem)] font-extrabold leading-snug tracking-tight">
              <motion.span {...rise(0.1)} className="block whitespace-nowrap">Your Knowledge Deserves</motion.span>
              <motion.span {...rise(0.25)} className="block whitespace-nowrap">
                <motion.span className="bg-gradient-to-r from-[#4F46E5] via-[#FF6B2C] to-[#4F46E5] bg-[length:200%_auto] bg-clip-text text-transparent" {...loop({ backgroundPosition: ['0% 50%', '200% 50%'] }, 4, 'linear')}>
                  to Reach the World.
                </motion.span>
              </motion.span>
            </h2>
            <motion.p {...rise(0.35)} className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-700 sm:text-lg sm:leading-8">
              Don't let financial or technical barriers stop you from pursuing your passion. Start your online teaching journey today with zero upfront investment, dedicated platform support, and free marketing assistance.
            </motion.p>

            <ul className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
              {promises.map((text, i) => (
                <motion.li key={text} initial={{ opacity: 0, scale: 0.4, rotate: -8 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={inView}
                  transition={{ type: 'spring', stiffness: 220, damping: 12, delay: 0.3 + i * 0.2 }}>
                  <motion.span className="block rounded-full border border-[#4F46E5]/20 bg-white px-5 text-[#4338CA] shadow-md shadow-[#4F46E5]/10 py-2.5 text-sm font-bold backdrop-blur sm:text-base" {...loop({ y: [0, -6, 0] }, 3 + i * 0.4)}>
                    {text}
                  </motion.span>
                </motion.li>
              ))}
            </ul>

            <motion.div {...rise(0.3)} className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <motion.a href="#register" whileHover={{ y: -3, scale: 1.04 }} whileTap={{ scale: 0.96 }}
                className={`${btn} bg-gradient-to-r from-[#FF6B2C] to-[#FF8A3D] text-white shadow-lg shadow-[#FF6B2C]/40`}>
                <span className="relative">Become an Instructor for Free</span>
                {!still && (
                  <motion.span aria-hidden className="absolute inset-y-0 w-10 -skew-x-12 bg-white/40 blur-sm"
                    animate={{ left: ['-20%', '120%'] }} transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }} />
                )}
              </motion.a>
              {config.email ? (
                <motion.a href={`mailto:${config.email}`} whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}
                  className={`${btn} border-2 border-[#4F46E5]/40 bg-white text-[#4338CA] transition-colors hover:bg-[#4F46E5] hover:text-white`}>
                  Talk to Our Team
                </motion.a>
              ) : (
                <button type="button" disabled title="Contact details pending" className={`${btn} border-2 border-slate-300 bg-white text-slate-500`}>
                  Talk to Our Team
                </button>
              )}
            </motion.div>

            <motion.p {...rise(0.2)} className="mt-6 text-xs text-slate-600 sm:text-sm">No Investment. No Marketing Charges. Just New Opportunities.</motion.p>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  )
}