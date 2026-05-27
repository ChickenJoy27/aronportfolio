import { useEffect, useRef } from 'react'

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.fade-up')
    if (!els) return
    const timers = Array.from(els).map((el, i) =>
      setTimeout(() => el.classList.add('visible'), i * 150 + 100)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <main style={{ background: '#F5F0E8', minHeight: '100vh', paddingTop: '5rem' }} ref={sectionRef}>
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-16 flex gap-0">

        {/* Left decorative column */}
        <div className="hidden md:flex items-start justify-center" style={{ width: '15%', paddingTop: '2rem' }}>
          <div style={{
            fontFamily: "'Bebas Neue', cursive", fontSize: '1.5rem', color: '#D4CFC4',
            transform: 'rotate(-90deg)', whiteSpace: 'nowrap', position: 'sticky', top: '50%',
            transformOrigin: 'center center'
          }}>
            ABOUT ARON
          </div>
        </div>

        {/* Right content column */}
        <div style={{ width: '100%' }} className="md:w-[85%]">

          {/* About section */}
          <div className="fade-up">
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.75rem', color: '#C84B31', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1rem' }}>
              ABOUT.md
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '1rem', color: '#1A1A1A', lineHeight: '1.75', maxWidth: '36rem' }}>
              I'm Aron, a frontend developer from the Philippines who obsesses over the space between a design file and a finished interface. I build with React and Tailwind, keeping things clean, fast, and intentional.
            </p>
          </div>

          {/* Skill pills */}
          <div className="fade-up flex flex-wrap gap-4 mt-8">
            {['React', 'Tailwind CSS'].map(skill => (
              <button key={skill}
                style={{ fontFamily: "'Bebas Neue', cursive", fontSize: '1.5rem', color: '#C84B31', background: 'transparent', border: '2px solid #C84B31', padding: '0.75rem 2rem', transition: 'all 0.2s ease', cursor: 'none' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#C84B31'; e.currentTarget.style.color = '#F5F0E8' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#C84B31' }}>
                {skill}
              </button>
            ))}
          </div>

          {/* Currently */}
          <div className="fade-up mt-8 flex flex-col gap-2">
            {[
              ['🟢', 'Open to opportunities'],
              ['📍', 'Philippines'],
              ['🎓', 'BS Information Technology'],
            ].map(([icon, text]) => (
              <p key={text} style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.875rem', color: '#888070' }}>
                {icon} {text}
              </p>
            ))}
          </div>

        </div>
      </div>
    </main>
  )
}
