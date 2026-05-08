import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', textAlign: 'center',
      padding: '2rem', background: 'var(--bg)', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, rgba(212,168,83,0.05) 0%, transparent 70%)',
      }} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          fontFamily: 'var(--font-bebas)', fontSize: 'clamp(8rem,20vw,16rem)',
          color: 'rgba(212,168,83,0.12)', lineHeight: 1, marginBottom: '-1rem',
        }}>404</div>
        <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: 'clamp(2rem,4vw,3.5rem)', marginBottom: '1rem' }}>
          Table Not Found
        </h1>
        <p style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-lora)', fontStyle: 'italic', marginBottom: '2.5rem', maxWidth: '400px' }}>
          This page has floated off the rooftop. Let us take you somewhere warmer.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" className="btn btn-primary">Go Home</Link>
          <Link href="/reservations" className="btn btn-outline">Reserve a Table</Link>
        </div>
      </div>
    </div>
  );
}
