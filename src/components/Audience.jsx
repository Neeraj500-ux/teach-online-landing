import { motion, MotionConfig } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { config } from '../config'

const who = [
  ['School Teachers', '#4F46E5'],
  ['College Professors', '#FF6B2C'],
  ['Private Tutors', '#0EA5A4'],
  ['Coaching Professionals', '#DB2777'],
  ['Freelance Educators', '#2563EB'],
  ['Professional Trainers', '#16A34A'],
  ['Industry Experts', '#D97706'],
  ['Aspiring Teachers', '#7C3AED'],
  ['Creative Professionals', '#E11D48'],
  ['Skill-Based Mentors', '#0284C7'],
]
const rows = [who.slice(0, 5), who.slice(5)]

const css = `
@keyframes audience-right { from { transform: translate3d(-50%, 0, 0) } to { transform: translate3d(0, 0, 0) } }
.audience-track { animation: audience-right 32s linear infinite; }
.audience-reverse { animation-direction: reverse; }
@media (hover: hover) { .audience-marquee:hover .audience-track { animation-play-state: paused; } }
#audience a:focus-visible { outline: 3px solid #4F46E5; outline-offset: 3px; }
`

const chip = 'whitespace-nowrap rounded-full border-2 px-5 py-2.5 text-sm font-bold sm:px-7 sm:py-3.5 sm:text-lg'
const tint = color => ({ borderColor: `${color}40`, background: `linear-gradient(135deg, #fff 45%, ${color}1f)`, boxShadow: `0 10px 22px -12px ${color}` })

export default function Audience() {
  return (
    <MotionConfig reducedMotion="user">
      <style>{css}</style>
      <section id="audience" className="relative isolate overflow-hidden bg-gradient-to-b from-white via-[#EEF1FF] to-white py-14 text-[#0F1535] sm:py-20">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#4F46E5]/20 blur-3xl" />
          <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#FF8A3D]/20 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 text-center sm:px-8">
          <p className="inline-block rounded-full border border-[#4F46E5]/20 bg-white px-4 py-1.5 text-xs font-semibold shadow-md shadow-[#4F46E5]/10 sm:text-sm">
            Opportunities for Every Educator
          </p>

          <h2 className="mx-auto mt-4 max-w-3xl text-[clamp(1.6rem,6vw,2.75rem)] font-extrabold leading-tight tracking-tight">
            If You Have Something to Teach,{' '}
            <span className="bg-gradient-to-r from-[#4F46E5] to-[#FF6B2C] bg-clip-text text-transparent">
              Leteski Has a Place for You.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[0.95rem] font-medium leading-7 text-slate-700 sm:text-lg sm:leading-8">
            You don’t need to be an established online educator to take the first step. Your knowledge, passion, and willingness to teach are what matter.
          </p>

          <div aria-hidden className="audience-marquee mt-8 space-y-1 overflow-hidden motion-reduce:hidden sm:space-y-2 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
            {rows.map((row, r) => (
              <div key={r} className={`audience-track flex w-max pt-2 pb-5 ${r === 1 ? 'audience-reverse' : ''}`}>
                {[0, 1].map(half => (
                  <ul key={half} className="flex gap-3 pr-3 sm:gap-4 sm:pr-4">
                    {[...row, ...row].map(([name, color], i) => (
                      <li key={i} className={chip} style={tint(color)}>{name}</li>
                    ))}
                  </ul>
                ))}
              </div>
            ))}
          </div>

          {/* for screen readers, and shown as a still list when motion is turned off */}
          <ul className="mt-8 flex flex-wrap justify-center gap-3 motion-safe:sr-only">
            {who.map(([name, color]) => (
              <li key={name} className={chip} style={tint(color)}>{name}</li>
            ))}
          </ul>

          <p className="mx-auto mt-10 max-w-xl font-medium text-slate-700">
            Whether you’re teaching full-time or exploring a new opportunity, Leteski can help you get started.
          </p>

          <motion.a href={config.teachUrl} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}
            className="group mt-5 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B2C] to-[#FF8A3D] px-7 py-4 font-bold text-white shadow-[inset_0_2px_2px_rgba(255,255,255,.45),0_12px_24px_-6px_rgba(255,107,44,.6)] sm:inline-flex">
            Join as a Teacher
            <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
          </motion.a>
        </div>
      </section>
    </MotionConfig>
  )
}
