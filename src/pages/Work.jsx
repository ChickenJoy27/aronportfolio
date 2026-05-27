import { useEffect, useRef } from 'react'

export default function Work() {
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
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-16">

        {/* Section label */}
        <p className="fade-up" style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.75rem', color: '#C84B31', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '2rem' }}>
          WORK.md
        </p>

        {/* Project card */}
        <div className="fade-up" style={{ background: '#EDEAE0', border: '1px solid #D4CFC4', padding: '2rem' }}>
          <div className="flex flex-col md:flex-row gap-8">

            {/* Left 60% */}
            <div style={{ flex: '0 0 60%' }}>
              {/* IN PROGRESS badge */}
              <div className="flex items-center gap-2" style={{ display: 'inline-flex', border: '1px solid #C84B31', padding: '0.25rem 0.75rem' }}>
                <span style={{ width: '6px', height: '6px', background: '#C84B31', borderRadius: '50%', display: 'inline-block' }} className="animate-pulse" />
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.75rem', color: '#C84B31', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
                  In Progress
                </span>
              </div>

              {/* Title */}
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: '#1A1A1A', marginTop: '1rem', lineHeight: '1.4' }}>
                An Interactive Web Learning Platform with Cybersecurity Simulation, Modular Progression, and Knowledge Assessment
              </h2>

              {/* Description */}
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.875rem', color: '#888070', marginTop: '1rem', lineHeight: '1.6' }}>
                Teaching Tool for Information and Communications Technology Instructors of Community of Learners Academy of San Jose School
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mt-6">
                {['React', 'Tailwind CSS'].map(tech => (
                  <span key={tech} style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.75rem', textTransform: 'uppercase', border: '1px solid #D4CFC4', color: '#888070', padding: '0.25rem 0.75rem' }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right 40% — preview placeholder */}
            <div style={{
              flex: '0 0 40%', minHeight: '200px',
              background: 'linear-gradient(135deg, #EDEAE0, #D4CFC4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.75rem', color: '#D4CFC4' }}>
                [ Preview Unavailable ]
              </span>
            </div>
          </div>
        </div>

        {/* Divider with EXPERIENCE label */}
        <div className="fade-up flex items-center gap-4 my-16">
          <div style={{ flex: 1, height: '1px', background: '#D4CFC4' }} />
          <span style={{ fontFamily: "'Bebas Neue', cursive", fontSize: '0.875rem', color: '#888070', letterSpacing: '0.3em', whiteSpace: 'nowrap' }}>
            EXPERIENCE
          </span>
          <div style={{ flex: 1, height: '1px', background: '#D4CFC4' }} />
        </div>

        {/* Horizontal timeline */}
        <div className="fade-up" style={{ position: 'relative' }}>
          {/* Timeline line */}
          <div style={{ width: '100%', height: '1px', background: '#D4CFC4', position: 'relative' }}>
            {/* Dot */}
            <div style={{
              position: 'absolute', left: '50%', top: '-4px',
              width: '10px', height: '10px', background: '#C84B31',
              borderRadius: '50%', transform: 'translateX(-50%)'
            }} />
          </div>

          {/* Content below dot */}
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.5rem' }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: '2.5rem', color: '#C84B31', lineHeight: 1 }}>
                2025
              </p>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.125rem', color: '#1A1A1A', marginTop: '0.5rem' }}>
                BS Information Technology
              </p>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.875rem', color: '#888070', marginTop: '0.25rem' }}>
                STI San Jose Del Monte
              </p>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.875rem', color: '#888070' }}>
                Philippines
              </p>
            </div>
          </div>
        </div>

      </div>
    </main>
  )
}
