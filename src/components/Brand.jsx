import { config } from '../config'

export default function Brand() {
  return (
    <a href="#home" className="inline-flex items-center gap-2 font-display text-xl font-extrabold">
      <img src={config.logo} alt="" width="40" height="40" className="h-9 w-9 shrink-0 rounded-[10px] sm:h-10 sm:w-10" />
      {config.brand}
    </a>
  )
}
