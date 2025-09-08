import Link from 'next/link'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export default function Navbar(){
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(()=> setMounted(true), [])
  if (!mounted) return null

  return (
    <nav className="w-full py-3 border-b bg-white/60 dark:bg-black/40">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="font-bold">Jay Bhagwan</Link>

        <div className="flex items-center gap-3">
          <Link href="#projects" className="hover:underline">Projects</Link>
          <Link href="#certs" className="hidden md:inline hover:underline">Certificates</Link>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="px-3 py-1 rounded"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  )
}
