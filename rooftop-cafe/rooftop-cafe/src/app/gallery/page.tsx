import type { Metadata } from 'next';
import { seo, galleryImages, social } from '@/lib/config';
import Image from 'next/image';

export const metadata: Metadata = {
  title: seo.pages.gallery.title,
  description: seo.pages.gallery.desc,
};

export default function GalleryPage() {
  return (
    <div style={{ paddingTop: '70px' }}>
      <div style={{
        background: '#080813', padding: 'clamp(4rem,8vw,7rem) clamp(1.5rem,4vw,4rem) 3rem',
        textAlign: 'center', borderBottom: '1px solid var(--border)', position: 'relative',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center top, rgba(212,168,83,0.06) 0%, transparent 60%)' }} />
        <div className="label" style={{ marginBottom: '1rem', position: 'relative' }}>Visual Story</div>
        <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: 'clamp(3.5rem,7vw,7rem)', lineHeight: 0.95, position: 'relative' }}>Gallery</h1>
        <div className="gold-line gold-line-center" style={{ marginTop: '1.25rem' }} />
      </div>

      <section className="section">
        <div className="section-inner">
          <div style={{
            columns: '3 250px', gap: '1rem',
          }}>
            {galleryImages.map((img, i) => (
              <div key={i} style={{
                breakInside: 'avoid', marginBottom: '1rem', overflow: 'hidden',
                borderRadius: '2px', border: '1px solid var(--border)',
              }} className="gallery-item">
                <Image
                  src={img.url} alt={img.alt} width={600} height={400}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            ))}
          </div>

          {social.instagram && (
            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontFamily: 'var(--font-lora)', fontStyle: 'italic' }}>
                Follow us on Instagram for daily moments
              </p>
              <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                {social.instagramHandle} on Instagram
              </a>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
