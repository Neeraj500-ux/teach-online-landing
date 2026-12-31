import { motion, MotionConfig } from 'framer-motion'
import { IndianRupee, Megaphone, MonitorCog, Users, ArrowRight, CheckCircle2 } from 'lucide-react'
import Reveal from './Reveal'
import { config } from '../config'

const items = [
  ['Expensive Platform Setup', 'Creating your own online teaching platform can require significant investment.', IndianRupee, '#22C55E'],
  ['High Marketing Costs', 'Promoting your classes and reaching the right audience can be expensive.', Megaphone, '#FF8A3D'],
  ['Technical Difficulties', 'Managing websites and digital platforms can feel overwhelming.', MonitorCog, '#6366F1'],
  ['Limited Student Reach', 'Finding potential students independently can be challenging.', Users, '#38BDF8'],
]

const css = `
@keyframes problem-spin { to { transform: translate(-50%, -50%) rotate(360deg) } }
@keyframes problem-bob { 0%, 100% { transform: perspective(300px) rotateY(-20deg) rotateX(8deg) } 50% { transform: perspective(300px) rotateY(20deg) rotateX(-6deg) translateY(-3px) } }
.problem-beam { animation: problem-spin 6s linear infinite; }
.problem-3d { background: linear-gradient(145deg, color-mix(in srgb, var(--c) 60%, white), var(--c) 55%, color-mix(in srgb, var(--c) 70%, black)); box-shadow: 0 5px 0 color-mix(in srgb, var(--c) 55%, black), 0 12px 18px -4px var(--c), inset 0 2px 2px rgba(255,255,255,.55); animation: problem-bob 3.2s ease-in-out infinite; }
#problem a:focus-visible { outline: 3px solid #4F46E5; outline-offset: 3px; }
@media (max-width: 639px) { .problem-3d { animation: none; } }
@media (prefers-reduced-motion: reduce) { .problem-beam, .problem-3d { animation: none; } }
`

export default function Problem() {
  return (
    <MotionConfig reducedMotion="user">
      <style>{css}</style>
      {/* overflow-clip (not hidden) keeps the sticky heading working */}
      <section id="problem" aria-labelledby="problem-title" className="relative isolate overflow-clip bg-gradient-to-b from-white via-[#EEF1FF] to-white py-14 text-[#0F1535] sm:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#4F46E5]/20 blur-3xl" />
          <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#FF8A3D]/20 blur-3xl" />
          <div className="absolute inset-0 [background-image:linear-gradient(rgba(79,70,229,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(79,70,229,.08)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        </div>

        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <div className="min-w-0 text-center lg:sticky lg:top-28 lg:self-start lg:text-left">
            <p className="inline-block rounded-full border border-[#4F46E5]/20 bg-white px-4 py-1.5 text-sm font-bold text-[#4F46E5] shadow-lg shadow-[#4F46E5]/15">
              What’s Holding You Back?
            </p>
            <h2 id="problem-title" className="mt-5 text-balance text-[clamp(1.75rem,7vw,3rem)] font-extrabold leading-[1.18] tracking-tight">
              Starting Your Online Teaching Career{' '}
              <span className="bg-gradient-to-r from-[#4F46E5] to-[#FF6B2C] box-decoration-clone bg-clip-text pb-1 text-transparent">
                Shouldn’t Be Complicated.
              </span>
            </h2>
          </div>

          <div className="min-w-0">
            <ul className="grid gap-4 sm:grid-cols-2">
              {items.map(([title, text, Icon, color], i) => (
                <li key={title} className="min-w-0">
                  <Reveal x={0} delay={i * 0.08}>
                    <motion.div whileHover={{ y: -6 }} className="flex items-start gap-4 rounded-3xl border border-white bg-white/85 p-4 backdrop-blur sm:min-h-60 sm:flex-col sm:p-6"
                      style={{ boxShadow: `0 18px 35px -18px ${color}` }}>
                      <span className="problem-3d grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white" style={{ '--c': color, animationDelay: `${i * -0.8}s` }}>
                        <Icon size={22} strokeWidth={2.4} aria-hidden />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-base font-extrabold leading-snug sm:text-lg">{title}</h3>
                        <p className="mt-1.5 text-sm font-medium leading-6 text-slate-600 sm:text-base sm:leading-7">{text}</p>
                      </div>
                    </motion.div>
                  </Reveal>
                </li>
              ))}
            </ul>

            {/* solution card with the hero's rotating light border */}
            <div className="relative mt-6 overflow-hidden rounded-[2rem] p-[2px] shadow-2xl shadow-[#4F46E5]/30">
              <div aria-hidden className="problem-beam absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(#e0e7ff,#4F46E5,#e0e7ff_35%,#e0e7ff_55%,#FF8A3D,#e0e7ff_85%)]" />
              <div className="relative rounded-[calc(2rem-2px)] bg-gradient-to-br from-white via-[#F4F5FF] to-[#FFF1E9] p-5 sm:p-8">
                <CheckCircle2 size={36} aria-hidden className="text-[#16A34A]" />
                <h3 className="mt-3 text-balance text-2xl font-extrabold leading-tight sm:text-3xl">
                  We Help You Overcome These Barriers.
                </h3>
                <p className="mt-3 font-medium leading-7 text-slate-700 sm:text-lg">
                  Focus on what you do best — teaching. We’ll help you establish and promote your online teaching presence.
                </p>
                <motion.a href={config.teachUrl} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}
                  className="mt-5 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B2C] to-[#FF8A3D] px-6 py-3.5 font-bold text-white shadow-lg shadow-[#FF6B2C]/40 sm:inline-flex">
                  Start Teaching for Free
                  <ArrowRight size={18} aria-hidden />
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
