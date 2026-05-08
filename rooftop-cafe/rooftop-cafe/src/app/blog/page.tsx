import type { Metadata } from 'next';
import { seo, site } from '@/lib/config';
import Link from 'next/link';
import Image from 'next/image';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: `Blog | ${site.name}`,
  description: `Stories, recipes, and behind-the-scenes from ${site.name}.`,
};

const posts = [
  {
    slug: 'best-cocktails-on-the-menu',
    title: 'Our 5 Best Cocktails You Must Try',
    excerpt: 'From the smoky Skyline Negroni to the refreshing Monsoon Mule — here\'s our bartenders\' personal favourites and the stories behind each one.',
    image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800',
    date: 'December 10, 2024',
    category: 'Cocktails',
    readTime: '4 min read',
  },
  {
    slug: 'rooftop-dining-experience',
    title: 'Why Rooftop Dining Feels Different',
    excerpt: 'There\'s something about being above the city — the way the sounds change, the air shifts, and every meal becomes a memory. We explore the psychology of elevated dining.',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800',
    date: 'November 25, 2024',
    category: 'Experience',
    readTime: '5 min read',
  },
  {
    slug: 'planning-private-event',
    title: 'How To Plan The Perfect Private Rooftop Event',
    excerpt: 'From anniversaries to corporate evenings — a step-by-step guide to booking and planning your private event at our rooftop, including decoration ideas and menu customisation.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800',
    date: 'November 5, 2024',
    category: 'Events',
    readTime: '6 min read',
  },
  {
    slug: 'chef-special-short-rib',
    title: 'Behind The Dish: Slow-Braised Short Rib',
    excerpt: 'Our Executive Chef walks us through the 72-hour process behind our most talked-about dish — the bone marrow short rib that\'s been on the menu since day one.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800',
    date: 'October 18, 2024',
    category: 'Food',
    readTime: '5 min read',
  },
  {
    slug: 'sunset-views-mumbai',
    title: 'The Best Sunset Views in Mumbai — And We\'re One of Them',
    excerpt: 'We asked our guests to share their favourite sunset photos from our rooftop. The results were breathtaking. Here are the top 10 shots from 2024.',
    image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=800',
    date: 'October 2, 2024',
    category: 'Experience',
    readTime: '3 min read',
  },
  {
    slug: 'jazz-nights-story',
    title: 'How Friday Jazz Nights Became Our Signature Evening',
    excerpt: 'What started as a one-time experiment three years ago has become the most booked evening of the week. The story of our Jazz Nights, from the first set to now.',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
    date: 'September 14, 2024',
    category: 'Events',
    readTime: '4 min read',
  },
];

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <div style={{ paddingTop: '70px' }}>
      {/* Header */}
      <div style={{
        background: '#080813', padding: 'clamp(4rem,8vw,7rem) clamp(1.5rem,4vw,4rem) 3rem',
        textAlign: 'center', borderBottom: '1px solid var(--border)', position: 'relative',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center top, rgba(212,168,83,0.06) 0%, transparent 60%)' }} />
        <div className="label" style={{ marginBottom: '1rem', position: 'relative' }}>Stories & More</div>
        <h1 style={{ fontFamily: 'var(--font-bebas)', fontSize: 'clamp(3.5rem,7vw,7rem)', lineHeight: 0.95, position: 'relative' }}>Blog</h1>
        <div className="gold-line gold-line-center" style={{ marginTop: '1.25rem' }} />
      </div>

      <section className="section">
        <div className="section-inner">
          {/* Featured Post */}
          <Link href={`/blog/${featured.slug}`} style={{ textDecoration: 'none', display: 'block', marginBottom: '4rem' }}>
            <div style={{
              display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '0',
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: '4px', overflow: 'hidden',
            }} className="featured-post">
              <div style={{ aspectRatio: '16/10', overflow: 'hidden', position: 'relative' }}>
                <Image src={featured.image} alt={featured.title} fill style={{ objectFit: 'cover', transition: 'transform 0.5s' }} />
              </div>
              <div style={{ padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'center' }}>
                  <span className="badge">{featured.category}</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{featured.readTime}</span>
                </div>
                <h2 style={{ fontFamily: 'var(--font-lora)', fontSize: 'clamp(1.3rem,2vw,1.8rem)', fontWeight: 500, lineHeight: 1.3, marginBottom: '1rem', color: 'var(--text)' }}>
                  {featured.title}
                </h2>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.9rem', marginBottom: '1.5rem' }}>{featured.excerpt}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{featured.date}</span>
                  <span style={{ color: 'var(--primary)', fontSize: '0.8rem' }}>Read More →</span>
                </div>
              </div>
            </div>
          </Link>

          {/* Rest of posts */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
            {rest.map((post, i) => (
              <Link key={i} href={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
            <div className="card" style={{ height: '100%' }}>
                  <div style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
                    <Image src={post.image} alt={post.title} width={600} height={338} style={{ objectFit: 'cover', width: '100%', height: '100%', transition: 'transform 0.5s' }} />
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', alignItems: 'center' }}>
                      <span className="badge badge-outline" style={{ fontSize: '0.55rem' }}>{post.category}</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{post.readTime}</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-lora)', fontSize: '1.05rem', fontWeight: 500, lineHeight: 1.4, marginBottom: '0.75rem', color: 'var(--text)' }}>{post.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', lineHeight: 1.6, marginBottom: '1rem' }}>
                      {post.excerpt.substring(0, 120)}...
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{post.date}</span>
                      <span style={{ color: 'var(--primary)', fontSize: '0.78rem' }}>Read →</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .featured-post { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
