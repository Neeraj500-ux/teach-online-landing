import Brand from './Brand'
import {config} from '../config'
const links=[['Home','home'],['About Us','about'],['Benefits','benefits'],['How It Works','how'],['Become an Instructor','register'],['FAQs','faq']]
const Item=({t,u})=><li>{u?<a className="hover:text-sun" href={u}>{t}</a>:<span className="opacity-60">{t} (pending)</span>}</li>
export default function Footer(){return <footer className="bg-pine pb-28 pt-14 text-white md:pb-10"><div className="wrap grid gap-8 text-sm sm:grid-cols-2 md:grid-cols-4">
 <div><Brand/><p className="mt-3 font-bold">Empowering Educators. Connecting Learners. Creating Opportunities.</p><p className="mt-2 opacity-75">Helping passionate educators establish their online teaching presence and share their knowledge with the world.</p></div>
 <div><h2 className="mb-2 text-lg">Quick Links</h2><ul className="space-y-1">{links.map(([t,id])=><Item key={id} t={t} u={'#'+id}/>)}</ul></div>
 <div><h2 className="mb-2 text-lg">Legal</h2><ul className="space-y-1">{Object.entries(config.legal).map(([t,u])=><Item key={t} t={t} u={u}/>)}</ul><h2 className="mb-2 mt-5 text-lg">Contact Us</h2><p>Email: {config.email||'[Official Email Address]'}</p><p>Phone: {config.phone||'[Official Contact Number]'}</p></div>
 <div><h2 className="mb-2 text-lg">Social Media</h2><ul className="space-y-1">{Object.entries(config.social).map(([t,u])=><Item key={t} t={t} u={u}/>)}</ul></div></div>
 <p className="wrap mt-10 text-sm opacity-60">© 2026 {config.brand}. All Rights Reserved.</p></footer>}
