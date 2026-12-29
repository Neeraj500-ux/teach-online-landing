import {motion} from 'framer-motion'
import {Check} from 'lucide-react'
import img from '../assets/images/hero.svg'
const title='Start Your Online Teaching Career With Zero Investment!'.split(' ')
export default function Hero(){return <section id="home" className="relative overflow-hidden bg-pine text-white">
 <div className="blob absolute -left-24 top-0 h-96 w-96 rounded-full bg-leaf/50 blur-3xl"/>
 <div className="wrap relative grid items-center gap-10 py-12 md:grid-cols-[1.15fr_1fr] md:py-24"><div>
  <p className="mb-4 inline-block rounded-full border border-sun/50 px-4 py-1 text-sm text-sun">Empowering the Next Generation of Educators</p>
  <h1 className="text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">{title.map((t,i)=><motion.span key={i} className="mr-[.22em] inline-block" initial={{opacity:0,y:40,rotate:6}} animate={{opacity:1,y:0,rotate:0}} transition={{delay:i*.07,duration:.5}}>{t}</motion.span>)}</h1>
  <p className="lead">Turn your passion for teaching into opportunity. Establish your own online teaching platform and promote your classes with our dedicated marketing support — completely free of cost.</p>
  <p className="mt-3 font-bold">No investment. No marketing charges. Just take the first step towards your online teaching journey.</p>
  <div className="mt-7 flex flex-col gap-3 sm:flex-row"><a className="btn sun" href="#register">Start Teaching for Free</a><a className="btn line" href="#how">How It Works</a></div>
  <ul className="mt-7 grid grid-cols-2 gap-3 text-sm">{['Zero Investment','Free Marketing Support','Your Own Teaching Platform','Teach From Anywhere'].map(x=><li key={x} className="flex gap-2"><Check size={18} className="shrink-0 text-sun" aria-hidden/>{x}</li>)}</ul></div>
  <motion.div initial={{opacity:0,scale:.85}} animate={{opacity:1,scale:1}} transition={{delay:.4,duration:.9}} whileHover={{rotate:-2}}>
   <motion.img animate={{y:[0,-14,0]}} transition={{repeat:Infinity,duration:6}} src={img} alt="Illustration of an instructor teaching a live online class" width="600" height="520" className="w-full rounded-[2rem] shadow-2xl"/></motion.div>
 </div></section>}
