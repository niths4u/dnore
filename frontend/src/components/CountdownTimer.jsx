import { useState, useEffect } from 'react'

function getTarget() {
  const t = new Date()
  t.setDate(t.getDate() + 3)
  t.setHours(23, 59, 59, 0)
  return t
}

const TARGET = getTarget()

function pad(n) { return String(n).padStart(2, '0') }

export default function CountdownTimer() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const tick = () => {
      const diff = TARGET - Date.now()
      if (diff <= 0) { setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 }); return }
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const units = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Mins', value: time.minutes },
    { label: 'Secs', value: time.seconds },
  ]

  return (
    <div className="flex items-center gap-3 md:gap-6">
      {units.map(({ label, value }, i) => (
        <div key={label} className="flex items-center gap-3 md:gap-6">
          <div className="text-center">
            <div className="font-serif text-3xl md:text-5xl text-gold-500 leading-none tabular-nums">
              {pad(value)}
            </div>
            <div className="text-cream/40 text-[9px] tracking-[0.2em] uppercase mt-1">{label}</div>
          </div>
          {i < 3 && <span className="text-gold-500/50 text-2xl font-light leading-none -mt-3">:</span>}
        </div>
      ))}
    </div>
  )
}
