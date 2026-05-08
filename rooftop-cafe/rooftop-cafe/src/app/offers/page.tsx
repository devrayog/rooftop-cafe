import type { Metadata } from 'next';
import { seo, whatsappLink } from '@/lib/config';

export const metadata: Metadata = {
  title: `Offers | ${seo.title}`,
  description: 'Current offers and promotions.',
};

export default function OffersPage() {
  const offers = [
    { title: 'Sunset Happy Hour', desc: '2-for-1 on all cocktails and mocktails. Every day, 6–7:30 PM.', badge: 'Daily', cta: 'Reserve Now', link: '/reservations' },
    { title: 'Weekend Brunch', desc: 'Special brunch menu with bottomless beverages. Saturdays & Sundays, 11 AM – 3 PM.', badge: 'Weekends', cta: 'Book Brunch', link: '/reservations' },
    { title: 'Anniversary Package', desc: 'Private table, floral setup, customized dessert platter, and a complimentary bottle. Book in advance.', badge: 'Special', cta: 'Enquire', link: `/reservations` },
  ];

  return (
    <div style={{ paddingTop: '70px' }}>
      <div style={{ background: '#080813', padding: 'clamp(4rem,8vw,7rem) clamp(1.5rem,4vw,4rem) 3rem', textAlign: 'center', borderBottom: '1px solid var(--border)', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center top, rgba(212,168,83,0.06) 0%, transparent 60%)' }} />
        <div className="label" style={{ marginBottom: '1rem', position: 'relative' }}>For You</div>
        <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: 'clamp(3.5rem,7vw,7rem)', lineHeight: 0.95, position: 'relative' }}>Offers</h1>
        <div className="gold-line gold-line-center" style={{ marginTop: '1.25rem' }} />
      </div>
      <section className="section">
        <div className="section-inner" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '2rem' }}>
          {offers.map((o, i) => (
            <div key={i} className="card" style={{ padding: '2rem' }}>
              <span className="badge" style={{ marginBottom: '1.25rem', display: 'inline-block' }}>{o.badge}</span>
              <h2 style={{ fontFamily: 'var(--font-lora)', fontSize: '1.3rem', fontWeight: 500, marginBottom: '0.75rem' }}>{o.title}</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.9rem', marginBottom: '1.5rem' }}>{o.desc}</p>
              <a href={o.link} className="btn btn-ghost" style={{ fontSize: '0.7rem', padding: '0.5rem 1rem' }}>{o.cta} →</a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
