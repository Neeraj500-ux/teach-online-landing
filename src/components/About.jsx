import {motion} from 'framer-motion'
import Reveal from './Reveal'
import img from '../assets/images/learner.svg'
export default function About(){return <section id="about" className="sec bg-mint"><div className="wrap grid items-center gap-10 md:grid-cols-2">
 <Reveal x={-40} className="overflow-hidden rounded-[2rem]"><img data-parallax loading="lazy" src={img} alt="Illustration of a learner attending a lesson from home" className="w-full scale-125"/></Reveal>
 <Reveal><p className="mb-2 font-bold text-leaf">Your Knowledge. Your Platform. Your Future.</p><h2 className="h2">We Make Online Teaching Accessible to Everyone.</h2>
 <p className="lead">We believe that every talented educator deserves an opportunity to share their knowledge without financial or technical barriers.</p>
 <p className="lead">Our platform helps teachers, trainers, and passionate individuals establish their online teaching presence, promote their classes, and connect with potential learners.</p>
 <p className="lead">Whether you're an experienced teacher or just starting out, we're here to support your digital teaching journey.</p>
 <a href="#benefits" className="btn green mt-7">Discover Your Potential</a></Reveal></div></section>}
