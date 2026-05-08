'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { site, nav, contact, whatsappLink, announcements } from '@/lib/config';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header style={{
      position: 'fixed', top: announcements.length ? '2rem' : 0, left: 0, right: 0,
      zIndex: 900, transition: 'all 0.4s ease',
      background: scrolled ? 'rgba(13,13,26,0.97)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(212,168,83,0.15)' : 'none',
    }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto', padding: '0 clamp(1.5rem,4vw,4rem)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: '70px',
      }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none' }}>
          <span style={{
            fontFamily: 'var(--font-bebas)', fontSize: '1.6rem', letterSpacing: '0.08em',
            color: 'var(--primary)',
          }}>
            {site.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}
          className="desktop-nav">
          {nav.links.map(link => (
            <Link key={link.href} href={link.href} style={{
              color: 'rgba(245,240,232,0.75)', textDecoration: 'none',
              fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase',
              fontWeight: 500, transition: 'color 0.3s',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.75)')}
            >
              {link.label}
            </Link>
          ))}
          <Link href={nav.ctaHref} className="btn btn-primary" style={{ padding: '0.6rem 1.4rem', fontSize: '0.7rem' }}>
            {nav.ctaText}
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="mobile-menu-btn"
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'none', flexDirection: 'column', gap: '5px', padding: '4px',
          }}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: 'block', width: '24px', height: '2px',
              background: menuOpen && i === 1 ? 'transparent' : 'var(--text)',
              transition: 'all 0.3s',
              transform: menuOpen
                ? i === 0 ? 'translateY(7px) rotate(45deg)'
                : i === 2 ? 'translateY(-7px) rotate(-45deg)' : 'none'
                : 'none',
            }} />
          ))}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', inset: 0, top: '70px',
          background: 'rgba(13,13,26,0.98)', backdropFilter: 'blur(20px)',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', gap: '2.5rem', zIndex: 800,
        }}>
          {nav.links.map(link => (
            <Link key={link.href} href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                color: 'var(--text)', textDecoration: 'none',
                fontFamily: 'var(--font-bebas)', fontSize: '2.5rem', letterSpacing: '0.06em',
              }}>
              {link.label}
            </Link>
          ))}
          <Link href={nav.ctaHref} className="btn btn-primary" onClick={() => setMenuOpen(false)}>
            {nav.ctaText}
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        header { top: 0 !important; }
      `}</style>
    </header>
  );
}


