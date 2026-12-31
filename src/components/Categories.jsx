import { motion, MotionConfig } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { config } from '../config'

const cats = [
  ['Academic Education', 'Mathematics, Science, English, Social Studies and more.', '#4F46E5'],
  ['Artificial Intelligence', 'AI Tools, Generative AI, Machine Learning and Emerging Technologies.', '#7C3AED'],
  ['Web Development', 'HTML, CSS, JavaScript, React and Website Development.', '#2563EB'],
  ['Programming & App Development', 'Coding, Python, Software Development and Mobile Applications.', '#0284C7'],
  ['Arts & Crafts', 'Painting, Drawing, Handmade Crafts and Artistic Skills.', '#D97706'],
  ['Fitness & Wellness', 'Yoga, Fitness Training and Wellness Education.', '#16A34A'],
  ['Creative Skills', 'Graphic Design, Photography, Video Editing and Content Creation.', '#DB2777'],
  ['Personal Development', 'Communication, Public Speaking, Productivity and Life Skills.', '#FF6B2C'],
  ['Professional Skills', 'Digital Marketing, Business, Leadership and Career Development.', '#0EA5A4'],
  ['Languages', 'Spoken English, Foreign Languages and Language Learning.', '#E11D48'],
]

export default function Categories() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="categories" className="bg-gradient-to-b from-white via-[#EEF1FF] to-white py-14 text-[#0F1535] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-8">
          <p className="inline-block rounded-full border border-[#4F46E5]/20 bg-white px-4 py-1.5 text-xs font-semibold shadow-md shadow-[#4F46E5]/10 sm:text-sm">
            Share Your Expertise
          </p>

          <h2 className="mx-auto mt-4 max-w-3xl text-[clamp(1.6rem,6vw,2.75rem)] font-extrabold leading-tight tracking-tight">
            Teach What You Love.{' '}
            <span className="bg-gradient-to-r from-[#4F46E5] to-[#FF6B2C] bg-clip-text text-transparent">
              Inspire Others to Learn.
            </span>
          </h2>

          <ul className="mt-10 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
            {cats.map(([title, text, color]) => (
              <motion.li key={title} whileHover={{ y: -8 }}
                className="min-w-0 rounded-3xl border-2 p-4 text-left sm:p-5"
                style={{ borderColor: `${color}40`, background: `linear-gradient(145deg, #fff 45%, ${color}1f)`, boxShadow: `0 16px 28px -18px ${color}` }}>
                <span aria-hidden className="mb-3 block h-1.5 w-10 rounded-full" style={{ background: color }} />
                <h3 className="text-base font-extrabold leading-snug lg:text-lg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
              </motion.li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <motion.a href={config.teachUrl} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}
              className="group flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B2C] to-[#FF8A3D] px-7 py-4 font-bold text-white shadow-[inset_0_2px_2px_rgba(255,255,255,.45),0_12px_24px_-6px_rgba(255,107,44,.6)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#4F46E5]">
              Teach Your Favourite Skill
              <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
            </motion.a>
            <motion.a href={config.signupUrl} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center rounded-full border-2 border-[#4F46E5]/40 bg-white px-7 py-4 font-bold text-[#4338CA] transition-colors hover:bg-[#4F46E5] hover:text-white">
              Start Exchanging Skills
            </motion.a>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
