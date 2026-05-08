import type { Metadata } from 'next';
import { seo, events, whatsappLink } from '@/lib/config';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: seo.pages.events.title,
  description: seo.pages.events.desc,
};

export default function EventsPage() {
  return (
    <div style={{ paddingTop: '70px' }}>
      <div style={{
        background: '#080813', padding: 'clamp(4rem,8vw,7rem) clamp(1.5rem,4vw,4rem) 3rem',
        textAlign: 'center', borderBottom: '1px solid var(--border)', position: 'relative',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center top, rgba(212,168,83,0.06) 0%, transparent 60%)' }} />
        <div className="label" style={{ marginBottom: '1rem', position: 'relative' }}>What's On</div>
        <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: 'clamp(3.5rem,7vw,7rem)', lineHeight: 0.95, position: 'relative' }}>Events</h1>
        <div className="gold-line gold-line-center" style={{ marginTop: '1.25rem' }} />
      </div>

      <section className="section">
        <div className="section-inner" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(340px,1fr))', gap: '2rem' }}>
          {events.map((ev, i) => (
            <div key={i} className="card">
              {ev.image && (
                <div style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
                  <Image src={ev.image} alt={ev.title} width={600} height={338} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                </div>
              )}
              <div style={{ padding: '1.75rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.68rem', letterSpacing: '0.12em', color: 'var(--primary)', textTransform: 'uppercase', fontWeight: 600 }}>{ev.day}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>· {ev.time}</span>
                </div>
                <h2 style={{ fontFamily: 'var(--font-lora)', fontSize: '1.3rem', fontWeight: 500, marginBottom: '0.75rem' }}>{ev.title}</h2>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.9rem', marginBottom: '1.25rem' }}>{ev.desc}</p>
                <a href={whatsappLink(`Hi! I'm interested in the ${ev.title} event.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ fontSize: '0.7rem', padding: '0.5rem 1rem' }}>
                  Enquire →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: '#080813', padding: '4rem clamp(1.5rem,4vw,4rem)', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
        <p style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-lora)', fontStyle: 'italic', marginBottom: '1.5rem' }}>
          Planning a private event? We'd love to host you.
        </p>
        <Link href="/contact" className="btn btn-primary">Plan Private Event</Link>
      </section>
    </div>
  );
}
