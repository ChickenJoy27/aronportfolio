import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav style={{ background: '#1A1A1A', borderBottom: '1px solid #D4CFC430' }}
      className="fixed top-0 left-0 right-0 z-50 px-8 py-4 flex items-center justify-between">
      <Link to="/" style={{ fontFamily: "'Bebas Neue', cursive", color: '#C84B31', fontSize: '1.5rem', letterSpacing: '0.05em' }}>
        AC
      </Link>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-8">
        {[['Home', '/'], ['Work', '/work'], ['About', '/about'], ['Contact', '/contact']].map(([label, href]) => (
          <Link key={label} to={href}
            style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.875rem', color: '#F5F0E8', transition: 'color 0.2s ease' }}
            onMouseEnter={e => e.target.style.color = '#C84B31'}
            onMouseLeave={e => e.target.style.color = '#F5F0E8'}>
            {label}
          </Link>
        ))}
      </div>

      {/* Hamburger */}
      <button className="md:hidden flex flex-col gap-1.5" onClick={() => setOpen(!open)} aria-label="Menu">
        <span style={{ background: '#F5F0E8', display: 'block', width: '22px', height: '2px' }} />
        <span style={{ background: '#F5F0E8', display: 'block', width: '22px', height: '2px' }} />
        <span style={{ background: '#F5F0E8', display: 'block', width: '22px', height: '2px' }} />
      </button>

      {/* Mobile drawer */}
      {open && (
        <div style={{ background: '#1A1A1A', position: 'fixed', top: 0, right: 0, bottom: 0, width: '240px', zIndex: 100, padding: '5rem 2rem 2rem' }}
          className="flex flex-col gap-6">
          <button onClick={() => setOpen(false)} style={{ position: 'absolute', top: '1.25rem', right: '1.5rem', color: '#F5F0E8', background: 'none', border: 'none', fontSize: '1.5rem' }}>✕</button>
          {[['Home', '/'], ['Work', '/work'], ['About', '/about'], ['Contact', '/contact']].map(([label, href]) => (
            <Link key={label} to={href} onClick={() => setOpen(false)}
              style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.875rem', color: '#F5F0E8', transition: 'color 0.2s ease' }}
              onMouseEnter={e => e.target.style.color = '#C84B31'}
              onMouseLeave={e => e.target.style.color = '#F5F0E8'}>
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
