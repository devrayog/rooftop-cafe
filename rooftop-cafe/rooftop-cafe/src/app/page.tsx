import type { Metadata } from 'next';
import { seo, hero, stats, about, menuItems, menuCategories, events, testimonials, contact, social, whatsappLink, site } from '@/lib/config';
import Link from 'next/link';
import Image from 'next/image';
import HeroSection from '@/components/sections/HeroSection';

export const metadata: Metadata = {
  title: seo.pages.home.title,
  description: seo.pages.home.desc,
};

export default function HomePage() {
  const featuredMenuItems = menuItems.slice(0, 6);
  const featuredEvents = events.slice(0, 3);

  return (
    <div className="grain">
      <HeroSection />

      {/* ── STATS ── */}
      <section style={{
        background: '#080813',
        borderBottom: '1px solid var(--border)',
        borderTop: '1px solid var(--border)',
        padding: '2.5rem clamp(1.5rem,4vw,4rem)',
      }}>
        <div style={{
          maxWidth: 1280, margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1rem',
        }} className="stats-grid">
          {stats.map((s, i) => (
            <div key={i} style={{
              textAlign: 'center', padding: '1.5rem',
              borderRight: i < stats.length - 1 ? '1px solid var(--border)' : 'none',
            }}>
              <div style={{
                fontFamily: 'var(--font-bebas)', fontSize: 'clamp(2.2rem,3.5vw,3.5rem)',
                color: 'var(--primary)', lineHeight: 1,
              }}>{s.number}</div>
              <div style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: '0.4rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="section-inner" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute', top: '-20px', left: '-20px',
              width: '100%', height: '100%',
              border: '1px solid rgba(212,168,83,0.2)',
              borderRadius: '2px', zIndex: 0,
            }} />
            <div style={{ position: 'relative', zIndex: 1, borderRadius: '2px', overflow: 'hidden', aspectRatio: '4/5' }}>
              <Image src={about.image || 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=900'} alt="About" fill style={{ objectFit: 'cover' }} />
            </div>
            <div style={{
              position: 'absolute', bottom: '-1.5rem', right: '-1.5rem',
              background: 'var(--primary)', color: '#0D0D1A',
              padding: '1.5rem', zIndex: 2,
              fontFamily: 'var(--font-bebas)', fontSize: '3rem', lineHeight: 1,
              letterSpacing: '0.04em',
            }}>
              {new Date().getFullYear() - parseInt(site.established)}<br />
              <span style={{ fontSize: '0.9rem', fontFamily: 'var(--font-dm)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>Years</span>
            </div>
          </div>
          <div>
            <div className="label" style={{ marginBottom: '1rem' }}>{about.label}</div>
            <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: 'clamp(2.5rem,4vw,4rem)', lineHeight: 0.95, marginBottom: '1.5rem' }}>
              {about.heading}
            </h2>
            <div className="gold-line" style={{ marginBottom: '1.5rem' }} />
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, marginBottom: '1.25rem', fontFamily: 'var(--font-lora)' }}>{about.para1}</p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, marginBottom: '2rem', fontFamily: 'var(--font-lora)' }}>{about.para2}</p>
            <Link href="/about" className="btn btn-outline">Our Full Story</Link>
          </div>
        </div>
      </section>

      {/* ── MENU PREVIEW ── */}
      <section className="section" style={{ background: 'var(--bg2)' }}>
        <div className="section-inner">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div className="label" style={{ marginBottom: '0.75rem' }}>Culinary Craft</div>
            <h2 className="section-heading">A Menu Built For The Moment</h2>
            <div className="gold-line gold-line-center" />
          </div>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem', marginBottom: '3rem',
          }}>
            {featuredMenuItems.map((item, i) => (
              <div key={i} className="card" style={{ display: 'flex', gap: '1rem', padding: '1.25rem' }}>
                {item.image && (
                  <div style={{ width: '80px', height: '80px', flexShrink: 0, borderRadius: '2px', overflow: 'hidden' }}>
                    <Image src={item.image} alt={item.name} width={80} height={80} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                  </div>
                )}
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.3rem' }}>
                    <h4 style={{ fontFamily: 'var(--font-lora)', fontSize: '0.95rem', fontWeight: 500 }}>{item.name}</h4>
                    {item.badge && <span className="badge" style={{ fontSize: '0.55rem', padding: '0.15rem 0.4rem', flexShrink: 0, marginLeft: '0.5rem' }}>{item.badge}</span>}
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: 1.6, marginBottom: '0.5rem' }}>{item.desc}</p>
                  <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>{item.price}</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center' }}>
            <Link href="/menu" className="btn btn-ghost">View Full Menu</Link>
          </div>
        </div>
      </section>

      {/* ── EVENTS ── */}
      {featuredEvents.length > 0 && (
        <section className="section" style={{ background: 'var(--bg)' }}>
          <div className="section-inner">
            <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
              <div className="label" style={{ marginBottom: '0.75rem' }}>What's On</div>
              <h2 className="section-heading">Events & Experiences</h2>
              <div className="gold-line gold-line-center" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              {featuredEvents.map((ev, i) => (
                <div key={i} className="card" style={{ overflow: 'hidden' }}>
                  {ev.image && (
                    <div style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
                      <Image src={ev.image} alt={ev.title} width={600} height={338} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                    </div>
                  )}
                  <div style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--primary)', textTransform: 'uppercase' }}>{ev.day}</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>· {ev.time}</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-lora)', fontSize: '1.2rem', fontWeight: 500, marginBottom: '0.75rem' }}>{ev.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.7 }}>{ev.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
              <Link href="/events" className="btn btn-outline">All Events</Link>
            </div>
          </div>
        </section>
      )}

      {/* ── TESTIMONIALS ── */}
      {testimonials.length > 0 && (
        <section className="section" style={{ background: '#080813' }}>
          <div className="section-inner">
            <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
              <div className="label" style={{ marginBottom: '0.75rem' }}>Word On The Street</div>
              <h2 className="section-heading">What Our Guests Say</h2>
              <div className="gold-line gold-line-center" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {testimonials.map((t, i) => (
                <div key={i} style={{
                  background: 'var(--surface)', border: '1px solid var(--border)',
                  padding: '2rem', borderRadius: '2px', position: 'relative',
                }}>
                  <div style={{ color: 'var(--primary)', fontSize: '3rem', lineHeight: 0.8, marginBottom: '1rem', fontFamily: 'Georgia', opacity: 0.6 }}>"</div>
                  <p style={{ fontFamily: 'var(--font-lora)', fontStyle: 'italic', color: 'var(--text)', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '0.95rem' }}>{t.text}</p>
                  <div style={{ display: 'flex', gap: '2px', marginBottom: '0.75rem' }}>
                    {Array.from({ length: t.stars }).map((_, j) => (
                      <span key={j} style={{ color: 'var(--primary)', fontSize: '0.8rem' }}>★</span>
                    ))}
                  </div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{t.name}</div>
                  {t.role && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.role}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── RESERVATION CTA ── */}
      <section style={{
        background: 'var(--bg2)',
        padding: 'clamp(4rem,8vw,8rem) clamp(1.5rem,4vw,4rem)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center, rgba(212,168,83,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="label" style={{ marginBottom: '1rem' }}>Reserve Your Evening</div>
          <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: 'clamp(3rem,6vw,6rem)', lineHeight: 0.95, marginBottom: '1rem' }}>
            The City Awaits<br /><span style={{ color: 'var(--primary)' }}>Above It All</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '480px', margin: '0 auto 2.5rem', fontFamily: 'var(--font-lora)', fontStyle: 'italic', lineHeight: 1.8 }}>
            Tables are limited each evening. Reserve yours before the night fills up.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/reservations" className="btn btn-primary">Reserve a Table</Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .stats-grid > div { border-right: none !important; border-bottom: 1px solid var(--border); }
        }
        @media (max-width: 768px) {
          .section-inner > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
