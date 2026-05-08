import type { Metadata } from 'next';
import { seo, contact, hours, social, whatsappLink } from '@/lib/config';

export const metadata: Metadata = {
  title: seo.pages.contact.title,
  description: seo.pages.contact.desc,
};

export default function ContactPage() {
  return (
    <div style={{ paddingTop: '70px' }}>
      <div style={{
        background: '#080813', padding: 'clamp(4rem,8vw,7rem) clamp(1.5rem,4vw,4rem) 3rem',
        textAlign: 'center', borderBottom: '1px solid var(--border)', position: 'relative',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center top, rgba(212,168,83,0.06) 0%, transparent 60%)' }} />
        <div className="label" style={{ marginBottom: '1rem', position: 'relative' }}>Find Us</div>
        <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: 'clamp(3.5rem,7vw,7rem)', lineHeight: 0.95, position: 'relative' }}>Contact</h1>
        <div className="gold-line gold-line-center" style={{ marginTop: '1.25rem' }} />
      </div>

      <section className="section">
        <div className="section-inner" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem' }}>
          {/* Info */}
          <div>
            <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: '2.5rem', marginBottom: '2rem' }}>Get In Touch</h2>

            {[
              { label: 'Address', value: contact.address, link: contact.mapsLink, linkText: 'Get Directions →' },
              { label: 'Phone', value: contact.phoneDisplay, link: `tel:${contact.phone}` },
              { label: 'Email', value: contact.email, link: `mailto:${contact.email}` },
            ].map((item, i) => (
              <div key={i} style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--border)' }}>
                <div className="label" style={{ marginBottom: '0.5rem' }}>{item.label}</div>
                {item.link ? (
                  <a href={item.link} style={{ color: 'var(--primary)', textDecoration: 'none', display: 'block', lineHeight: 1.6 }}
                  >{item.value}</a>
                ) : (
                  <p style={{ color: 'var(--text)', lineHeight: 1.6 }}>{item.value}</p>
                )}
                {item.linkText && <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontSize: '0.8rem', textDecoration: 'none' }}>{item.linkText}</a>}
              </div>
            ))}

            {/* Hours */}
            <div style={{ marginBottom: '2rem' }}>
              <div className="label" style={{ marginBottom: '0.75rem' }}>Hours</div>
              <div style={{ color: 'var(--text-muted)', lineHeight: 2, fontSize: '0.9rem' }}>
                <div><strong style={{ color: 'var(--text)' }}>{hours.weekdayLabel}</strong> — {hours.weekday}</div>
                <div><strong style={{ color: 'var(--text)' }}>{hours.weekendLabel}</strong> — {hours.weekend}</div>
              </div>
            </div>

            {/* WhatsApp */}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ display: 'inline-flex' }}>
              WhatsApp Us
            </a>
          </div>

          {/* Map */}
          <div>
            {contact.mapsEmbed ? (
              <iframe
                src={contact.mapsEmbed}
                width="100%" height="480" style={{ border: 0, borderRadius: '4px', filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
              />
            ) : (
              <div style={{
                height: '480px', background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-muted)', flexDirection: 'column', gap: '1rem',
              }}>
                <div style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Add NEXT_PUBLIC_GOOGLE_MAPS_EMBED in .env</div>
                {contact.mapsLink && (
                  <a href={contact.mapsLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ fontSize: '0.7rem' }}>Open in Google Maps</a>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      <style>{`@media(max-width:768px){.section-inner>div[style*="grid-template-columns: 1fr 1.5fr"]{grid-template-columns:1fr!important;}}`}</style>
    </div>
  );
}
