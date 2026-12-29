import {useEffect} from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {MotionConfig} from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Problem from './components/Problem'
import Benefits from './components/Benefits'
import Investment from './components/Investment'
import HowItWorks from './components/HowItWorks'
import Audience from './components/Audience'
import Categories from './components/Categories'
import WhyUs from './components/WhyUs'
import Register from './components/Register'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
gsap.registerPlugin(ScrollTrigger)
export default function App(){
 useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const lenis=new Lenis({anchors:{offset:-64}}),tick=t=>lenis.raf(t*1000)
  lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(tick)
  const ctx=gsap.context(()=>{
   gsap.utils.toArray('[data-parallax]').forEach(el=>gsap.to(el,{yPercent:-12,ease:'none',scrollTrigger:{trigger:el,scrub:true}}))
   gsap.from('[data-line]',{scaleY:0,transformOrigin:'top',ease:'none',scrollTrigger:{trigger:'#how',start:'top 70%',end:'bottom 70%',scrub:true}})
  })
  return()=>{ctx.revert();gsap.ticker.remove(tick);lenis.destroy()}
 },[])
 return <MotionConfig reducedMotion="user"><Navbar/><main><Hero/><About/><Problem/><Benefits/><Investment/><HowItWorks/><Audience/><Categories/><WhyUs/><Register/><FAQ/><FinalCTA/></main><Footer/></MotionConfig>
}
