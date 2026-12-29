import {useEffect,useState} from 'react'
import Brand from './Brand'
import {config} from '../config'
export default function Navbar(){
 const [show,set]=useState(false)
 useEffect(()=>{const f=()=>{const r=document.getElementById('register').getBoundingClientRect();set(scrollY>500&&(r.top>innerHeight||r.bottom<0))};addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[])
 return <><header className="sticky top-0 z-40 border-b border-pine/10 bg-white/85 backdrop-blur"><nav className="wrap flex h-16 items-center justify-between">
  <Brand/><div className="flex items-center gap-2 text-sm">
  {config.loginUrl?<a className="font-bold px-2" href={config.loginUrl}>Login</a>:<button className="px-2 font-bold opacity-50" disabled title="Login link pending">Login</button>}
  <a href="#register" className="btn green !min-h-10 !px-4"><span className="sm:hidden">Teach</span><span className="hidden sm:inline">Become an Instructor</span></a></div></nav></header>
 {show&&<div className="fixed inset-x-0 bottom-0 z-40 bg-white/95 p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] shadow-2xl md:hidden"><a href="#register" className="btn sun w-full">Register for Free</a></div>}</>
}
