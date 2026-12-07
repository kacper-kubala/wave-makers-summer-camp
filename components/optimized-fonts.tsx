"use client"

import type React from "react"
import { useEffect } from "react"

// Bez next/font/google – pobieranie z Google Fonts w czasie builda psuło deploy na Vercelu (strona i tak używa fontów systemowych)

export function OptimizedFonts({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Font loading optimization
    if ("fonts" in document) {
      // Preemptively load and cache important font variants
      void Promise.all([document.fonts.load("400 1em Inter"), document.fonts.load("700 1em Inter")]).then(() => {
        document.documentElement.classList.add("fonts-loaded")
      })
    }
  }, [])

  return (
    <>
      <style jsx global>{`
        :root {
          --font-sans: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif;
        }
        html.fonts-loaded body {
          opacity: 1;
        }
      `}</style>
      {children}
    </>
  )
}

