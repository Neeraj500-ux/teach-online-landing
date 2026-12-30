import { motion, MotionConfig, useReducedMotion } from 'framer-motion'

// [title, accent colour, grid size on desktop]
const free = [
  ['No upfront investment', '#4F46E5'],
  ['No marketing charges', '#FF6B2C'],
]
const perks = [
  ['Dedicated platform support', '#0EA5A4', 'lg:col-span-2'],
  ['Guided onboarding', '#DB2777', 'lg:col-span-2'],
  ['Personal brand development', '#7C3AED', 'lg:col-span-2'],
  ['Opportunities to reach new learners', '#2563EB', 'lg:col-span-3'],
  ['Flexible online teaching opportunities', '#D97706', 'sm:col-span-2 lg:col-span-3'],
]

const css = `
@keyframes why-spin { to { transform: translate(-50%, -50%) rotate(360deg) } }
@keyframes why-shine { 0%, 55% { left: -40% } 100% { left: 140% } }
@keyframes why-marquee { to { transform: translateX(-50%) } }
.why-track { animation: why-marquee 30s linear infinite; }
.why-beam { animation: why-spin 6s linear infinite; }
.why-shine { left: -40%; transform: skewX(-20deg); animation: why-shine 4.5s ease-in-out infinite; }
#why a:focus-visible { outline: 3px solid #4F46E5; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .why-beam, .why-shine, .why-track { animation: none; } .why-shine { display: none; } }
`

const inView = { once: true, amount: 0.4 }
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: inView,
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})
const flip = (i) => ({
  initial: { opacity: 0, y: 40, rotateX: -50, scale: 0.92 },
  whileInView: { opacity: 1, y: 0, rotateX: 0, scale: 1 },
  viewport: inView,
  transition: { type: 'spring', stiffness: 110, damping: 15, delay: (i % 3) * 0.1 },
  whileHover: { y: -6 },
  whileTap: { scale: 0.97 },
})

export default function WhyUs() {
  const still = useReducedMotion()
  const loop = (animate, duration) =>
    still ? {} : { animate, transition: { duration, repeat: Infinity, ease: 'linear' } }

  return (
    <MotionConfig reducedMotion="user">
      <style>{css}</style>
      <section id="why" className="relative isolate overflow-hidden bg-gradient-to-b from-white via-[#EEF1FF] to-white px-4 py-14 text-[#0F1535] sm:px-8 sm:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <motion.div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#4F46E5]/20 blur-3xl" {...loop({ x: [0, 90, 0], y: [0, 60, 0] }, 14)} />
          <motion.div className="absolute -right-28 bottom-24 h-80 w-80 rounded-full bg-[#FF8A3D]/20 blur-3xl" {...loop({ x: [0, -80, 0], y: [0, -50, 0] }, 12)} />
          <div className="absolute inset-0 [background-image:linear-gradient(rgba(79,70,229,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(79,70,229,.07)_1px,transparent_1px)] [background-size:44px_44px]" />
        </div>

        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <motion.p {...rise()} className="mb-4 inline-block rounded-full border border-[#FF6B2C]/30 bg-white px-4 py-1.5 text-sm font-bold text-[#C2410C] shadow-md shadow-[#FF6B2C]/20">Your Growth. Our Commitment.</motion.p>
            <h2 className="text-[clamp(0.9rem,4.7vw,2.9rem)] font-extrabold leading-snug tracking-tight">
              <motion.span {...rise(0.1)} className="block whitespace-nowrap">More Than a Platform.</motion.span>
              <motion.span {...rise(0.25)} className="block whitespace-nowrap">
                <motion.span className="bg-gradient-to-r from-[#4F46E5] via-[#FF6B2C] to-[#4F46E5] bg-[length:200%_auto] bg-clip-text text-transparent" {...loop({ backgroundPosition: ['0% 50%', '200% 50%'] }, 5)}>
                  A Partner in Your Teaching Journey.
                </motion.span>
              </motion.span>
            </h2>
            <motion.div aria-hidden className="mx-auto mt-3 h-1.5 w-40 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#FF6B2C]"
              initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={inView} transition={{ delay: 0.5, duration: 0.8 }} />
            <motion.p {...rise(0.2)} className="mx-auto mt-5 max-w-3xl text-base font-medium leading-8 text-slate-700 sm:text-lg">
              We're building an ecosystem where educators can focus on sharing knowledge instead of worrying about the challenges of getting started.
            </motion.p>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-3 [perspective:1000px] sm:grid-cols-2 sm:gap-4 lg:grid-cols-6">
            {free.map(([title, color], i) => (
              <motion.li key={title} {...flip(i)} className="relative overflow-hidden rounded-3xl p-[2px] shadow-xl lg:col-span-3" style={{ boxShadow: `0 20px 34px -18px ${color}` }}>
                <span aria-hidden className="why-beam absolute left-1/2 top-1/2 aspect-square w-[180%] -translate-x-1/2 -translate-y-1/2" style={{ background: `conic-gradient(${color}22, ${color}, ${color}22 40%, ${color}22 60%, ${color}, ${color}22)` }} />
                <motion.div {...(still ? {} : { animate: { y: [0, -5, 0] }, transition: { duration: 3.5, delay: i * 0.6, repeat: Infinity } })} className="relative flex h-full items-center gap-4 overflow-hidden rounded-[22px] bg-white p-5 sm:flex-col sm:text-center lg:p-8">
                  <motion.span aria-hidden className="text-5xl font-black sm:text-7xl" style={{ color }}
                    initial={{ scale: 0, rotate: -25 }} whileInView={{ scale: 1, rotate: 0 }} viewport={inView} transition={{ type: 'spring', stiffness: 180, damping: 9, delay: 0.3 }}>
                    ₹0
                  </motion.span>
                  <span className="text-lg font-extrabold leading-snug sm:text-2xl">{title}</span>
                  <span aria-hidden className="why-shine pointer-events-none absolute inset-y-0 w-10 blur-md" style={{ background: `${color}22` }} />
                </motion.div>
              </motion.li>
            ))}
            {perks.map(([title, color, size], i) => (
              <motion.li key={title} {...flip(i)} className={`group relative overflow-hidden rounded-3xl border border-white bg-white/85 p-5 text-center shadow-lg backdrop-blur sm:p-7 ${size}`} style={{ boxShadow: `0 16px 30px -20px ${color}` }}>
                <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 group-hover:scale-y-100" style={{ background: `${color}14` }} />
                <span className="relative block text-lg font-extrabold leading-snug sm:text-xl">{title}</span>
                <motion.span aria-hidden className="relative mx-auto mt-3 block h-1.5 w-20 rounded-full" style={{ background: color }}
                  initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={inView} transition={{ delay: 0.4, duration: 0.7 }} />
              </motion.li>
            ))}
          </ul>

          <div aria-hidden className="mt-8 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
            <div className="why-track flex w-max">
              {[...free, ...perks, ...free, ...perks].map(([title, color], i) => (
                <span key={i} className="mr-3 whitespace-nowrap rounded-full border-2 bg-white px-4 py-2 text-xs font-bold sm:text-sm" style={{ borderColor: `${color}55`, color }}>{title}</span>
              ))}
            </div>
          </div>

          <motion.div {...rise()} className="relative mt-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0F1535] to-[#312E81] px-5 py-10 text-center text-white shadow-2xl shadow-[#4F46E5]/40 sm:mt-12 sm:px-10">
            <h3 className="text-2xl font-extrabold leading-snug sm:text-4xl">
              <motion.span className="block" initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={inView} transition={{ delay: 0.2, duration: 0.6 }}>You Bring the Knowledge.</motion.span>
              <motion.span className="block text-[#FF8A3D]" initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={inView} transition={{ delay: 0.45, duration: 0.6 }}>We Bring the Support.</motion.span>
            </h3>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-white/80">Together, we can create meaningful learning experiences and new opportunities for educators.</p>
            <motion.a href="#register" whileHover={{ y: -3, scale: 1.04 }} whileTap={{ scale: 0.96 }}
              className="relative mt-6 flex w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-[#FF6B2C] to-[#FF8A3D] px-6 py-3.5 text-base font-extrabold shadow-lg shadow-[#FF6B2C]/50 sm:inline-flex sm:w-auto sm:px-8 sm:text-lg">
              Join Our Teaching Community
              <span aria-hidden className="why-shine absolute inset-y-0 w-8 bg-white/50 blur-sm" />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}