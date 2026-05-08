import type { Metadata } from 'next';
import { seo, about, site, stats, whatsappLink } from '@/lib/config';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: seo.pages.about.title,
  description: seo.pages.about.desc,
};

export default function AboutPage() {
  return (
    <div style={{ paddingTop: '70px' }}>
      <div style={{
        background: '#080813', padding: 'clamp(4rem,8vw,7rem) clamp(1.5rem,4vw,4rem) 3rem',
        textAlign: 'center', borderBottom: '1px solid var(--border)', position: 'relative',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center top, rgba(212,168,83,0.06) 0%, transparent 60%)' }} />
        <div className="label" style={{ marginBottom: '1rem', position: 'relative' }}>Our Story</div>
        <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: 'clamp(3.5rem,7vw,7rem)', lineHeight: 0.95, position: 'relative' }}>About Us</h1>
        <div className="gold-line gold-line-center" style={{ marginTop: '1.25rem' }} />
      </div>

      <section className="section">
        <div className="section-inner" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          <div>
            <div className="label" style={{ marginBottom: '1rem' }}>{about.label}</div>
            <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: 'clamp(2.5rem,4vw,4rem)', lineHeight: 0.95, marginBottom: '1.5rem' }}>{about.heading}</h2>
            <div className="gold-line" style={{ marginBottom: '1.5rem' }} />
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, marginBottom: '1.25rem', fontFamily: 'var(--font-lora)' }}>{about.para1}</p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, fontFamily: 'var(--font-lora)' }}>{about.para2}</p>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ borderRadius: '2px', overflow: 'hidden', aspectRatio: '4/5' }}>
              <Image src={about.image || 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=900'} alt="About" fill style={{ objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: '#080813', padding: '4rem clamp(1.5rem,4vw,4rem)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '2rem' }}>
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-bebas)', fontSize: 'clamp(2.5rem,4vw,4rem)', color: 'var(--primary)' }}>{s.number}</div>
              <div style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '4rem clamp(1.5rem,4vw,4rem)', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--font-lora)', fontStyle: 'italic', color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '500px', margin: '0 auto 2rem' }}>
          We'd love to have you join us for an evening above the city.
        </p>
        <Link href="/reservations" className="btn btn-primary">Reserve a Table</Link>
      </section>

      <style>{`@media(max-width:768px){.section-inner>div[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important;}}`}</style>
    </div>
  );
}
