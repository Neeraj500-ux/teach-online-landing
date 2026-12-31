import { useRef } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { ArrowRight, ArrowUp, CheckCheck, Mail, MessageCircle, Phone } from 'lucide-react'
import Brand from './Brand'
import { config } from '../config'

const quickLinks = [
  ['Home', '#home'],
  ['About Us', config.aboutUrl],
  ['Benefits', '#benefits'],
  ['How It Works', config.homeUrl],
  ['FAQs', '#faq'],
  ['Contact Us', config.contactUrl],
]
const learningLinks = [
  ['Explore Categories', config.categoriesUrl],
  ['Start Learning Today', config.learnUrl],
  ['Become a Teacher', config.teachUrl],
]

const socialIcons = {
  Instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  Facebook: <path d="M14 22v-9h3l.5-3.5H14V7.2c0-1 .4-1.7 1.8-1.7H18V2.3c-.6-.1-1.7-.3-3.1-.3C11.7 2 10 4 10 7v2.5H7V13h3v9z" />,
  LinkedIn: (
    <>
      <circle cx="5" cy="4.5" r="2" />
      <path d="M3 9h4v13H3zM10.5 9h3.8v1.8a4.4 4.4 0 0 1 3.9-2c3.2 0 4.3 2.1 4.3 5.4V22h-4v-7c0-1.7-.4-2.9-2-2.9s-2 1.3-2 2.9v7h-4z" />
    </>
  ),
  YouTube: (
    <>
      <path d="M3 6c2-1.6 16-1.6 18 0 1.6 1.3 1.6 10.7 0 12-2 1.6-16 1.6-18 0C1.4 16.7 1.4 7.3 3 6Z" />
      <path d="m10 9 5 3-5 3z" />
    </>
  ),
}

const styles = `
  .ft-flow { background-size: 200% auto; animation: ft-flow 5s linear infinite; }
  .ft .footer-panel, .ft .footer-banner { background: transparent !important; }
  .ft .footer-panel::before, .ft .footer-panel::after,
  .ft .footer-banner::before, .ft .footer-banner::after { background: none !important; }
  .ft-wave { width: 200%; animation: ft-wave 9s linear infinite; }
  @keyframes ft-wave { to { transform: translateX(-50%); } }
  .ft .footer-links a {
    background: linear-gradient(90deg, #FF8A3D, #818CF8) left bottom / 0 2px no-repeat;
    padding-bottom: 2px; transition: background-size .35s ease, color .25s ease;
  }
  .ft .footer-links a:hover, .ft .footer-links a:focus-visible { background-size: 100% 2px; color: #fff; }
  .ft a:focus-visible { outline: 2px solid #FFB37A; outline-offset: 4px; }
  .ft-spot {
    opacity: 0; transition: opacity .4s ease;
    -webkit-mask-image: radial-gradient(220px circle at var(--x) var(--y), #000, transparent);
    mask-image: radial-gradient(220px circle at var(--x) var(--y), #000, transparent);
  }
  .ft:hover .ft-spot { opacity: .8; }
  @keyframes ft-flow { to { background-position: -200% 0; } }
  @media (prefers-reduced-motion: reduce) { .ft-flow, .ft-wave { animation: none; } }
`

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.06 } },
}
const item = { hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }

function SocialLinks() {
  return (
    <nav aria-label="Social Media" className="mt-6 flex gap-3">
      {Object.entries(socialIcons).map(([name, icon]) => config.social[name] && (
        <motion.a key={name} href={config.social[name]} aria-label={name} title={name}
          whileHover={{ y: -6, rotate: -8, scale: 1.1 }} whileTap={{ scale: 0.9 }}
          className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-white/80 transition-colors hover:border-transparent hover:bg-gradient-to-br hover:from-[#FF8A3D] hover:to-[#818CF8] hover:text-white">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {icon}
          </svg>
        </motion.a>
      ))}
    </nav>
  )
}

function LinkGroup({ title, links }) {
  return (
    <div>
      <h2>{title}</h2>
      <ul className="footer-links">
        {links.map(([label, url]) => url && (
          <motion.li key={label} variants={item}>
            <motion.span className="inline-block" whileHover={{ x: 6 }}>
              <a href={url}>{label}</a>
            </motion.span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

function Column({ children, className = '' }) {
  return (
    <motion.div variants={rise} initial="hidden" whileInView="show"
      viewport={{ once: true, amount: 0.2 }} className={`min-w-0 ${className}`}>
      {children}
    </motion.div>
  )
}

const floaters = [
  ['left-[22%] top-[29%]', CheckCheck],
  ['left-[40%] top-[78%] opacity-30', MessageCircle],
  ['left-[58%] top-[7%]', CheckCheck],
  ['left-[76%] top-1/2', MessageCircle],
  ['bottom-0 right-[6%]', CheckCheck],
]

function BrandText({ fill, className }) {
  return (
    <svg className={`h-full w-full font-extrabold ${className}`} viewBox="0 0 1354 222">
      <text x="677" y="213" textAnchor="middle" textLength="1160" lengthAdjust="spacingAndGlyphs"
        fontSize="244" letterSpacing="-8" fill={fill}>{config.brand}</text>
    </svg>
  )
}

function FooterBanner({ bannerRef }) {
  return (
    <div ref={bannerRef} aria-hidden="true" className="footer-banner">
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="footer-fade" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="white" stopOpacity=".18" />
            <stop offset="1" stopColor="#e3caff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="footer-glow" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#FF8A3D" />
            <stop offset="1" stopColor="#818CF8" />
          </linearGradient>
        </defs>
      </svg>
      <BrandText fill="url(#footer-fade)" className="" />
      <BrandText fill="url(#footer-glow)" className="ft-spot absolute inset-0" />
      {floaters.map(([position, Icon], i) => (
        <span key={position} className={position}>
          <motion.i className="block" animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}>
            <Icon />
          </motion.i>
        </span>
      ))}
    </div>
  )
}

const wavePath = 'M0 15C180 15 180 55 360 55S540 15 720 15S900 55 1080 55S1260 15 1440 15S1620 55 1800 55S1980 15 2160 15S2340 55 2520 55S2700 15 2880 15V72H0Z'

function Wave() {
  return (
    <div aria-hidden="true" className="h-[60px] overflow-hidden bg-white">
      <svg className="ft-wave block h-full" viewBox="0 0 2880 70" preserveAspectRatio="none">
        <path d={wavePath} fill="#C1C6FC" transform="translate(0 -12)" />
        <path d={wavePath} fill="#0E1535" />
      </svg>
    </div>
  )
}

export default function Footer() {
  const bannerRef = useRef(null)

  const moveSpot = (e) => {
    const banner = bannerRef.current
    const box = banner.getBoundingClientRect()
    banner.style.setProperty('--x', `${e.clientX - box.left}px`)
    banner.style.setProperty('--y', `${e.clientY - box.top}px`)
  }

  return (
    <MotionConfig reducedMotion="user">
      <footer id="footer" onPointerMove={moveSpot}
        className="ft relative isolate overflow-hidden bg-[#0E1535] pb-24 text-white md:pb-0">
        <style>{styles}</style>
        <Wave />
        {[['-left-32 top-0 bg-[#818CF8]/25', 60], ['-right-32 top-1/3 bg-[#FF8A3D]/20', -60]].map(([pos, x]) => (
          <motion.div key={pos} aria-hidden="true"
            className={`pointer-events-none absolute -z-10 h-80 w-80 rounded-full blur-[100px] ${pos}`}
            animate={{ x: [0, x, 0], y: [0, 40, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }} />
        ))}

        <div className="footer-panel">
          <div className="footer-columns">
            <Column className="footer-profile col-span-2 md:col-span-1">
              <Brand />
              <p className="footer-slogan">
                Empowering Educators. Connecting Learners.{' '}
                <span className="ft-flow block bg-gradient-to-r from-[#818CF8] via-[#FF8A3D] to-[#818CF8] bg-clip-text text-transparent">Creating Opportunities.</span>
              </p>
              <p className="max-w-[19rem] leading-[1.8] text-white/70">
                Helping passionate educators establish their online teaching presence and share their knowledge with the world.
              </p>
              <SocialLinks />
            </Column>

            <Column>
              <LinkGroup title="Quick Links" links={quickLinks} />
            </Column>

            <Column className="space-y-5">
              <LinkGroup title="Legal" links={Object.entries(config.legal)} />
              <LinkGroup title="Learn & Teach" links={learningLinks} />
            </Column>

            <Column className="col-span-2 md:col-span-1">
              <h2>Contact Us</h2>
              <address className="footer-links space-y-3 not-italic">
                <p className="flex items-center gap-2 break-all"><Mail size={16} className="shrink-0 text-[#FFB37A]" /><a href={`mailto:${config.email}`}>{config.email}</a></p>
                <p className="flex items-center gap-2"><Phone size={16} className="shrink-0 text-[#FFB37A]" /><a href={`tel:${config.phone}`}>{config.phone}</a></p>
                <a href={config.homeUrl}>Explore Leteski</a>
              </address>
              <motion.a href={config.signupUrl} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF8A3D] to-[#818CF8] px-6 py-3 text-sm font-semibold text-[#0E1535] shadow-lg shadow-[#FF8A3D]/25">
                Join Leteski Today
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </motion.a>
            </Column>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 border-t border-white/15 px-5 py-8 text-[13px] tracking-wide text-white/60">
            <p>© 2027 {config.brand}. All Rights Reserved.</p>
            <motion.a href="#home" aria-label="Back to top" whileHover={{ y: -4 }}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white hover:border-[#FFB37A]">
              <ArrowUp size={16} />
            </motion.a>
          </div>
        </div>
        <FooterBanner bannerRef={bannerRef} />
      </footer>
    </MotionConfig>
  )
}