import {useState} from 'react'
import {config} from '../config'
const fields=[['name','Full Name','Enter your full name','text','name'],['email','Email Address','Enter your email address','email','email'],['mobile','Mobile Number','Enter your mobile number','tel','tel'],['city','City','Enter your city','text','address-level2'],['subject','Subject / Area of Expertise','What would you like to teach?','text','off']]
const selects=[['experience','Teaching Experience',['Fresher','Less than 1 year','1–3 years','3–5 years','More than 5 years']],['online','Do you currently teach online?',['Yes','No','Planning to start']]]
export default function Register(){
 const [status,set]=useState('')
 async function submit(e){
  e.preventDefault();const f=e.target
  if(!config.formEndpoint)return set('Registration is not connected yet, so your details were not sent.')
  set('Sending…')
  try{const r=await fetch(config.formEndpoint,{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)});if(!r.ok)throw 0;f.reset();set('Thank you for registering! Our team will connect with you regarding the next steps in your online teaching journey.')}
  catch{set('Your registration was not sent. Check your connection and try again.')}
 }
 return <section id="register" className="sec bg-mint"><div className="wrap grid gap-8 md:grid-cols-[1fr_1.3fr]"><div><p className="mb-2 font-bold text-leaf">Take the First Step Today</p><h2 className="h2">Ready to Launch Your Online Teaching Career?</h2><p className="lead">Fill out the registration form, and our team will connect with you to guide you through the next steps.</p></div>
 <form onSubmit={submit} className="grid gap-4 rounded-3xl bg-white p-5 shadow-xl sm:grid-cols-2 md:p-8">
  {fields.map(([n,l,p,t,a])=><label key={n} className="text-sm font-bold">{l}<input className="field" name={n} type={t} placeholder={p} autoComplete={a} required pattern={n==='mobile'?'[+]?[0-9 ]{10,15}':'.*\\S.*'} title={n==='mobile'?'Enter 10 to 15 digits':undefined}/></label>)}
  {selects.map(([n,l,o])=><label key={n} className="text-sm font-bold">{l}<select className="field" name={n} required defaultValue=""><option value="" disabled>Select</option>{o.map(x=><option key={x}>{x}</option>)}</select></label>)}
  <label className="text-sm font-bold sm:col-span-2">Additional Information (Optional)<textarea className="field" name="goals" rows="3" placeholder="Tell us about your teaching goals."/></label>
  <button className="btn green sm:col-span-2" disabled={status==='Sending…'}>Register for Free</button>
  <p className="text-xs opacity-70 sm:col-span-2">By submitting this form, you agree to be contacted regarding instructor registration and onboarding.</p>
  <p role="status" className="font-bold text-leaf sm:col-span-2">{status}</p>
 </form></div></section>}
