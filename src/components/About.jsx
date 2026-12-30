import { useRef } from 'react'
import { motion, MotionConfig, useInView } from 'framer-motion'
import { ArrowRight, GraduationCap, Megaphone, MonitorPlay, Users, Lightbulb, Rocket } from 'lucide-react'
import img from '../assets/images/learner.svg'

const points = [
  [MonitorPlay, 'Your online presence', 'Establish your online teaching presence.', '#4F46E5'],
  [Megaphone, 'Promotion', 'Promote your classes and get noticed.', '#FF6B2C'],
  [Users, 'Learners', 'Connect with potential learners.', '#0EA5A4'],
]
const orbit = [
  [GraduationCap, '#4F46E5', '-left-2 top-8'],
  [Lightbulb, '#F59E0B', '-right-2 top-1/4'],
  [Rocket, '#FF6B2C', 'bottom-6 -left-1'],
]

// The delay sits inside whileInView, so it never slows down the hover effects
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0, transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  viewport: { once: true, amount: 0.3 },
})

// Endless loops run in CSS: smoother than JavaScript, and easy to pause off screen
const css = `
@keyframes about-spin { to { transform: rotate(360deg) } }
@keyframes about-float { 0%, 100% { transform: translateY(0) rotate(-8deg) } 50% { transform: translateY(-14px) rotate(8deg) } }
@keyframes about-pulse { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.18) } }
@keyframes about-gradient { to { background-position: 200% 50% } }
@keyframes about-shine { 0% { left: -25% } 33%, 100% { left: 125% } }
.about-blob { animation: about-spin 14s linear infinite; will-change: transform; }
.about-ring { animation: about-spin 40s linear infinite; will-change: transform; }
.about-float { animation: about-float 4s ease-in-out infinite both; }
.about-pulse { display: block; animation: about-pulse 2s ease-in-out infinite both; }
.about-gradient { animation: about-gradient 5s linear infinite; }
.about-shine { left: -25%; animation: about-shine 3s ease-in-out infinite; }
.about-paused * { animation-play-state: paused !important; }
#about a:focus-visible { outline: 3px solid #4F46E5; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  .about-blob, .about-ring, .about-float, .about-pulse, .about-gradient { animation: none; }
  .about-shine { display: none; }
}
`

export default function About() {
  const ref = useRef(null)
  const visible = useInView(ref)

  return (
    <MotionConfig reducedMotion="user">
      <style>{css}</style>
      <section ref={ref} id="about" className={`relative isolate overflow-hidden bg-gradient-to-b from-white via-[#F3F4FF] to-white px-4 py-16 text-[#0F1535] sm:px-8 lg:py-24 ${visible ? '' : 'about-paused'}`}>
        <div aria-hidden className="absolute inset-0 -z-10 [background-image:radial-gradient(rgba(79,70,229,.18)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse,black,transparent_70%)]" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* picture stage */}
          <motion.div {...rise()} className="relative mx-auto aspect-square w-full max-w-[20rem] sm:max-w-md lg:max-w-lg">
            <div aria-hidden className="about-blob absolute inset-0 rounded-full bg-[conic-gradient(#4F46E5,#A855F7,#FF6B2C,#FDBA74,#4F46E5)] opacity-30 blur-3xl" />
            <div aria-hidden className="about-ring absolute inset-1 rounded-full border-2 border-dashed border-[#4F46E5]/35">
              <span className="absolute -top-2 left-1/2 h-4 w-4 rounded-full bg-[#FF6B2C] shadow-lg shadow-[#FF6B2C]" />
              <span className="absolute -bottom-2 left-1/2 h-4 w-4 rounded-full bg-[#4F46E5] shadow-lg shadow-[#4F46E5]" />
            </div>
            <div className="absolute inset-[9%] overflow-hidden rounded-full border-[6px] border-white bg-white shadow-2xl shadow-[#4F46E5]/30">
              <img loading="lazy" decoding="async" src={img} alt="Illustration of a learner attending a lesson from home" className="h-full w-full scale-110 object-cover" />
            </div>
            {orbit.map(([Icon, color, pos], i) => (
              <span key={color} aria-hidden
                className={`about-float absolute ${pos} grid h-12 w-12 place-items-center rounded-2xl text-white sm:h-16 sm:w-16`}
                style={{ animationDelay: `${i * 0.6}s`, background: `linear-gradient(145deg, ${color}cc, ${color})`, boxShadow: `0 16px 28px -10px ${color}, inset 0 2px 3px rgba(255,255,255,.55)` }}>
                <Icon className="h-6 w-6 sm:h-8 sm:w-8" />
              </span>
            ))}
          </motion.div>

          {/* story */}
          <div className="min-w-0 text-center lg:text-left">
            <motion.p {...rise(0.05)} className="inline-block rounded-full bg-white px-4 py-2 text-xs font-bold text-[#4F46E5] shadow-lg shadow-[#4F46E5]/15 sm:text-sm">
              Your Knowledge. Your Platform. Your Future.
            </motion.p>
            <motion.h2 {...rise(0.12)} className="mt-5 text-balance text-[clamp(1.65rem,8vw,1.875rem)] font-extrabold leading-tight tracking-tight sm:text-4xl xl:text-5xl">
              We Make Online Teaching{' '}
              <span className="about-gradient bg-gradient-to-r from-[#4F46E5] via-[#FF6B2C] to-[#4F46E5] bg-[length:200%_auto] bg-clip-text text-transparent">
                Accessible to Everyone.
              </span>
            </motion.h2>
            <motion.p {...rise(0.2)} className="mx-auto mt-5 max-w-2xl text-base font-semibold leading-8 text-slate-700 sm:text-lg lg:mx-0">
              We believe that every talented educator deserves an opportunity to share their knowledge without financial or technical barriers.
            </motion.p>
            <motion.p {...rise(0.26)} className="mx-auto mt-3 max-w-2xl leading-7 text-slate-600 lg:mx-0">
              Our platform helps teachers, trainers, and passionate individuals. Whether you’re an experienced teacher or just starting out, we’re here to support your digital teaching journey.
            </motion.p>
            <motion.a {...rise(0.32)} href="#benefits" whileHover={{ y: -4, scale: 1.03, transition: { duration: 0.25 } }} whileTap={{ scale: 0.96 }}
              className="group relative mt-8 flex w-full touch-manipulation items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#FF6B2C] to-[#FF8A3D] py-2 pl-6 pr-2 font-bold text-white shadow-[inset_0_2px_2px_rgba(255,255,255,.45),0_18px_32px_-10px_rgba(255,107,44,.75)] sm:inline-flex sm:w-auto sm:pl-8">
              <span aria-hidden className="about-shine absolute inset-y-0 w-10 -skew-x-12 bg-white/40 blur-sm" />
              <span className="relative">Discover Your Potential</span>
              <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-[#FF6B2C] transition-transform duration-300 group-hover:-rotate-45">
                <ArrowRight size={20} aria-hidden />
              </span>
            </motion.a>
          </div>
        </div>

        {/* what we help with */}
        <ul className="mx-auto mt-14 grid max-w-md gap-5 md:max-w-7xl md:grid-cols-3">
          {points.map(([Icon, title, text, color], i) => (
            <motion.li key={title} {...rise(i * 0.15)} whileHover={{ y: -10, transition: { duration: 0.25 } }}
              className="group relative overflow-hidden rounded-3xl border border-white bg-white/85 p-6 text-center backdrop-blur sm:text-left"
              style={{ boxShadow: `0 24px 40px -24px ${color}` }}>
              <span aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-10 transition-transform duration-700 group-hover:scale-[4]" style={{ background: color }} />
              <span className="relative mx-auto grid h-14 w-14 place-items-center rounded-2xl text-white transition-transform duration-500 group-hover:rotate-[360deg] sm:mx-0"
                style={{ background: `linear-gradient(145deg, ${color}cc, ${color})`, boxShadow: `0 6px 0 -1px ${color}55, inset 0 2px 3px rgba(255,255,255,.55)` }}>
                <span className="about-pulse" style={{ animationDelay: `${i * 0.4}s` }}><Icon size={26} aria-hidden /></span>
              </span>
              <h3 className="relative mt-5 text-lg font-extrabold">{title}</h3>
              <p className="relative mt-1 text-slate-600">{text}</p>
            </motion.li>
          ))}
        </ul>
      </section>
    </MotionConfig>
  )
}