import Link from 'next/link';
import { site, contact, social, hours, nav, footer, whatsappLink } from '@/lib/config';

export default function Footer() {
  return (
    <footer style={{
      background: '#080813',
      borderTop: '1px solid rgba(212,168,83,0.15)',
      padding: 'clamp(3rem,6vw,6rem) clamp(1.5rem,4vw,4rem) 2rem',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem',
        }}>
          {/* Brand */}
          <div>
            <div style={{ fontFamily: 'var(--font-bebas)', fontSize: '2rem', color: 'var(--primary)', marginBottom: '1rem', letterSpacing: '0.06em' }}>
              {site.name}
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '1.5rem', fontFamily: 'var(--font-lora)', fontStyle: 'italic' }}>
              "{footer.tagline}"
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {social.instagram && <a href={social.instagram} target="_blank" rel="noopener noreferrer" style={iconStyle}>IG</a>}
              {social.facebook && <a href={social.facebook} target="_blank" rel="noopener noreferrer" style={iconStyle}>FB</a>}
              {social.zomato && <a href={social.zomato} target="_blank" rel="noopener noreferrer" style={iconStyle}>ZO</a>}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={footerHeading}>Explore</h4>
            <ul style={{ listStyle: 'none' }}>
              {nav.links.map(link => (
                <li key={link.href} style={{ marginBottom: '0.75rem' }}>
                  <Link href={link.href} style={footerLink}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 style={footerHeading}>Hours</h4>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 2 }}>
              <div><span style={{ color: 'var(--text)' }}>{hours.weekdayLabel}</span></div>
              <div>{hours.weekday}</div>
              <div style={{ marginTop: '0.5rem' }}><span style={{ color: 'var(--text)' }}>{hours.weekendLabel}</span></div>
              <div>{hours.weekend}</div>
              {hours.closedDay && <div style={{ marginTop: '0.5rem', color: 'var(--accent)' }}>Closed on {hours.closedDay}</div>}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={footerHeading}>Find Us</h4>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 2 }}>
              <div>{contact.address}</div>
              <a href={`tel:${contact.phone}`} style={{ color: 'var(--primary)', textDecoration: 'none', display: 'block', marginTop: '0.75rem' }}>{contact.phoneDisplay}</a>
              <a href={`mailto:${contact.email}`} style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>{contact.email}</a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ marginTop: '1rem', padding: '0.5rem 1rem', fontSize: '0.7rem', display: 'inline-flex' }}>
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(212,168,83,0.1)',
          paddingTop: '1.5rem',
          display: 'flex', flexWrap: 'wrap', gap: '1rem',
          justifyContent: 'space-between', alignItems: 'center',
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{footer.copyright}</p>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <Link href="/sitemap.xml" style={{ color: 'var(--text-muted)', fontSize: '0.7rem', textDecoration: 'none' }}>Sitemap</Link>
            <Link href="/robots.txt" style={{ color: 'var(--text-muted)', fontSize: '0.7rem', textDecoration: 'none' }}>Robots</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

const footerHeading: React.CSSProperties = {
  fontFamily: 'var(--font-dm)', fontSize: '0.65rem', letterSpacing: '0.2em',
  textTransform: 'uppercase', color: 'var(--primary)', marginBottom: '1.25rem', fontWeight: 600,
};
const footerLink: React.CSSProperties = {
  color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem',
  transition: 'color 0.3s',
};
const iconStyle: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  width: '36px', height: '36px', border: '1px solid rgba(212,168,83,0.3)',
  color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.7rem',
  letterSpacing: '0.05em', fontWeight: 600, transition: 'all 0.3s',
  borderRadius: '2px',
};
