import { useRef } from 'react'
import { motion, MotionConfig, useScroll, useSpring, useReducedMotion } from 'framer-motion'

const steps = [
  ['Register Yourself', 'Complete our simple teacher registration form and share your area of expertise.', '#4F46E5'],
  ['Connect With Our Team', 'Our team will understand your teaching goals and guide you through the onboarding process.', '#7C3AED'],
  ['Establish Your Online Platform', 'Receive support to establish your online teaching presence and prepare your classes.', '#DB2777'],
  ['Promote & Start Teaching', 'Get marketing support to promote your classes, reach potential learners, and begin teaching online.', '#EA580C'],
]

export default function HowItWorks() {
  const section = useRef(null)
  const list = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress: track } = useScroll({ target: section, offset: ['start 70%', 'end 70%'] })
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 75%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 25 })

  return (
    <MotionConfig reducedMotion="user">
      <section ref={section} id="how" aria-labelledby="how-title" className="relative isolate overflow-hidden bg-gradient-to-b from-white via-[#EEF1FF] to-white py-14 text-[#0F1535] sm:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-28 top-16 h-80 w-80 rounded-full bg-[#4F46E5]/20 blur-3xl" />
          <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#FF8A3D]/20 blur-3xl" />
        </div>

        <div className="mx-auto w-full max-w-3xl px-4 sm:px-8">
          <div className="text-center">
            <p className="inline-block rounded-full border border-[#4F46E5]/20 bg-white px-4 py-1.5 text-sm font-bold text-[#4F46E5] shadow-lg shadow-[#4F46E5]/15">
              Simple. Seamless. Accessible.
            </p>
            <h2 id="how-title" className="mt-5 text-balance text-[clamp(1.75rem,7vw,3rem)] font-extrabold leading-[1.18] tracking-tight">
              From Knowledge to Classroom in{' '}
              <span className="box-decoration-clone bg-gradient-to-r from-[#4F46E5] to-[#FF6B2C] bg-clip-text pb-1 text-transparent">Four Simple Steps.</span>
            </h2>
          </div>

          <div ref={list} className="relative mt-10 sm:mt-14">
            <motion.div aria-hidden style={{ scaleY: still ? 1 : track }} className="absolute bottom-6 left-5 top-2 w-1 origin-top overflow-hidden rounded-full bg-[#4F46E5]/15 sm:left-7">
              <motion.div className="h-full w-full origin-top bg-gradient-to-b from-[#4F46E5] to-[#FF6B2C]" style={{ scaleY: still ? 1 : fill }} />
            </motion.div>

            <ol className="space-y-5 sm:space-y-7">
              {steps.map(([title, text, color], i) => (
                <li key={title} className="relative pl-14 sm:pl-20">
                  <motion.span initial={{ scale: 0, rotate: -180 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true, amount: 0.8 }}
                    transition={{ type: 'spring', stiffness: 160, damping: 13 }}
                    className="absolute left-0 top-3 grid h-11 w-11 place-items-center rounded-full border-4 border-white text-lg font-extrabold text-white sm:h-[3.75rem] sm:w-[3.75rem] sm:text-2xl"
                    style={{ background: color, boxShadow: `0 8px 18px -4px ${color}` }}>
                    {i + 1}
                  </motion.span>
                  <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.5 }}>
                    <motion.div whileHover={{ y: -5 }} className="rounded-3xl border border-white p-4 sm:p-6"
                      style={{ background: `linear-gradient(135deg, #fff 55%, ${color}1f)`, boxShadow: `0 18px 35px -18px ${color}` }}>
                      <h3 className="text-lg font-extrabold leading-snug sm:text-2xl">{title}</h3>
                      <p className="mt-1.5 text-sm font-medium leading-6 text-slate-600 sm:text-base sm:leading-7">{text}</p>
                    </motion.div>
                  </motion.div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-9 text-center">
            <motion.a href="#register" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center rounded-full bg-gradient-to-r from-[#FF6B2C] to-[#FF8A3D] px-8 py-4 font-bold text-white shadow-lg shadow-[#FF6B2C]/40 sm:inline-flex">
              Start Your Journey
            </motion.a>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
