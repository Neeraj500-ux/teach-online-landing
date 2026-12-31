import {useEffect} from 'react'
import Lenis from 'lenis'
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
export default function App(){
 useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const lenis=new Lenis({anchors:{offset:-64},autoRaf:true})
  return()=>lenis.destroy()
 },[])
 return <MotionConfig reducedMotion="user"><Navbar/><main><Hero/><About/><Problem/><Benefits/><Investment/><HowItWorks/><Audience/><Categories/><WhyUs/><Register/><FAQ/><FinalCTA/></main><Footer/></MotionConfig>
}
