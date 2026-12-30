import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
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
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 36 }, whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 }, transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
})

export default function About() {
  const still = useReducedMotion()
  const loop = (animate, duration, delay = 0, ease = 'easeInOut') =>
    still ? {} : { animate, transition: { duration, delay, repeat: Infinity, ease } }

  return (
    <MotionConfig reducedMotion="user">
      <section id="about" className="relative isolate overflow-hidden bg-gradient-to-b from-white via-[#F3F4FF] to-white px-4 py-16 text-[#0F1535] sm:px-8 lg:py-24">
        <div aria-hidden className="absolute inset-0 -z-10 [background-image:radial-gradient(rgba(79,70,229,.18)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse,black,transparent_70%)]" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* picture stage */}
          <motion.div {...rise()} className="relative mx-auto aspect-square w-full max-w-[20rem] sm:max-w-md lg:max-w-lg">
            <motion.div aria-hidden className="absolute inset-0 rounded-full bg-[conic-gradient(#4F46E5,#A855F7,#FF6B2C,#FDBA74,#4F46E5)] opacity-30 blur-3xl" {...loop({ rotate: 360 }, 14, 0, 'linear')} />
            <motion.div aria-hidden className="absolute inset-1 rounded-full border-2 border-dashed border-[#4F46E5]/35" {...loop({ rotate: 360 }, 40, 0, 'linear')}>
              <span className="absolute -top-2 left-1/2 h-4 w-4 rounded-full bg-[#FF6B2C] shadow-lg shadow-[#FF6B2C]" />
              <span className="absolute -bottom-2 left-1/2 h-4 w-4 rounded-full bg-[#4F46E5] shadow-lg shadow-[#4F46E5]" />
            </motion.div>
            <div className="absolute inset-[9%] overflow-hidden rounded-full border-[6px] border-white bg-white shadow-2xl shadow-[#4F46E5]/30">
              <img loading="lazy" src={img} alt="Illustration of a learner attending a lesson from home" className="h-full w-full scale-110 object-cover" />
            </div>
            {orbit.map(([Icon, color, pos], i) => (
              <motion.span key={color} aria-hidden {...loop({ y: [0, -14, 0], rotate: [-8, 8, -8] }, 4, i * 0.6)}
                className={`absolute ${pos} grid h-12 w-12 place-items-center rounded-2xl text-white sm:h-16 sm:w-16`}
                style={{ background: `linear-gradient(145deg, ${color}cc, ${color})`, boxShadow: `0 16px 28px -10px ${color}, inset 0 2px 3px rgba(255,255,255,.55)` }}>
                <Icon className="h-6 w-6 sm:h-8 sm:w-8" />
              </motion.span>
            ))}
          </motion.div>

          {/* story */}
          <div className="min-w-0 text-center lg:text-left">
            <motion.p {...rise(0.05)} className="inline-block rounded-full bg-white px-4 py-2 text-xs font-bold text-[#4F46E5] shadow-lg shadow-[#4F46E5]/15 sm:text-sm">
              Your Knowledge. Your Platform. Your Future.
            </motion.p>
            <motion.h2 {...rise(0.12)} className="mt-5 text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl xl:text-5xl">
              We Make Online Teaching{' '}
              <motion.span className="bg-gradient-to-r from-[#4F46E5] via-[#FF6B2C] to-[#4F46E5] bg-[length:200%_auto] bg-clip-text text-transparent" {...loop({ backgroundPosition: ['0% 50%', '200% 50%'] }, 5, 0, 'linear')}>
                Accessible to Everyone.
              </motion.span>
            </motion.h2>
            <motion.p {...rise(0.2)} className="mt-5 text-base font-semibold leading-8 text-slate-700 sm:text-lg">
              We believe that every talented educator deserves an opportunity to share their knowledge without financial or technical barriers.
            </motion.p>
            <motion.p {...rise(0.26)} className="mt-3 leading-7 text-slate-600">
              Our platform helps teachers, trainers, and passionate individuals. Whether you’re an experienced teacher or just starting out, we’re here to support your digital teaching journey.
            </motion.p>
            <motion.a {...rise(0.32)} href="#benefits" whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.96 }}
              className="group relative mt-8 flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#FF6B2C] to-[#FF8A3D] py-2 pl-6 pr-2 font-bold text-white shadow-[inset_0_2px_2px_rgba(255,255,255,.45),0_18px_32px_-10px_rgba(255,107,44,.75)] sm:inline-flex sm:w-auto sm:pl-8">
              {!still && <motion.span aria-hidden className="absolute inset-y-0 w-10 -skew-x-12 bg-white/40 blur-sm" initial={{ left: '-25%' }} animate={{ left: '125%' }} transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }} />}
              <span className="relative">Discover Your Potential</span>
              <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-[#FF6B2C] transition-transform duration-300 group-hover:-rotate-45">
                <ArrowRight size={20} aria-hidden />
              </span>
            </motion.a>
          </div>
        </div>

        {/* what we help with */}
        <ul className="mx-auto mt-14 grid max-w-7xl gap-5 md:grid-cols-3">
          {points.map(([Icon, title, text, color], i) => (
            <motion.li key={title} {...rise(i * 0.15)} whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-3xl border border-white bg-white/85 p-6 text-center backdrop-blur sm:text-left"
              style={{ boxShadow: `0 24px 40px -24px ${color}` }}>
              <span aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-10 transition-transform duration-700 group-hover:scale-[4]" style={{ background: color }} />
              <span className="relative mx-auto grid h-14 w-14 place-items-center rounded-2xl text-white transition-transform duration-500 group-hover:rotate-[360deg] sm:mx-0"
                style={{ background: `linear-gradient(145deg, ${color}cc, ${color})`, boxShadow: `0 6px 0 -1px ${color}55, inset 0 2px 3px rgba(255,255,255,.55)` }}>
                <motion.span {...loop({ scale: [1, 1.18, 1] }, 2, i * 0.4)}><Icon size={26} aria-hidden /></motion.span>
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