import { useState } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { config } from '../config'

const fields = [['name','Full Name','Enter your full name','text','name'],['email','Email Address','Enter your email address','email','email'],['mobile','Mobile Number','Enter your mobile number','tel','tel'],['city','City','Enter your city','text','address-level2'],['subject','Subject / Area of Expertise','What would you like to teach?','text','off']]
const selects = [['experience','Teaching Experience',['Fresher','Less than 1 year','1–3 years','3–5 years','More than 5 years']],['online','Do you currently teach online?',['Yes','No','Planning to start']]]
const TOTAL = fields.length + selects.length
const SUCCESS = 'Thank you for registering! Our team will connect with you regarding the next steps in your online teaching journey.'

const input = 'mt-1.5 w-full min-w-0 rounded-xl border-2 border-[#4F46E5]/15 bg-[#F6F7FF] px-4 py-3 text-base font-medium text-[#0F1535] outline-none transition-all duration-300 focus:-translate-y-0.5 focus:border-[#4F46E5] focus:bg-white focus:shadow-lg focus:shadow-[#4F46E5]/20'

const inView = { once: true, amount: 0.2 }
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: inView,
  transition: { duration: 0.55, delay, ease: 'easeOut' },
})

export default function Register() {
  const [status, set] = useState('')
  const [filled, setFilled] = useState(0)
  const still = useReducedMotion()
  const sending = status === 'Sending…'
  const loop = (animate, duration) =>
    still ? {} : { animate, transition: { duration, repeat: Infinity, ease: 'linear' } }

  // counts the required fields that are filled correctly
  const count = (e) =>
    setFilled([...e.currentTarget.elements].filter((el) => el.required && el.validity.valid).length)

  async function submit(e) {
    e.preventDefault()
    const f = e.target
    if (!config.formEndpoint) return set('Registration is not connected yet, so your details were not sent.')
    set('Sending…')
    try {
      const r = await fetch(config.formEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) })
      if (!r.ok) throw 0
      f.reset()
      setFilled(0)
      set(SUCCESS)
    } catch {
      set('Your registration was not sent. Check your connection and try again.')
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section id="register" className="relative isolate overflow-hidden bg-gradient-to-b from-[#EEF1FF] via-white to-[#FFF1E9] px-4 py-14 text-[#0F1535] sm:px-8 sm:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <motion.div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#4F46E5]/25 blur-3xl" {...loop({ x: [0, 90, 0], y: [0, 60, 0] }, 14)} />
          <motion.div className="absolute -right-28 bottom-10 h-80 w-80 rounded-full bg-[#FF8A3D]/25 blur-3xl" {...loop({ x: [0, -80, 0], y: [0, -50, 0] }, 12)} />
        </div>

        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
          <div className="min-w-0 self-start text-center lg:sticky lg:top-28 lg:text-left">
            <motion.p {...rise()} className="mb-4 inline-block rounded-full border border-[#FF6B2C]/30 bg-white px-4 py-1.5 text-sm font-bold text-[#C2410C] shadow-md shadow-[#FF6B2C]/20">
              Take the First Step Today
            </motion.p>
            <h2 className="text-[clamp(1.2rem,6.8vw,2.6rem)] font-extrabold leading-snug tracking-tight lg:text-[clamp(1.8rem,2.9vw,2.3rem)]">
              <motion.span {...rise(0.1)} className="block whitespace-nowrap">Ready to Launch Your</motion.span>
              <motion.span {...rise(0.25)} className="block whitespace-nowrap">
                <motion.span className="bg-gradient-to-r from-[#4F46E5] via-[#FF6B2C] to-[#4F46E5] bg-[length:200%_auto] bg-clip-text text-transparent" {...loop({ backgroundPosition: ['0% 50%', '200% 50%'] }, 5)}>
                  Online Teaching Career?
                </motion.span>
              </motion.span>
            </h2>
            <motion.p {...rise(0.4)} className="mx-auto mt-4 max-w-xl text-base font-medium leading-8 text-slate-700 sm:text-lg lg:mx-0">
              Fill out the registration form, and our team will connect with you to guide you through the next steps.
            </motion.p>
          </div>

          <motion.div {...rise(0.15)} className="min-w-0 rounded-[2rem] bg-gradient-to-br from-[#4F46E5] via-[#c7d2fe] to-[#FF8A3D] p-[2px] shadow-2xl shadow-[#4F46E5]/30">
            <form onSubmit={submit} onChange={count} className="grid gap-4 rounded-[calc(2rem-2px)] bg-white p-4 sm:grid-cols-2 sm:p-6 md:p-8">
              <div className="sm:col-span-2">
                <p className="mb-2 text-sm font-bold text-slate-600">{filled} of {TOTAL} required fields done</p>
                <div aria-hidden className="h-2 overflow-hidden rounded-full bg-[#EEF1FF]">
                  <motion.div className="h-full origin-left rounded-full bg-gradient-to-r from-[#4F46E5] to-[#FF6B2C]" initial={{ scaleX: 0 }} animate={{ scaleX: filled / TOTAL }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
                </div>
              </div>

              {fields.map(([n, l, p, t, a], i) => (
                <motion.label key={n} {...rise((i % 2) * 0.1)} className={`min-w-0 text-sm font-bold ${n === 'subject' ? 'sm:col-span-2' : ''}`}>
                  {l}
                  <input className={input} name={n} type={t} placeholder={p} autoComplete={a} required
                    pattern={n === 'mobile' ? '[+]?[0-9 ]{10,15}' : '.*\\S.*'}
                    title={n === 'mobile' ? 'Enter 10 to 15 digits' : undefined} />
                </motion.label>
              ))}

              {selects.map(([n, l, o], i) => (
                <motion.label key={n} {...rise(i * 0.1)} className="min-w-0 text-sm font-bold">
                  {l}
                  <select className={input} name={n} required defaultValue="">
                    <option value="" disabled>Select</option>
                    {o.map((x) => <option key={x}>{x}</option>)}
                  </select>
                </motion.label>
              ))}

              <motion.label {...rise()} className="text-sm font-bold sm:col-span-2">
                Additional Information (Optional)
                <textarea className={input} name="goals" rows="3" placeholder="Tell us about your teaching goals." />
              </motion.label>

              <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} disabled={sending}
                className="relative w-full overflow-hidden rounded-full bg-gradient-to-r from-[#FF6B2C] to-[#FF8A3D] px-6 py-4 text-lg font-extrabold text-white shadow-lg shadow-[#FF6B2C]/50 disabled:cursor-wait disabled:opacity-70 sm:col-span-2">
                <span className="relative">{sending ? 'Sending…' : 'Register for Free'}</span>
                {!still && (
                  <motion.span aria-hidden className="absolute inset-y-0 w-10 -skew-x-12 bg-white/40 blur-sm"
                    animate={{ left: ['-20%', '120%'] }} transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2 }} />
                )}
              </motion.button>

              <p className="text-center text-xs text-slate-500 sm:col-span-2">
                By submitting this form, you agree to be contacted regarding instructor registration and onboarding.
              </p>

              <div role="status" className="sm:col-span-2">
                {status && !sending && (
                  <motion.p key={status} initial={{ opacity: 0, scale: 0.9, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }}
                    className={`rounded-2xl p-4 text-center font-bold ${status === SUCCESS ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-700'}`}>
                    {status}
                  </motion.p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}