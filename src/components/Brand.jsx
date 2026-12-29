import {GraduationCap} from 'lucide-react'
import {config} from '../config'
export default function Brand(){return <a href="#home" className="flex items-center gap-2 font-display text-xl font-extrabold">{config.logo?<img src={config.logo} alt={config.brand} className="h-9"/>:<><GraduationCap className="text-leaf" aria-hidden/>{config.brand}</>}</a>}
