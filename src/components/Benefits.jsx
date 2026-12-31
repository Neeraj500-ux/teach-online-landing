import { motion, MotionConfig } from 'framer-motion'
import Reveal from './Reveal'
import { config } from '../config'

const items = [
  ['Zero Investment', 'Start your online teaching career without upfront investment.', '#22C55E'],
  ['Your Own Teaching Platform', 'Establish your digital teaching presence with our dedicated platform support.', '#6366F1'],
  ['Free Marketing Support', 'Promote your classes and reach potential learners without marketing charges.', '#FF8A3D'],
  ['Teach From Anywhere', 'Share your knowledge from the comfort of your home or wherever you prefer.', '#38BDF8'],
  ['Build Your Personal Brand', 'Create your own identity and grow your presence as an online educator.', '#DB2777'],
  ['Explore Earning Opportunities', 'Turn your expertise into potential earning opportunities through online teaching.', '#7C3AED'],
]

const css = `
#benefits a:focus-visible { outline: 3px solid #4F46E5; outline-offset: 3px; }
`

export default function Benefits() {
  return (
    <MotionConfig reducedMotion="user">
      <style>{css}</style>
      <section id="benefits" aria-labelledby="benefits-title" className="relative isolate overflow-hidden bg-gradient-to-b from-white via-[#EEF1FF] to-white py-14 text-[#0F1535] sm:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-28 top-0 h-80 w-80 rounded-full bg-[#4F46E5]/20 blur-3xl" />
          <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#FF8A3D]/20 blur-3xl" />
          <div className="absolute inset-0 [background-image:linear-gradient(rgba(79,70,229,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(79,70,229,.08)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-block rounded-full border border-[#4F46E5]/20 bg-white px-4 py-1.5 text-sm font-bold text-[#4F46E5] shadow-lg shadow-[#4F46E5]/15">
              Built for Educators
            </p>
            <h2 id="benefits-title" className="mt-5 text-balance text-[clamp(1.75rem,7vw,3rem)] font-extrabold leading-[1.18] tracking-tight">
              Everything You Need to Begin Your{' '}
              <span className="box-decoration-clone bg-gradient-to-r from-[#4F46E5] to-[#FF6B2C] bg-clip-text pb-1 text-transparent">
                Teaching Journey.
              </span>
            </h2>
          </div>

          <div className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-6">
            {items.map(([title, text, color], i) => {
              const wide = i % 4 === 0 || i % 4 === 3
              return (
                <Reveal key={title} delay={(i % 2) * 0.1} className={`min-w-0 ${wide ? 'lg:col-span-4' : 'lg:col-span-2'}`}>
                  <motion.div whileHover={{ y: -6 }} className="h-full rounded-3xl border border-white p-5 sm:p-7"
                    style={{ background: `linear-gradient(135deg, #fff 55%, ${color}1f)`, boxShadow: `0 18px 35px -18px ${color}` }}>
                    <div className="min-w-0">
                      <h3 className="text-lg font-extrabold leading-snug sm:text-2xl">{title}</h3>
                      <p className="mt-1.5 max-w-prose text-sm font-medium leading-6 text-slate-600 sm:text-base sm:leading-7">{text}</p>
                    </div>
                  </motion.div>
                </Reveal>
              )
            })}
          </div>

          <div className="mt-8 text-center sm:mt-10">
            <motion.a href={config.teachUrl} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B2C] to-[#FF8A3D] px-7 py-4 font-bold text-white shadow-lg shadow-[#FF6B2C]/40 sm:inline-flex">
              Become a Teacher
            </motion.a>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
