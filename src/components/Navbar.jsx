import { useEffect, useRef, useState } from 'react'
import {
  motion, AnimatePresence, MotionConfig, useScroll, useSpring,
  useMotionValue, useMotionValueEvent, useReducedMotion,
} from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import Brand from './Brand'
import { config } from '../config'

const links = [
  ['home', 'Home', '#home'],
  ['how', 'How It Works', config.homeUrl],
  ['register', 'Register', '#register'],
]
const cta = 'group relative isolate inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-r from-[#FF6B2C] to-[#FF8A3D] font-bold text-white shadow-lg shadow-[#FF6B2C]/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]'
const spring = { type: 'spring', stiffness: 380, damping: 30 }

function Shine() {
  if (useReducedMotion()) return null
  return (
    <motion.span aria-hidden
      className="absolute inset-y-0 left-0 -z-10 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent"
      initial={{ x: '-150%' }} animate={{ x: '450%' }}
      transition={{ duration: 0.9, repeat: Infinity, repeatDelay: 2.8, ease: 'easeInOut' }} />
  )
}

// Button leans towards the mouse pointer
function MagneticCta() {
  const still = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 200, damping: 14 })
  const y = useSpring(my, { stiffness: 200, damping: 14 })

  const move = (e) => {
    if (still || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left - r.width / 2) * 0.25)
    my.set((e.clientY - r.top - r.height / 2) * 0.35)
  }
  const reset = () => { mx.set(0); my.set(0) }

  return (
    <div onPointerMove={move} onPointerLeave={reset}>
      <motion.a href={config.teachUrl} style={{ x, y }} whileTap={{ scale: 0.95 }}
        className={`${cta} whitespace-nowrap px-4 py-2.5 sm:px-5`}>
        <Shine />
        <span className="sm:hidden">Teach</span>
        <span className="hidden sm:inline">Become a Teacher</span>
        <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:rotate-45" />
      </motion.a>
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [show, setShow] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [active, setActive] = useState('home')
  const [hovered, setHovered] = useState(null)
  const lastY = useRef(0)
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })

  const update = (y) => {
    setScrolled(y > 20)
    const r = document.getElementById('register')?.getBoundingClientRect()
    setShow(y > 500 && !!r && (r.top > window.innerHeight || r.bottom < 0))
    let current = 'home'
    links.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id
    })
    setActive(current)
  }

  // Hide on scroll down, bring back on scroll up
  useMotionValueEvent(scrollY, 'change', (y) => {
    const diff = y - lastY.current
    if (Math.abs(diff) > 6) {
      setHidden(diff > 0 && y > 400)
      lastY.current = y
    }
    update(y)
  })

  useEffect(() => {
    update(window.scrollY)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const learnerLinks = (
    <>
      {config.loginUrl && <a href={config.loginUrl} className="block px-4 py-2.5 font-bold hover:text-[#4F46E5]">Login</a>}
      <a href={config.learnUrl} className="block rounded-full border border-[#4F46E5]/30 px-4 py-2.5 font-bold text-[#4338CA] transition-colors hover:bg-[#4F46E5]/10">
        Learn New Skills
      </a>
    </>
  )

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          <motion.div aria-hidden onClick={() => setOpen(false)}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-[#0F1535]/40 backdrop-blur-sm lg:hidden" />
        )}
      </AnimatePresence>

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden && !open ? -110 : 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 160, damping: 22 }}
        onFocusCapture={() => setHidden(false)}
        className={`fixed inset-x-0 top-0 z-40 px-3 transition-[padding] duration-300 sm:px-6 ${scrolled ? 'py-2' : 'py-4'}`}>

        {/* Gradient border that turns into a floating capsule on scroll */}
        <div className={`mx-auto rounded-[2rem] bg-gradient-to-r from-[#4F46E5]/40 via-white to-[#FF6B2C]/40 p-[1.5px] transition-all duration-500 ${
          scrolled ? 'max-w-5xl shadow-2xl shadow-[#4F46E5]/20' : 'max-w-7xl shadow-lg shadow-[#4F46E5]/10'}`}>
          <nav className="relative rounded-[calc(2rem-1.5px)] bg-white/90 text-[#0F1535] backdrop-blur-xl">
            <div className="flex h-16 items-center justify-between gap-2 px-3 sm:pl-5">
              <motion.div whileHover={{ scale: 1.04, rotate: -1 }} className="min-w-0 [&_*]:!text-[#0F1535] [&_svg]:!text-[#4F46E5]">
                <Brand />
              </motion.div>

              <ul onMouseLeave={() => setHovered(null)} className="hidden rounded-full bg-slate-100/80 p-1 text-sm font-semibold lg:flex">
                {links.map(([id, label, href]) => (
                  <li key={id} onMouseEnter={() => setHovered(id)}>
                    <a href={href} aria-current={active === id ? 'location' : undefined}
                      className={`relative block whitespace-nowrap rounded-full px-4 py-2 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4F46E5] ${active === id ? 'text-white' : 'hover:text-[#4F46E5]'}`}>
                      {hovered === id && active !== id && (
                        <motion.span layoutId="nav-hover" transition={spring} className="absolute inset-0 rounded-full bg-white shadow" />
                      )}
                      {active === id && (
                        <motion.span layoutId="nav-active" transition={spring} className="absolute inset-0 rounded-full bg-[#4F46E5] shadow-md shadow-[#4F46E5]/40" />
                      )}
                      <span className="relative">{label}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-2 text-sm">
                <div className="hidden items-center sm:flex">{learnerLinks}</div>
                <MagneticCta />
                <motion.button onClick={() => setOpen(!open)} whileTap={{ scale: 0.88 }}
                  aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0F1535] text-white lg:hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span key={open ? 'x' : 'menu'}
                      initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.15 }}>
                      {open ? <X size={20} /> : <Menu size={20} />}
                    </motion.span>
                  </AnimatePresence>
                </motion.button>
              </div>
            </div>

            <AnimatePresence>
              {open && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden lg:hidden">
                  <motion.div initial="hide" animate="show" variants={{ show: { transition: { staggerChildren: 0.07 } } }}
                    className="flex flex-col gap-1 border-t border-slate-100 p-3 font-semibold">
                    {links.map(([id, label, href]) => (
                      <motion.a key={id} href={href} onClick={() => setOpen(false)}
                        variants={{ hide: { x: -24, opacity: 0 }, show: { x: 0, opacity: 1 } }}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3 ${active === id ? 'bg-[#4F46E5] text-white' : 'active:bg-slate-100'}`}>
                        {label}
                        <ArrowUpRight size={18} />
                      </motion.a>
                    ))}
                    <div className="text-center sm:hidden">{learnerLinks}</div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Scroll progress along the bottom edge */}
            <motion.span aria-hidden style={{ scaleX: progress }}
              className="absolute inset-x-8 bottom-0 h-[3px] origin-left rounded-full bg-gradient-to-r from-[#4F46E5] to-[#FF6B2C]" />
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {show && !open && (
          <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={spring}
            className="fixed inset-x-0 bottom-0 z-40 rounded-t-3xl bg-white/95 p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] shadow-2xl md:hidden">
            <a href="#register" className={`${cta} flex w-full py-3.5`}>
              <Shine />
              Register for Free
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
