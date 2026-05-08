'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { hero, stats, contact, whatsappLink } from '@/lib/config';

export default function HeroSection() {
  const [imgIdx, setImgIdx] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
    if (hero.images.length <= 1) return;
    const t = setInterval(() => setImgIdx(i => (i + 1) % hero.images.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section style={{
      position: 'relative', height: '100vh', minHeight: '700px',
      display: 'flex', alignItems: 'center', overflow: 'hidden',
    }}>
      {/* Background images */}
      {hero.images.map((img, i) => (
        <div key={i} style={{
          position: 'absolute', inset: 0, transition: 'opacity 1.5s ease',
          opacity: i === imgIdx ? 1 : 0, zIndex: 0,
        }}>
          <Image src={img} alt="" fill style={{ objectFit: 'cover' }} priority={i === 0} />
        </div>
      ))}

      {/* Overlay gradient */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(105deg, rgba(13,13,26,0.92) 0%, rgba(13,13,26,0.6) 55%, rgba(13,13,26,0.3) 100%)',
      }} />

      {/* Vertical gold line decoration */}
      <div style={{
        position: 'absolute', left: 'clamp(1.5rem,4vw,4rem)', top: '50%',
        transform: 'translateY(-50%)', width: '1px', height: '200px',
        background: 'linear-gradient(to bottom, transparent, var(--primary), transparent)',
        zIndex: 2,
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 2, maxWidth: 1280, margin: '0 auto',
        padding: '0 clamp(1.5rem,4vw,4rem)', width: '100%',
        display: 'grid', gridTemplateColumns: '1fr auto', gap: '2rem', alignItems: 'center',
      }}>
        <div>
          {/* Label */}
          <div style={{
            fontFamily: 'var(--font-dm)', fontSize: '0.65rem', letterSpacing: '0.25em',
            textTransform: 'uppercase', color: 'var(--primary)', marginBottom: '1.25rem',
            opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s ease 0.2s',
          }}>
            — {hero.label}
          </div>

          {/* Headline */}
          <h1 style={{
            fontFamily: 'var(--font-bebas)',
            fontSize: 'clamp(4.5rem,9vw,9rem)',
            lineHeight: 0.92, letterSpacing: '0.02em',
            marginBottom: '1.5rem',
            opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease 0.35s',
          }}>
            {hero.headline1}<br />
            <span style={{ color: 'var(--primary)', WebkitTextStroke: '0px' }}>{hero.headline2}</span>
          </h1>

          {/* Sub */}
          <p style={{
            fontFamily: 'var(--font-lora)', fontStyle: 'italic',
            fontSize: 'clamp(0.95rem,1.5vw,1.15rem)', color: 'rgba(245,240,232,0.75)',
            maxWidth: '480px', lineHeight: 1.8, marginBottom: '2.5rem',
            opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s ease 0.5s',
          }}>
            {hero.sub}
          </p>

          {/* CTAs */}
          <div style={{
            display: 'flex', gap: '1rem', flexWrap: 'wrap',
            opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s ease 0.65s',
          }}>
            <Link href={hero.btn1Link} className="btn btn-primary">{hero.btn1Text}</Link>
            <Link href={hero.btn2Link} className="btn btn-outline">{hero.btn2Text}</Link>
          </div>
        </div>

        {/* Floating Rating Card */}
        <div style={{
          background: 'rgba(13,13,26,0.85)', backdropFilter: 'blur(20px)',
          border: '1px solid rgba(212,168,83,0.3)',
          padding: '1.75rem 1.5rem', borderRadius: '4px', minWidth: '200px',
          animation: 'float 4s ease-in-out infinite',
          opacity: loaded ? 1 : 0, transition: 'opacity 0.8s ease 0.8s',
        }} className="hero-card">
          <div style={{ fontSize: '0.6rem', letterSpacing: '0.15em', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Google Reviews</div>
          <div style={{ fontFamily: 'var(--font-bebas)', fontSize: '3.5rem', color: 'var(--primary)', lineHeight: 1 }}>{stats[0]?.number}</div>
          <div style={{ display: 'flex', gap: '3px', margin: '0.4rem 0' }}>
            {[1,2,3,4,5].map(s => <span key={s} style={{ color: 'var(--primary)', fontSize: '0.9rem' }}>★</span>)}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{stats[1]?.number} Happy Guests</div>
          <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', lineHeight: 1.6, fontStyle: 'italic' }}>
              "Absolutely stunning views, world-class food."
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)',
        zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
        opacity: loaded ? 1 : 0, transition: 'opacity 1s ease 1.2s',
      }}>
        <div style={{ fontSize: '0.6rem', letterSpacing: '0.2em', color: 'rgba(245,240,232,0.4)', textTransform: 'uppercase' }}>Scroll</div>
        <div style={{
          width: '1px', height: '40px',
          background: 'linear-gradient(to bottom, var(--primary), transparent)',
          animation: 'pulse 2s ease-in-out infinite',
        }} />
      </div>

      {/* Image dots */}
      {hero.images.length > 1 && (
        <div style={{
          position: 'absolute', right: '2rem', bottom: '2.5rem',
          display: 'flex', flexDirection: 'column', gap: '0.5rem', zIndex: 2,
        }}>
          {hero.images.map((_, i) => (
            <button key={i} onClick={() => setImgIdx(i)} style={{
              width: '2px', height: i === imgIdx ? '24px' : '12px',
              background: i === imgIdx ? 'var(--primary)' : 'rgba(245,240,232,0.3)',
              border: 'none', cursor: 'pointer', borderRadius: '1px',
              transition: 'all 0.3s',
            }} />
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .hero-card { display: none !important; }
        }
      `}</style>
    </section>
  );
}
