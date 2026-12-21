import { useState, useEffect } from 'react'

const NAV = [
  { label: 'Hinnakiri', href: '#pricing' },
  { label: 'Pakkumine', href: '#quote' },
  { label: 'KKK', href: '#faq' },
  { label: 'Kontakt', href: '#contact' },
]

function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = NAV.map((item) => document.querySelector(item.href)).filter(Boolean)
    const handleScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      setProgress(height > 0 ? Math.min(100, (window.scrollY / height) * 100) : 0)
      const marker = window.scrollY + window.innerHeight * 0.35
      let current = ''
      sections.forEach((section) => {
        if (section.offsetTop <= marker) current = `#${section.id}`
      })
      setActive(current)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header 
      className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-md transition-all duration-500"
    >
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex justify-between items-center">

        {/* VASAKUL — logo */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 group cursor-pointer bg-transparent border-none p-0"
        >
          <img
            src="/logo.png"
            alt="NutiFix"
            className="h-9 sm:h-10 md:h-12 w-auto max-w-[50vw] object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </button>

        {/* PAREMAL — navigatsioon */}
        <nav className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-4 xl:gap-6">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative text-base font-medium transition-colors duration-300 py-1 ${
                active === item.href
                  ? 'text-white font-semibold'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              {item.label}
              <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-300 ${
                active === item.href ? 'w-full' : 'w-0'
              }`}></span>
            </a>
          ))}
        </nav>

        {/* Üks selge tegevus: broneerimine */}
        <a
          href="#contact"
          className="hidden lg:inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-bold text-white transition-transform duration-300 hover:scale-105"
        >
          Broneeri aeg
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={isOpen ? 'Sulge menüü' : 'Ava menüü'}
          aria-expanded={isOpen}
          className="md:hidden text-white text-xl hover:scale-110 transition-transform bg-transparent border-none p-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile nav */}
      <div className={`lg:hidden overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-[420px]' : 'max-h-0'}`}>
        <nav className="bg-slate-900/60 backdrop-blur-sm px-4 pb-3 pt-1 space-y-1">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block py-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg px-3 transition-all duration-300 text-sm"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-500 transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  )
}

export default Header