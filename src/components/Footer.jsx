import { motion, MotionConfig } from 'framer-motion'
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
const platformLinks = [
  ['Explore Leteski', config.homeUrl],
  ['Explore Categories', config.categoriesUrl],
  ['Start Learning Today', config.learnUrl],
  ['Become a Teacher', config.teachUrl],
  ['Join Leteski Today', config.signupUrl],
]
const socialLinks = Object.entries(config.social).filter(([, url]) => url)
const css = `
@keyframes foot-wave { to { transform: translateX(-50%) } }
@keyframes foot-flow { to { background-position: 200% 0 } }
.foot-wave { animation: foot-wave 12s linear infinite; }
.foot-wave.slow { animation-duration: 20s; animation-direction: reverse; }
.foot-flow { background-size: 200% 100%; animation: foot-flow 5s linear infinite; }
#footer a:focus-visible { outline: 3px solid #FF8A3D; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .foot-wave, .foot-flow { animation: none; } }
`

// two identical halves, so sliding by 50% loops without a jump
const wave = 'M0 40 Q150 0 300 40 T600 40 T900 40 T1200 40 T1500 40 T1800 40 T2100 40 T2400 40 V80 H0 Z'
const gradient = 'foot-flow bg-gradient-to-r from-[#818CF8] via-[#FF8A3D] to-[#818CF8] bg-clip-text text-transparent'

const LinkList = ({ links }) => (
  <ul>
    {links.map(([label, url]) => url && (
      <li key={label}>
        <a href={url} className="group inline-flex items-center gap-2 py-2 text-white/80 transition-all duration-300 hover:translate-x-1 hover:text-white">
          <span aria-hidden className="h-0.5 w-0 shrink-0 rounded-full bg-[#FF8A3D] transition-all duration-300 group-hover:w-4" />
          {label}
        </a>
      </li>
    ))}
  </ul>
)

const Column = ({ i, title, children, className = '' }) => (
  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: i * 0.12 }}
    className={`min-w-0 ${className}`}>
    {title && <h2 className="mb-3 text-base font-extrabold text-[#FFB37A]">{title}</h2>}
    {children}
  </motion.div>
)

export default function Footer() {
  return (
    <MotionConfig reducedMotion="user">
      <style>{css}</style>
      <footer id="footer" className="relative overflow-hidden bg-[#0F1535] pb-28 text-white md:pb-10">
        {/* moving waves */}
        <div aria-hidden className="relative h-14 overflow-hidden bg-white sm:h-20">
          <svg viewBox="0 0 2400 80" preserveAspectRatio="none" className="foot-wave slow absolute bottom-0 left-0 h-full w-[200%] fill-[#818CF8]/50"><path d={wave} transform="translate(0 -12)" /></svg>
          <svg viewBox="0 0 2400 80" preserveAspectRatio="none" className="foot-wave absolute -bottom-px left-0 h-full w-[200%] fill-[#0F1535]"><path d={wave} /></svg>
        </div>

        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="pt-6 text-center text-[clamp(1.5rem,6vw,2.75rem)] font-extrabold leading-snug">
            <span className="block">Empowering Educators. Connecting Learners.</span>
            <span className={`block ${gradient}`}>Creating Opportunities.</span>
          </p>

          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-9 border-t border-white/15 pt-10 text-sm lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
            <Column i={0} className="col-span-2 lg:col-span-1">
              <Brand />
              <p className="mt-3 max-w-sm leading-7 text-white/70">Helping passionate educators establish their online teaching presence and share their knowledge with the world.</p>
              <p className="mt-4 break-words text-white/80">Email: <a className="hover:underline" href={`mailto:${config.email}`}>{config.email}</a></p>
              <p className="mt-1 break-words text-white/80">Phone: <a className="hover:underline" href={`tel:${config.phone}`}>{config.phone}</a></p>
            </Column>

            <Column i={1} title="Quick Links">
              <LinkList links={quickLinks} />
            </Column>

            <Column i={2} title="Learn & Teach">
              <LinkList links={platformLinks} />
            </Column>

            <Column i={3} title="Legal" className="col-span-2 lg:col-span-1">
              <LinkList links={Object.entries(config.legal)} />
              {socialLinks.length > 0 && (
                <>
                  <h2 className="mb-3 mt-4 text-base font-extrabold text-[#FFB37A]">Social Media</h2>
                  <LinkList links={socialLinks} />
                </>
              )}
            </Column>
          </div>

          {/* large brand name */}
          <p aria-hidden className={`mt-10 break-words text-center text-[clamp(2.25rem,11vw,7rem)] font-black leading-tight ${gradient}`}>{config.brand}</p>
          <p className="mt-4 border-t border-white/15 pt-6 text-center text-sm text-white/60">© 2027 {config.brand}. All Rights Reserved.</p>
        </div>
      </footer>
    </MotionConfig>
  )
}
