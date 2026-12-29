import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BookOpen, Megaphone, MonitorPlay, Users } from 'lucide-react'
import Reveal from './Reveal'
import img from '../assets/images/learner.svg'

const points = [
  [MonitorPlay, 'Establish your online teaching presence'],
  [Megaphone, 'Promote your classes'],
  [Users, 'Connect with potential learners'],
]

export default function About() {
  const still = useReducedMotion()
  const float = (y, duration) =>
    still ? {} : { animate: { y: [0, y, 0] }, transition: { duration, repeat: Infinity, ease: 'easeInOut' } }

  return (
    <section id="about" className="sec overflow-hidden bg-mint">
      <div className="wrap grid grid-cols-1 items-center gap-12 px-4 md:grid-cols-2 md:gap-10 lg:gap-16">
        <Reveal x={-40} className="relative mx-auto w-full min-w-0 max-w-[20rem] sm:max-w-lg">
          <div aria-hidden className="absolute inset-4 rounded-full bg-emerald-400/30 blur-3xl" />
          <motion.div aria-hidden className="absolute -inset-2 rounded-[2.5rem] border-2 border-dashed border-emerald-500/50" {...(still ? {} : { animate: { rotate: [-2, 2, -2], scale: [1, 1.02, 1] }, transition: { duration: 6, repeat: Infinity } })} />
          {!still && [12, 34, 58, 82].map((left, i) => (
            <motion.span key={left} aria-hidden className="pointer-events-none absolute bottom-6 z-10 h-3 w-3 rounded-full bg-orange-400" style={{ left: `${left}%` }}
              animate={{ y: [0, -220], opacity: [0, 1, 0], scale: [0.4, 1, 0.4] }} transition={{ duration: 3.5, delay: i * 0.8, repeat: Infinity }} />
          ))}
          <div className="relative overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-2xl shadow-emerald-900/15">
            <img data-parallax loading="lazy" src={img} alt="Illustration of a learner attending a lesson from home" className="w-full scale-125" />
          </div>
          <motion.div aria-hidden {...float(-10, 3.5)} className="absolute -top-4 right-2 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs font-bold text-slate-800 shadow-xl sm:text-sm">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-600 text-white"><BookOpen size={16} /></span>
            Your knowledge
          </motion.div>
          <motion.div aria-hidden {...float(10, 4)} className="absolute -bottom-4 left-2 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs font-bold text-slate-800 shadow-xl sm:text-sm">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-orange-500 text-white"><Users size={16} /></span>
            Your platform
          </motion.div>
        </Reveal>

        <Reveal className="min-w-0 text-center md:text-left">
          <p className="mb-3 inline-block rounded-full border border-emerald-600/20 bg-white px-4 py-1.5 text-xs font-bold text-leaf shadow-sm sm:text-sm">
            Your Knowledge. Your Platform. Your Future.
          </p>
          <h2 className="h2">We Make Online Teaching Accessible to Everyone.</h2>
          <p className="lead font-medium">We believe that every talented educator deserves an opportunity to share their knowledge without financial or technical barriers.</p>
          <p className="lead">Our platform helps teachers, trainers, and passionate individuals:</p>

          <ul className="mt-4 space-y-3">
            {points.map(([Icon, text], i) => (
              <motion.li key={text} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.12 }} whileHover={{ x: 6 }}
                className="group flex items-center gap-3 rounded-2xl border border-white bg-white/80 p-3 text-left text-sm font-semibold text-slate-800 shadow-md shadow-emerald-900/10 sm:text-base">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-700 text-white shadow-lg shadow-emerald-600/30 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                  <motion.span className="grid place-items-center" {...(still ? {} : { animate: { rotate: [0, -15, 15, 0], scale: [1, 1.15, 1] }, transition: { duration: 1.4, delay: i * 0.5, repeat: Infinity, repeatDelay: 2 } })}>
                    <Icon size={19} aria-hidden />
                  </motion.span>
                </span>
                {text}
              </motion.li>
            ))}
          </ul>

          <p className="lead">Whether you’re an experienced teacher or just starting out, we’re here to support your digital teaching journey.</p>
          <motion.a href="#benefits" whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.96 }}
            className="group relative mt-7 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#FF6B2C] to-[#FF8A3D] px-6 py-4 text-sm font-bold text-white shadow-[inset_0_2px_2px_rgba(255,255,255,.45),0_14px_28px_-8px_rgba(255,107,44,.7)] sm:inline-flex sm:w-auto sm:px-8 sm:text-base">
            {!still && <motion.span aria-hidden className="pointer-events-none absolute inset-y-0 w-10 -skew-x-12 bg-white/40 blur-sm" initial={{ left: '-25%' }} animate={{ left: '125%' }} transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }} />}
            <span className="relative">Discover Your Potential</span>
            <motion.span aria-hidden className="relative" {...(still ? {} : { animate: { x: [0, 6, 0] }, transition: { duration: 1, repeat: Infinity } })}>
              <ArrowRight size={18} />
            </motion.span>
          </motion.a>
        </Reveal>
      </div>
    </section>
  )
}