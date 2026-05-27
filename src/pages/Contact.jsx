import { useEffect, useRef, useState } from 'react'

const GitHubIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="#F5F0E8" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const HEADLINE = [
  { text: "LET'S", color: '#1A1A1A' },
  { text: 'CONNECT.', color: '#C84B31' },
]

export default function Contact() {
  const letterRefs = useRef([])
  const cardRef = useRef(null)
  const [cardHovered, setCardHovered] = useState(false)

  useEffect(() => {
    letterRefs.current.forEach((el, i) => {
      if (!el) return
      setTimeout(() => {
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, i * 50)
    })
    if (cardRef.current) {
      setTimeout(() => {
        cardRef.current.style.opacity = '1'
        cardRef.current.style.transform = 'translateY(0)'
      }, 600)
    }
  }, [])

  let letterIndex = 0
  const lines = HEADLINE.map(({ text, color }) => ({
    color,
    chars: text.split('').map((char) => ({ char, color, index: letterIndex++ })),
  }))

  return (
    <main style={{ background: '#F5F0E8', minHeight: '100vh', paddingTop: '5rem', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '5rem 1.5rem 4rem' }}>

      {/* AC watermark */}
      <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: '20rem', color: '#1A1A1A08', position: 'fixed', bottom: '-40px', left: '-20px', pointerEvents: 'none', zIndex: 0, lineHeight: 1 }}>
        AC
      </div>

      {/* Dot grid — top right */}
      <div className="hidden md:grid" style={{ position: 'absolute', top: '80px', right: '40px', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px', zIndex: 0, pointerEvents: 'none' }}>
        {Array.from({ length: 25 }).map((_, i) => (
          <div key={i} style={{ width: '3px', height: '3px', borderRadius: '50%', background: '#C84B3130' }} />
        ))}
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

        {/* Headline */}
        <div style={{ textAlign: 'center', lineHeight: 1, letterSpacing: '-0.02em' }}>
          {lines.map(({ chars, color }, li) => (
            <div key={li}>
              {chars.map(({ char, index }) => (
                <span
                  key={index}
                  ref={el => letterRefs.current[index] = el}
                  style={{
                    fontFamily: "'Bebas Neue', cursive",
                    fontSize: 'clamp(3.5rem, 12vw, 12rem)',
                    color,
                    display: 'inline-block',
                    opacity: 0,
                    transform: 'translateY(20px)',
                    transition: 'opacity 0.4s ease, transform 0.4s ease',
                    whiteSpace: char === ' ' ? 'pre' : 'normal',
                  }}>
                  {char}
                </span>
              ))}
            </div>
          ))}
        </div>

        {/* Subtitle */}
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.875rem', color: '#888070', marginTop: '1.5rem', textAlign: 'center' }}>
          I'm currently open to frontend opportunities.
        </p>

        {/* GitHub card */}
        <div
          ref={cardRef}
          style={{
            background: '#1A1A1A',
            padding: '2.5rem',
            marginTop: '3rem',
            width: '100%',
            maxWidth: '28rem',
            opacity: 0,
            transform: 'translateY(24px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease, border-left 0.3s ease',
            borderLeft: cardHovered ? '4px solid #C84B31' : '4px solid transparent',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
          onMouseEnter={() => setCardHovered(true)}
          onMouseLeave={() => setCardHovered(false)}>

          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.75rem', color: '#888070', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1.5rem' }}>
            FIND ME ON
          </p>

          <GitHubIcon />

          <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: '1.875rem', color: '#F5F0E8', marginTop: '1rem', letterSpacing: '0.02em' }}>
            github.com/aroncoro
          </p>

          <a
            href="https://github.com/aroncoro"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '0.875rem',
              background: '#C84B31',
              color: '#F5F0E8',
              padding: '0.75rem 2rem',
              marginTop: '2rem',
              display: 'inline-block',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#F5F0E8'; e.currentTarget.style.color = '#C84B31' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#C84B31'; e.currentTarget.style.color = '#F5F0E8' }}>
            View Profile →
          </a>
        </div>

      </div>
    </main>
  )
}
