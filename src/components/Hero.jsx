import { memo, useEffect, useRef, useState } from 'react'
import { config } from '../config'
import { motion, AnimatePresence, MotionConfig, useInView, useMotionValue, useSpring, useTransform, useReducedMotion, useMotionTemplate } from 'framer-motion'
import { IndianRupee, MonitorPlay, Globe, Sparkles, Mic, MicOff, Video, VideoOff, MonitorUp, Hand, ArrowRight, Users, Megaphone, Calculator, Languages, FlaskConical, Music, Code2, Flower2, Palette, Landmark } from 'lucide-react'

const lines = ['Start Your Online', 'Teaching Career With', 'Zero Investment!']
const perks = [
  ['Zero Investment', IndianRupee, '#22C55E', { rotateY: [0, 360] }],
  ['Free Marketing Support', Megaphone, '#FF8A3D', { rotate: [0, -18, 14, -8, 0] }],
  ['Your Own Teaching Platform', MonitorPlay, '#6366F1', { scale: [1, 1.2, 1] }],
  ['Teach From Anywhere', Globe, '#38BDF8', { rotate: [0, 360] }],
]
const chat = ['Good morning, teacher!', 'Can you explain that again?', 'Got it now, thank you!', 'When is the next class?']
const students = [['A', '#FF6B2C'], ['R', '#4F46E5'], ['S', '#0EA5A4'], ['P', '#DB2777']]
const subjects = [
  ['Maths', Calculator, '#4F46E5'], ['Spoken English', Languages, '#FF6B2C'],
  ['Science', FlaskConical, '#0EA5A4'], ['Music', Music, '#DB2777'],
  ['Coding', Code2, '#2563EB'], ['Yoga', Flower2, '#16A34A'],
  ['Art', Palette, '#D97706'], ['Accounts', Landmark, '#7C3AED'],
]
const reversedSubjects = [...subjects.slice(4), ...subjects.slice(0, 4)]
const lessons = [
  { tab: 'Maths', title: 'Area of a triangle', note: 'A = ½ × b × h', d: 'M70 110 L150 18 L230 110 Z M150 18 V110' },
  { tab: 'Science', title: 'Sound waves', note: 'v = f × λ', d: 'M20 65 Q50 0 80 65 T140 65 T200 65 T260 65 T300 65' },
  { tab: 'Music', title: 'Rising notes', note: 'Sa Re Ga Ma', d: 'M20 110 H80 V85 H140 V60 H200 V35 H260 V12 H300' },
]
const LESSON_SECONDS = 7
const hl = 'box-decoration-clone whitespace-nowrap rounded-md bg-gradient-to-r from-[#FFE3D3] to-[#FFF1E9] px-1 py-0.5 font-extrabold text-[#C2410C] sm:px-1.5'

const css = `
@keyframes hero-marquee { to { transform: translate3d(-50%, 0, 0) } }
@keyframes hero-spin { to { transform: translate(-50%, -50%) rotate(360deg) } }
@keyframes hero-wave { 0%, 100% { transform: translateY(-4px) rotate(-1deg) } 50% { transform: translateY(4px) rotate(1deg) } }
@keyframes hero-shine { 0%, 60% { left: -30% } 100% { left: 130% } }
@keyframes hero-bob { 0%, 100% { transform: perspective(300px) rotateY(-22deg) rotateX(10deg) translateY(0) } 50% { transform: perspective(300px) rotateY(22deg) rotateX(-6deg) translateY(-4px) } }
.hero-track { animation: hero-marquee 32s linear infinite; will-change: transform; }
.hero-reverse { animation-direction: reverse; animation-duration: 38s; }
.hero-wave { animation: hero-wave 3.6s ease-in-out infinite; }
.hero-shine { left: -30%; transform: skewX(-20deg); animation: hero-shine 4s ease-in-out infinite; }
.hero-beam { animation: hero-spin 6s linear infinite; will-change: transform; }
.hero-3d { background: linear-gradient(145deg, color-mix(in srgb, var(--c) 60%, white), var(--c) 55%, color-mix(in srgb, var(--c) 70%, black)); box-shadow: 0 5px 0 color-mix(in srgb, var(--c) 55%, black), 0 12px 18px -4px var(--c), inset 0 2px 2px rgba(255,255,255,.55), inset 0 -3px 4px rgba(0,0,0,.25); animation: hero-bob 3.2s ease-in-out infinite; }
.hero-3d svg { filter: drop-shadow(0 2px 1px rgba(0,0,0,.4)); }
.hero-paused, .hero-paused * { animation-play-state: paused !important; }
@media (hover: hover) { .hero-marquee:hover .hero-track { animation-play-state: paused; } }
#home :is(a, button):focus-visible { outline: 3px solid #4F46E5; outline-offset: 3px; }
#home :is(a, button) { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
@media (max-width: 639px) { .hero-wave, .hero-shine, .hero-track .hero-3d { animation: none; } .hero-shine { display: none; } }
@media (prefers-reduced-motion: reduce) { .hero-track, .hero-beam, .hero-3d, .hero-wave, .hero-shine { animation: none; } }
`

// memo + its own visibility check: the carousel never re-renders with the classroom
const Marquee = memo(function Marquee() {
  const ref = useRef(null)
  const visible = useInView(ref)
  return (
    <div ref={ref} aria-hidden className={`hero-marquee relative overflow-hidden border-y border-[#4F46E5]/15 bg-gradient-to-r from-[#EEF1FF] via-white to-[#FFF1E9] text-[#0F1535] ${visible ? '' : 'hero-paused'}`}>
      <div className="space-y-1 py-3 sm:space-y-2 sm:py-5 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <Row items={subjects} />
        <Row items={reversedSubjects} reverse />
      </div>
    </div>
  )
})

function Row({ items, reverse }) {
  return (
    <div className={`hero-track flex w-max py-2 ${reverse ? 'hero-reverse' : ''}`}>
      {[...items, ...items, ...items, ...items].map(([name, Icon, color], i) => (
        <div key={i} className="hero-wave mr-3 sm:mr-4" style={{ animationDelay: `${(i % 8) * -0.45}s` }}>
          <div className="group relative flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-full border-2 bg-white py-1.5 pl-1.5 pr-4 text-xs font-bold transition-transform duration-300 [@media(hover:hover)]:hover:scale-110 sm:gap-3 sm:pr-6 sm:text-base"
            style={{ borderColor: `${color}40`, boxShadow: `0 10px 22px -10px ${color}`, background: `linear-gradient(135deg, #fff 45%, ${color}1f)` }}>
            <span className="hero-shine pointer-events-none absolute inset-y-0 w-8 bg-white/80 blur-sm" style={{ animationDelay: `${(i % 8) * 0.4}s` }} />
            <span className="hero-3d grid h-9 w-9 place-items-center rounded-full text-white sm:h-11 sm:w-11" style={{ '--c': color, animationDelay: `${(i % 8) * -0.4}s` }}>
              <Icon size={20} strokeWidth={2.4} className="transition-transform duration-500 group-hover:rotate-[360deg]" />
            </span>
            <span className="relative">Teach {name}</span>
            <Sparkles size={14} className="relative" style={{ color }} />
          </div>
        </div>
      ))}
    </div>
  )
}

// The clock and chat keep their own state, so their ticks don't re-render the whole hero
function Clock() {
  const [sec, setSec] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setSec(s => s + 1), 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <span aria-hidden className="font-normal tabular-nums text-slate-500">
      {String(Math.floor(sec / 60)).padStart(2, '0')}:{String(sec % 60).padStart(2, '0')}
    </span>
  )
}

function Chat({ run }) {
  const [msg, setMsg] = useState(0)
  useEffect(() => {
    if (!run) return
    const id = setInterval(() => setMsg(m => (m + 1) % chat.length), 3000)
    return () => clearInterval(id)
  }, [run])
  return (
    <div aria-hidden className="mt-2 flex min-h-9 items-center">
      <AnimatePresence mode="wait">
        <motion.p key={msg} initial={{ opacity: 0, y: 12, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12 }}
          className="rounded-2xl rounded-bl-sm bg-[#0F1535] px-4 py-2 text-xs font-semibold text-white">
          {chat[msg]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

export default function Hero() {
  const still = useReducedMotion()
  const roomRef = useRef(null)
  const inView = useInView(roomRef)
  const run = inView && !still
  const [current, setCurrent] = useState(0)
  const [mic, setMic] = useState(true)
  const [cam, setCam] = useState(true)
  const [hands, setHands] = useState([])

  // next lesson after LESSON_SECONDS, only while the classroom is on screen
  useEffect(() => {
    if (!run) return
    const id = setTimeout(() => setCurrent(c => (c + 1) % lessons.length), LESSON_SECONDS * 1000)
    return () => clearTimeout(id)
  }, [current, run])

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const spring = { stiffness: 110, damping: 18 }
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), spring)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), spring)
  const glareX = useTransform(mx, [-0.5, 0.5], [0, 100])
  const glareY = useTransform(my, [-0.5, 0.5], [0, 100])
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,.18), transparent 55%)`
  const tilt = e => {
    if (still || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => { mx.set(0); my.set(0) }

  const loop = (animate, duration, ease = 'easeInOut') =>
    still ? {} : { animate, transition: { duration, repeat: Infinity, ease } }
  const rise = delay => ({
    initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.6, ease: 'easeOut' },
  })

  const lesson = lessons[current]
  const raiseHand = () => setHands(h => [...h.slice(-5), { id: Date.now() + Math.random(), x: 20 + Math.random() * 60 }])
  const controls = [
    { label: mic ? 'Mute microphone' : 'Unmute microphone', Icon: mic ? Mic : MicOff, on: !mic, act: () => setMic(m => !m) },
    { label: cam ? 'Turn camera off' : 'Turn camera on', Icon: cam ? Video : VideoOff, on: !cam, act: () => setCam(c => !c) },
    { label: 'Next lesson', Icon: MonitorUp, act: () => setCurrent(c => (c + 1) % lessons.length) },
    { label: 'Raise hand', Icon: Hand, act: raiseHand },
  ]

  return (
    <MotionConfig reducedMotion="user">
      <style>{css}</style>
      <section id="home" className="relative isolate flex flex-col overflow-hidden bg-gradient-to-b from-[#EEF1FF] via-white to-white text-[#0F1535] lg:min-h-[100svh]">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <motion.div className="absolute -left-32 -top-24 h-80 w-80 rounded-full bg-[#4F46E5]/25 blur-3xl will-change-transform sm:h-[30rem] sm:w-[30rem]" {...loop({ x: [0, 100, 0], y: [0, 60, 0] }, 14)} />
          <motion.div className="absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-[#FF8A3D]/25 blur-3xl will-change-transform" {...loop({ x: [0, -80, 0], y: [0, -50, 0] }, 12)} />
          <div className="absolute inset-0 [background-image:linear-gradient(rgba(79,70,229,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(79,70,229,.08)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
        </div>

        <div className="mx-auto grid w-full max-w-7xl flex-1 content-center items-center gap-6 px-4 pb-8 pt-28 sm:gap-8 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div className="min-w-0 text-center lg:text-left">
            <motion.div {...rise(0)} className="relative mb-6 inline-block max-w-full" whileHover={{ y: -3, scale: 1.03 }}>
              <div aria-hidden className="absolute inset-x-6 -bottom-2 h-5 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#FF6B2C] opacity-40 blur-xl" />
              <div className="relative overflow-hidden rounded-full p-[2px] shadow-lg shadow-[#4F46E5]/30">
                <span aria-hidden className="hero-beam absolute left-1/2 top-1/2 aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(#c7d2fe,#c7d2fe_50%,#818CF8_68%,#4F46E5_80%,#FF8A3D_92%,#c7d2fe)]" />
                <p className="relative flex items-center gap-2 rounded-full bg-gradient-to-b from-white to-[#EEF1FF] py-1 pl-1 pr-3 text-[0.65rem] font-semibold text-[#0F1535] shadow-[inset_0_1px_1px_#fff] min-[360px]:text-[0.72rem] sm:gap-3 sm:pr-5 sm:text-sm">
                  <span aria-hidden className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#FFB37A] to-[#FF6B2C] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,.5)] sm:h-7 sm:w-7">
                    <motion.span className="grid place-items-center" {...loop({ rotate: [0, 15, -15, 0], scale: [1, 1.15, 1] }, 3)}>
                      <Sparkles size={14} />
                    </motion.span>
                  </span>
                  <motion.span className="bg-[linear-gradient(110deg,#0F1535_40%,#FF6B2C_50%,#0F1535_60%)] bg-[length:250%_100%] bg-clip-text text-transparent" {...loop({ backgroundPosition: ['100% 0%', '0% 0%'] }, 3.5, 'linear')}>
                    Empowering the Next Generation of Educators
                  </motion.span>
                </p>
              </div>
            </motion.div>

            <h1 className="text-[clamp(1.4rem,7.6vw,3rem)] font-extrabold leading-[1.18] tracking-tight lg:text-[clamp(2.2rem,3.8vw,2.6rem)] xl:text-[3.35rem]">
              {lines.map((line, i) => (
                <motion.span key={line} className="block whitespace-nowrap" {...rise(0.1 + i * 0.15)}>
                  {i < 2 ? line : (
                    <span className="relative inline-block">
                      <motion.span className="inline-block bg-gradient-to-r from-[#4F46E5] via-[#FF6B2C] to-[#4F46E5] bg-[length:200%_auto] bg-clip-text pb-2 text-transparent"
                        {...loop({ backgroundPosition: ['0% 50%', '200% 50%'] }, 5, 'linear')}>
                        {line}
                      </motion.span>
                      <svg aria-hidden viewBox="0 0 300 16" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-3 w-full">
                        <motion.path d="M4 11 Q80 2 160 8 T296 6" fill="none" stroke="#FF6B2C" strokeWidth="4" strokeLinecap="round"
                          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1, duration: 0.8 }} />
                      </svg>
                    </span>
                  )}{' '}
                </motion.span>
              ))}
            </h1>

            <motion.p {...rise(0.55)} className="mx-auto mt-5 max-w-xl text-[0.95rem] font-medium leading-8 text-slate-700 sm:text-lg sm:leading-9 lg:mx-0 lg:text-lg xl:text-xl">
              Turn your passion for teaching into opportunity. Launch your own online teaching platform with{' '}
              <mark className={hl}>zero investment</mark> and <mark className={hl}>free marketing support</mark>. Reach more students, share your expertise, and grow your teaching career.{' '}
              <span className="font-extrabold text-[#4F46E5]">Take the first step towards your online teaching journey today.</span>
            </motion.p>

            <motion.div {...rise(0.75)} className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <motion.a href={config.teachUrl} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}
                className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#FF6B2C] to-[#FF8A3D] px-6 py-3.5 text-lg font-extrabold text-white shadow-[inset_0_2px_2px_rgba(255,255,255,.45),0_12px_24px_-6px_rgba(255,107,44,.6)] sm:px-7 sm:py-4">
                Start Teaching for Free
                <ArrowRight size={20} strokeWidth={2.75} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </motion.a>
              <motion.a href={config.homeUrl} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3.5 text-lg font-extrabold transition-colors hover:border-[#4F46E5] hover:text-[#4F46E5] sm:px-7 sm:py-4">
                How It Works
              </motion.a>
            </motion.div>

            <ul className="mt-6 grid grid-cols-2 gap-2 text-left text-[0.8rem] font-bold sm:gap-3 sm:text-sm">
              {perks.map(([x, Icon, color, move], i) => (
                <motion.li key={x} {...rise(0.85 + i * 0.1)} whileHover={{ y: -3 }}
                  className="flex min-w-0 flex-col items-center justify-start gap-1.5 rounded-2xl border border-white bg-gradient-to-br from-white to-white/60 px-2 py-3 text-center leading-snug shadow-md shadow-[#4F46E5]/10 backdrop-blur sm:flex-row sm:gap-2 sm:p-3 sm:text-left">
                  <span className="hero-3d mb-1 grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white" style={{ '--c': color, animationDelay: `${i * -0.8}s` }}>
                    <motion.span className="grid place-items-center" {...(still ? {} : { animate: move, transition: { duration: 1.6, delay: i * 0.4, repeat: Infinity, repeatDelay: 1.8 } })}>
                      <Icon size={18} strokeWidth={2.5} aria-hidden />
                    </motion.span>
                  </span>
                  {x}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* live classroom */}
          <motion.div ref={roomRef} initial={{ opacity: 0, scale: 0.9, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: 'spring', stiffness: 80, damping: 15, delay: 0.3 }}
            className={`relative mx-auto w-full min-w-0 max-w-md py-2 [perspective:1100px] min-[400px]:py-12 sm:py-9 lg:max-w-lg ${inView ? '' : 'hero-paused'}`} onPointerMove={tilt} onPointerLeave={reset}>
            <motion.div aria-hidden className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#4F46E5] to-[#FF8A3D] opacity-30 blur-3xl" {...loop({ opacity: [0.2, 0.45, 0.2], scale: [0.95, 1.08, 0.95] }, 5)} />

            <motion.div aria-hidden className="absolute right-1 top-0 z-10 hidden items-center gap-2 rounded-2xl border border-white bg-white/90 px-3 py-2 text-xs font-bold shadow-xl backdrop-blur min-[400px]:flex" {...loop({ y: [0, -8, 0] }, 3.5)}>
              <span className="flex -space-x-2">
                {students.map(([letter, color]) => (
                  <span key={letter} className="grid h-6 w-6 place-items-center rounded-full border-2 border-white text-[0.6rem] text-white" style={{ background: color }}>{letter}</span>
                ))}
              </span>
              <Users size={14} className="text-[#4F46E5]" /> Student joined
            </motion.div>
            <motion.div aria-hidden className="absolute bottom-0 left-2 z-10 hidden items-center gap-2 rounded-2xl bg-white px-3 py-2.5 text-xs font-bold shadow-xl min-[400px]:flex" {...loop({ y: [0, 8, 0] }, 4)}>
              <Megaphone size={16} className="text-[#FF6B2C]" /> Free marketing support
            </motion.div>

            {/* rotating light border, gently floating */}
            <motion.div {...loop({ y: [0, -10, 0] }, 5)}>
              <motion.div style={{ rotateX, rotateY }} className="relative overflow-hidden rounded-[2rem] p-[2px] shadow-2xl shadow-[#4F46E5]/40">
                <div aria-hidden className="hero-beam absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,#e0e7ff,#4F46E5,#e0e7ff_35%,#e0e7ff_55%,#FF8A3D,#e0e7ff_85%)]" />
                <div className="relative rounded-[calc(2rem-2px)] bg-gradient-to-br from-white via-[#F4F5FF] to-[#FFF1E9] p-2.5 text-[#0F1535] sm:p-3">
                  <motion.div aria-hidden style={{ background: glare }} className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]" />
                  <div className="flex items-center justify-between px-2 py-2 text-sm">
                    <span className="flex items-center gap-2 font-bold">
                      <motion.span aria-hidden className="h-2.5 w-2.5 rounded-full bg-red-500" {...loop({ boxShadow: ['0 0 0 0 rgba(239,68,68,.7)', '0 0 0 8px rgba(239,68,68,0)'] }, 1.4)} />
                      Live class
                      <Clock />
                    </span>
                    <span aria-hidden className="flex h-4 items-end gap-1">
                      {[0, 1, 2, 3, 4, 5, 6].map(i => (
                        <motion.i key={i} className="h-full w-1 origin-bottom rounded bg-[#FF8A3D]"
                          animate={{ scaleY: mic && !still ? [0.3, 1, 0.45, 0.8, 0.3] : 0.2 }}
                          transition={mic && !still ? { duration: 0.8 + (i % 4) * 0.2, repeat: Infinity, delay: i * 0.07 } : { duration: 0.2 }} />
                      ))}
                    </span>
                  </div>

                  <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white to-[#EEF1FF] p-3 text-[#0F1535] sm:p-5">
                    <div className="flex flex-wrap gap-1.5">
                      {lessons.map((l, i) => (
                        <button key={l.tab} type="button" onClick={() => setCurrent(i)} aria-pressed={current === i}
                          className={`relative min-h-10 flex-1 overflow-hidden rounded-full px-3 py-1.5 text-sm font-bold sm:flex-none sm:px-4 ${current === i ? 'text-white' : 'text-slate-500'}`}>
                          {current === i && <motion.span layoutId="lesson-pill" className="absolute inset-0 rounded-full bg-[#4F46E5]" />}
                          {current === i && run && (
                            <motion.span aria-hidden className="absolute bottom-0 left-0 h-1 w-full origin-left bg-[#FF8A3D]"
                              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: LESSON_SECONDS, ease: 'linear' }} />
                          )}
                          <span className="relative">{l.tab}</span>
                        </button>
                      ))}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div key={lesson.tab} initial={{ opacity: 0, rotateY: 35, x: 30 }} animate={{ opacity: 1, rotateY: 0, x: 0 }} exit={{ opacity: 0, rotateY: -35, x: -30 }} transition={{ duration: 0.35 }}>
                        <p className="mt-3 text-sm font-bold sm:text-base">{lesson.title}</p>
                        <svg viewBox="0 0 320 125" className="w-full overflow-visible" role="img" aria-label={`Whiteboard drawing: ${lesson.title}`}>
                          <defs>
                            <linearGradient id="hero-ink" gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="300" y2="0">
                              <stop stopColor="#4F46E5" /><stop offset=".55" stopColor="#A855F7" /><stop offset="1" stopColor="#FF6B2C" />
                            </linearGradient>
                          </defs>
                          <motion.path d={lesson.d} fill="none" stroke="url(#hero-ink)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
                            style={{ filter: 'drop-shadow(0 6px 6px rgba(79,70,229,.35))' }}
                            initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2 }} />
                          {!still && (
                            <g>
                              <animateMotion path={lesson.d} dur="2.2s" begin="0.35s" repeatCount="indefinite" />
                              <circle r="11" fill="#FF8A3D" opacity=".25"><animate attributeName="r" values="7;14;7" dur="0.9s" repeatCount="indefinite" /></circle>
                              <circle r="5" fill="#FF6B2C" stroke="#fff" strokeWidth="2" />
                            </g>
                          )}
                        </svg>
                        <motion.p initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: still ? 0 : 1.6, type: 'spring' }}
                          className="text-center text-lg font-extrabold text-[#FF6B2C] sm:text-xl">{lesson.note}</motion.p>
                      </motion.div>
                    </AnimatePresence>

                    <Chat run={run} />

                    {!still && ['👏', '❤️', '⭐', '👍'].map((e, i) => (
                      <motion.span key={e} aria-hidden className="pointer-events-none absolute bottom-3 text-lg" style={{ right: `${6 + (i % 2) * 9}%` }}
                        animate={{ y: [0, -130], x: [0, i % 2 ? 14 : -14, 0], opacity: [0, 1, 0], scale: [0.5, 1.2, 0.9] }}
                        transition={{ duration: 2.8, delay: i * 1.3, repeat: Infinity, repeatDelay: 2.4, ease: 'easeOut' }}>
                        {e}
                      </motion.span>
                    ))}

                    {!cam && <div className="absolute right-3 top-3 rounded-full bg-[#0F1535] px-3 py-1 text-[0.65rem] font-bold text-white">Camera off</div>}
                  </div>

                  {!still && hands.map(h => (
                    <motion.span key={h.id} aria-hidden className="pointer-events-none absolute bottom-16 z-20 text-3xl" style={{ left: `${h.x}%` }}
                      initial={{ opacity: 1, y: 0, scale: 0.5 }} animate={{ opacity: 0, y: -180, scale: 1.4, rotate: [0, -20, 20, 0] }} transition={{ duration: 1.6 }}
                      onAnimationComplete={() => setHands(list => list.filter(i => i.id !== h.id))}>
                      ✋
                    </motion.span>
                  ))}

                  <div className="relative z-20 flex justify-center gap-2 py-2.5 min-[360px]:gap-3">
                    {controls.map(({ label, Icon, on, act }, i) => (
                      <motion.button key={i} type="button" onClick={act} aria-label={label} title={label} whileHover={{ y: -4, scale: 1.1 }} whileTap={{ scale: 0.85 }}
                        className={`grid h-11 w-11 place-items-center rounded-full ${on ? 'bg-red-500 text-white' : 'bg-white text-[#4F46E5] shadow-md shadow-[#4F46E5]/20 [@media(hover:hover)]:hover:bg-[#4F46E5] [@media(hover:hover)]:hover:text-white'}`}>
                        <Icon size={18} />
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <Marquee />
      </section>
    </MotionConfig>
  )
}
