'use client'

import React, { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export default function HighwayPageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [animating, setAnimating] = useState(false)
  const [displayChildren, setDisplayChildren] = useState(children)

  useEffect(() => {
    // Trigger Highway-style smooth transit sweep
    setAnimating(true)
    const timeout = setTimeout(() => {
      setDisplayChildren(children)
      setAnimating(false)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }, 180)

    return () => clearTimeout(timeout)
  }, [pathname, children])

  return (
    <div className="relative w-full min-h-screen">
      {/* Top micro progress bar */}
      <div 
        className={`fixed top-0 left-0 right-0 h-[2.5px] z-[999] bg-gradient-to-r from-brand-primary via-brand-cyan to-indigo-500 transition-all duration-300 pointer-events-none ${
          animating ? 'w-full opacity-100' : 'w-0 opacity-0'
        }`}
      />

      {/* Main page content with hardware-accelerated fade-slide */}
      <div 
        className={`transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          animating ? 'opacity-80 scale-[0.998] blur-[0.4px]' : 'opacity-100 scale-100 blur-0'
        }`}
      >
        {displayChildren}
      </div>
    </div>
  )
}
