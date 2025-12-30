import { useEffect, useState } from 'react'
 
export default function IntroOverlay() {
  const [introComplete, setIntroComplete] = useState(false)
  const [fade, setFade] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)
  const [textVisible, setTextVisible] = useState(false)
  const [goldFill, setGoldFill] = useState(false)
  const introImage1 = "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=1600&auto=format&fit=crop"
  const introImage2 = "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1600&auto=format&fit=crop"
 
  useEffect(() => {
    const timer1 = setTimeout(() => setTextVisible(true), 500)
    const timer2 = setTimeout(() => setGoldFill(true), 1500)
    const timer3 = setTimeout(() => setActiveSlide(1), 2000)
    const timer4 = setTimeout(() => setFade(true), 4500)
    const timer5 = setTimeout(() => setIntroComplete(true), 5100)
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
      clearTimeout(timer4)
      clearTimeout(timer5)
    }
  }, [])
 
  if (introComplete) return null
 
  return (
    <div
      className="relative min-h-screen bg-black overflow-hidden font-sans"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        opacity: fade ? 0 : 1,
        transition: 'opacity 600ms ease'
      }}
    >
      {/* Custom Fonts & Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;500;900&family=Cinzel:wght@700&display=swap');
        
        .cinzel-font { font-family: 'Cinzel', serif; }
        
        .ken-burns {
          animation: kenBurns 6s linear forwards;
        }
        
        @keyframes kenBurns {
          0% { transform: scale(1.1); }
          100% { transform: scale(1.25); }
        }

        .gold-gradient-text {
          background: linear-gradient(to bottom, #cfc09f 22%, #D4AF37 50%, #3a2c0f 78%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 0 30px rgba(212, 175, 55, 0.4));
        }

        .text-outline {
          -webkit-text-stroke: 1px rgba(255,255,255,0.4);
          color: transparent;
        }
      `}</style>

      {/* === LAYER 1: INTRO OVERLAY === */}
      <div
        style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}
      >
        {/* Background Slides */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {/* Slide 1 */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url(${introImage1})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: activeSlide === 0 ? 0.6 : 0,
              transition: 'opacity 1000ms ease',
              animation: 'kenBurns 4500ms linear forwards'
            }}
          />
          {/* Slide 2 */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url(${introImage2})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: activeSlide === 1 ? 0.6 : 0,
              transition: 'opacity 1000ms ease',
              animation: 'kenBurns 4500ms linear forwards'
            }}
          />
        </div>

        {/* Brand Text */}
        <div className="relative z-20 text-center">
          <h1 
            className={`cinzel-font text-5xl md:text-8xl font-black uppercase tracking-[0.5em] transition-all duration-1000 transform
              ${textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
              ${goldFill ? 'gold-gradient-text' : 'text-outline'}
            `}
            style={{
              fontSize: 'clamp(44px, 6vw, 120px)',
              lineHeight: 1.05,
              letterSpacing: '0.4em',
              transform: textVisible ? 'translateY(0) scale(1.02)' : 'translateY(12px) scale(0.98)'
            }}
          >
            WREN<br />BYTECH
          </h1>
        </div>

        {/* Loading Bar */}
        <div className="absolute bottom-12 md:bottom-24 left-1/2 -translate-x-1/2 w-48 h-0.5 bg-white/10 rounded-full overflow-hidden z-20">
          <div 
            className="h-full bg-[#D4AF37] shadow-[0_0_15px_#D4AF37] transition-all duration-[4500ms] ease-linear w-0"
            style={{ width: '100%' }} // Starts animating immediately on mount
          />
        </div>
      </div>

      {/* Website renders behind this overlay; once introComplete is true, this component unmounts */}
    </div>
  );
}
