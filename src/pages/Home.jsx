import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const marqueeText = 'React · Tailwind CSS · Frontend · UI/UX · Components · Responsive · Performance · '

export default function Home() {
  const refs = useRef([])

  useEffect(() => {
    const timers = refs.current.map((el, i) => {
      if (!el) return null
      return setTimeout(() => el.classList.add('visible'), [200, 400, 500, 600, 700, 800][i] ?? 200)
    })
    return () => timers.forEach(t => t && clearTimeout(t))
  }, [])

  const setRef = (i) => (el) => { refs.current[i] = el }

  return (
    <main style={{ background: '#F5F0E8', minHeight: '100vh', position: 'relative', overflow: 'hidden' }}
      className="flex flex-col justify-center px-6 md:px-8 pt-20 pb-24">

      {/* Decorative circle */}
      <div className="spin-slow hidden md:block" style={{
        position: 'absolute', right: '-100px', top: '50%', marginTop: '-200px',
        width: '400px', height: '400px', border: '2px solid #C84B3130',
        borderRadius: '50%', zIndex: 0, pointerEvents: 'none'
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Availability label */}
        <div ref={setRef(0)} className="fade-up flex items-center gap-2 mb-4">
          <span style={{ width: '6px', height: '6px', background: '#C84B31', borderRadius: '50%', display: 'inline-block' }}
            className="animate-pulse" />
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.75rem', color: '#C84B31', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            Available for Work
          </span>
        </div>

        {/* Name */}
        <div style={{ lineHeight: 1, letterSpacing: '-0.02em' }}>
          <div style={{ fontFamily: "'Bebas Neue', cursive", color: '#1A1A1A', fontSize: 'clamp(4rem, 14vw, 10rem)', lineHeight: 1 }}>
            ARON
          </div>
          <div style={{ fontFamily: "'Bebas Neue', cursive", color: '#1A1A1A', fontSize: 'clamp(4rem, 14vw, 10rem)', lineHeight: 1 }}>
            CORONADO
          </div>
        </div>

        {/* Subtitle */}
        <p ref={setRef(1)} className="fade-up mt-4"
          style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.875rem', color: '#888070' }}>
          Frontend Developer · Philippines
        </p>

        {/* Tagline */}
        <p ref={setRef(2)} className="fade-up mt-4 max-w-xl"
          style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.125rem, 2.5vw, 1.5rem)', color: '#1A1A1A' }}>
          I turn designs into experiences people actually enjoy using.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 mt-8">
          <Link ref={setRef(3)} to="/work" className="fade-up"
            style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.875rem', background: '#C84B31', color: '#F5F0E8', padding: '0.75rem 1.5rem', transition: 'background 0.2s ease', display: 'inline-block' }}
            onMouseEnter={e => e.currentTarget.style.background = '#1A1A1A'}
            onMouseLeave={e => e.currentTarget.style.background = '#C84B31'}>
            See My Work →
          </Link>
          <Link ref={setRef(4)} to="/about" className="fade-up"
            style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.875rem', background: 'transparent', color: '#1A1A1A', padding: '0.75rem 1.5rem', border: '1px solid #D4CFC4', transition: 'all 0.2s ease', display: 'inline-block' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#C84B31'; e.currentTarget.style.color = '#C84B31' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#D4CFC4'; e.currentTarget.style.color = '#1A1A1A' }}>
            About Me
          </Link>
          <Link ref={setRef(5)} to="/about#contact" className="fade-up"
            style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.875rem', background: 'transparent', color: '#1A1A1A', padding: '0.75rem 1.5rem', border: '1px solid #D4CFC4', transition: 'all 0.2s ease', display: 'inline-block' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#C84B31'; e.currentTarget.style.color = '#C84B31' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#D4CFC4'; e.currentTarget.style.color = '#1A1A1A' }}>
            Contact
          </Link>
        </div>
      </div>

      {/* Marquee strip */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        background: '#1A1A1A', borderTop: '1px solid #D4CFC4',
        overflow: 'hidden', padding: '0.6rem 0'
      }}>
        <div className="marquee-track" style={{ display: 'flex', whiteSpace: 'nowrap', width: 'max-content' }}>
          {[0, 1].map(copy => (
            <span key={copy} style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.75rem', color: '#F5F0E8', paddingRight: '2rem' }}>
              {marqueeText.split('·').map((seg, i, arr) => (
                <span key={i}>
                  {seg.trim()}
                  {i < arr.length - 1 && <span style={{ color: '#C84B31' }}> · </span>}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </main>
  )
}
