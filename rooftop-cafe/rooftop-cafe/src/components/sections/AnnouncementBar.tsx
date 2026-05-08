'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { announcements } from '@/lib/config';

export default function AnnouncementBar() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (announcements.length <= 1) return;
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx(i => (i + 1) % announcements.length);
        setVisible(true);
      }, 400);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  if (!announcements.length) return null;
  const current = announcements[idx];

  return (
    <div style={{
      background: '#080813',
      borderBottom: '1px solid rgba(212,168,83,0.2)',
      padding: '0.5rem 1rem',
      textAlign: 'center',
      fontSize: '0.72rem',
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'rgba(245,240,232,0.7)',
      transition: 'opacity 0.4s ease',
      opacity: visible ? 1 : 0,
      position: 'relative',
      zIndex: 1000,
    }}>
      <Link href={current.link} style={{ color: 'inherit', textDecoration: 'none' }}>
        {current.text}
        <span style={{ color: 'var(--primary)', marginLeft: '0.5rem' }}>→</span>
      </Link>
    </div>
  );
}
