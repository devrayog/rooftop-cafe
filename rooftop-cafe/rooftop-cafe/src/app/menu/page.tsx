import type { Metadata } from 'next';
import { seo, menuItems, menuCategories, whatsappLink } from '@/lib/config';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: seo.pages.menu.title,
  description: seo.pages.menu.desc,
};

export default function MenuPage() {
  return (
    <div style={{ paddingTop: '70px' }}>
      {/* Page Header */}
      <div style={{
        background: '#080813', padding: 'clamp(4rem,8vw,7rem) clamp(1.5rem,4vw,4rem) 3rem',
        textAlign: 'center', borderBottom: '1px solid var(--border)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center top, rgba(212,168,83,0.06) 0%, transparent 60%)',
        }} />
        <div className="label" style={{ marginBottom: '1rem', position: 'relative' }}>Culinary Craft</div>
        <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: 'clamp(3.5rem,7vw,7rem)', lineHeight: 0.95, position: 'relative' }}>Our Menu</h1>
        <div className="gold-line gold-line-center" style={{ marginTop: '1.25rem' }} />
      </div>

      {/* Menu by Category */}
      {menuCategories.map(cat => {
        const items = menuItems.filter(item => item.category === cat);
        if (!items.length) return null;
        return (
          <section key={cat} className="section" style={{ borderBottom: '1px solid var(--border)' }}>
            <div className="section-inner">
              <h2 style={{
                fontFamily: 'var(--font-bebas)', fontSize: 'clamp(2rem,3.5vw,3rem)',
                color: 'var(--primary)', marginBottom: '2.5rem', letterSpacing: '0.05em',
              }}>{cat}</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
                {items.map((item, i) => (
                  <div key={i} style={{
                    display: 'flex', gap: '1.25rem', padding: '1.25rem',
                    background: 'var(--surface)', border: '1px solid var(--border)',
                    borderRadius: '2px',
                  }} className="menu-card">
                    {item.image && (
                      <div style={{ width: '90px', height: '90px', flexShrink: 0, borderRadius: '2px', overflow: 'hidden' }}>
                        <Image src={item.image} alt={item.name} width={90} height={90} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
                      </div>
                    )}
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.4rem' }}>
                        <h3 style={{ fontFamily: 'var(--font-lora)', fontSize: '1rem', fontWeight: 500 }}>{item.name}</h3>
                        {item.badge && <span className="badge" style={{ fontSize: '0.55rem', flexShrink: 0 }}>{item.badge}</span>}
                      </div>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', lineHeight: 1.6, marginBottom: '0.6rem' }}>{item.desc}</p>
                      <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{item.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Reserve CTA */}
      <section style={{ background: '#080813', padding: '4rem clamp(1.5rem,4vw,4rem)', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--font-lora)', fontStyle: 'italic', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          Ready to experience the menu in person?
        </p>
        <Link href="/reservations" className="btn btn-primary">Reserve Your Table</Link>
      </section>
    </div>
  );
}
