'use client'

import { useState, useEffect } from 'react'

export default function LiveClock() {
  const [time, setTime] = useState('')

  useEffect(() => {
    function updateTime() {
      const now = new Date()
      const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }))
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      const day = days[ist.getDay()]
      const month = months[ist.getMonth()]
      const date = ist.getDate()
      const hours = String(ist.getHours()).padStart(2, '0')
      const minutes = String(ist.getMinutes()).padStart(2, '0')
      setTime(`${day} ${date} ${month} · ${hours}:${minutes} IST`)
    }

    updateTime()
    const id = setInterval(updateTime, 1000)
    return () => clearInterval(id)
  }, [])

  return <span className="text-xs text-[--fg-muted]">{time}</span>
}
