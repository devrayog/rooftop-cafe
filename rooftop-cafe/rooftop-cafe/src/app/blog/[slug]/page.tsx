import type { Metadata } from 'next';
import { site, whatsappLink } from '@/lib/config';
import Link from 'next/link';
import Image from 'next/image';

const posts: Record<string, {
  title: string; excerpt: string; image: string; date: string;
  category: string; readTime: string; content: string;
}> = {
  'best-cocktails-on-the-menu': {
    title: 'Our 5 Best Cocktails You Must Try',
    excerpt: 'From the smoky Skyline Negroni to the refreshing Monsoon Mule — our bartenders\' personal favourites.',
    image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=1200',
    date: 'December 10, 2024', category: 'Cocktails', readTime: '4 min read',
    content: `<p>Every great rooftop deserves great cocktails. At The Sky Garden, our bar program has been one of the most talked-about aspects of the experience since the day we opened.</p><p>We sat down with our Head Bartender to get the inside story on the five cocktails that define us.</p><h3>1. Skyline Negroni</h3><p>Our signature. A classic Negroni elevated with Sipsmith gin, hand-selected Campari, and a smoked orange peel that's torched tableside. The smoke rises as you watch the city lights come on. It's theatrical and delicious.</p><h3>2. Monsoon Mule</h3><p>Born during Mumbai's monsoon season, this is our most refreshing drink. Ginger vodka, kaffir lime, lemongrass shrub, ginger beer, and a sliver of candied ginger. It tastes like rain on a warm evening.</p><h3>3. Midnight Espresso Martini</h3><p>Cold brew espresso, vanilla vodka, Kahlúa, and a thick espresso foam. Best ordered after dinner when the city starts to slow down but you're not ready to leave.</p><h3>4. The Bandra Fizz</h3><p>A house creation named for our neighbourhood. Elderflower, lime, mint, cucumber, and a splash of tonic. Light, floral, perfect for a long evening.</p><h3>5. Ember Old Fashioned</h3><p>Woodford Reserve, demerara syrup, and Angostura bitters, served over a large hand-carved ice sphere. Simple, perfect, never boring.</p><p>All five are available every evening. Ask your server for the bartender's seasonal recommendation — they change with the weather.</p>`,
  },
  'rooftop-dining-experience': {
    title: 'Why Rooftop Dining Feels Different',
    excerpt: 'There\'s something about being above the city — the way the sounds change, the air shifts, and every meal becomes a memory.',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200',
    date: 'November 25, 2024', category: 'Experience', readTime: '5 min read',
    content: `<p>There is a measurable difference in how people feel when they eat above the ground. Research on spatial psychology suggests that elevated environments produce a mild sense of separation from everyday stress — the mind shifts because the perspective shifts.</p><p>At The Sky Garden, we've watched this happen thousands of times. A couple arrives tense from a long day, sits down, looks out at the city, and the conversation changes. The shoulders drop. The laughter comes easier.</p><h3>The Sound Changes</h3><p>Street noise becomes ambient sound. The city transforms from something you're inside to something you're observing. This mental shift is subtle but profound — it's why so many of our guests describe dinners here as "resetting."</p><h3>The Light Is Different</h3><p>On the 14th floor, you catch the last light of the day at an angle that doesn't reach the street. Sunset here lasts longer — the sky cycles from gold to amber to deep indigo while you're still on your first course.</p><h3>What This Means For A Meal</h3><p>People eat more slowly here. They order dessert more often. They stay longer. Our average table time is 20 minutes longer than comparable ground-level restaurants. We believe that's the view doing its work — making people want to stay inside the moment a little longer.</p>`,
  },
};

// Fallback for slugs not in the map
function getPost(slug: string) {
  return posts[slug] ?? {
    title: 'Blog Post', excerpt: '', readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200',
    date: 'December 2024', category: 'Stories',
    content: '<p>This blog post is coming soon. Check back for updates from our team.</p>',
  };
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = getPost(params.slug);
  return {
    title: `${post.title} | ${site.name}`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);

  return (
    <div style={{ paddingTop: '70px' }}>
      {/* Hero */}
      <div style={{ position: 'relative', height: '50vh', minHeight: '400px', overflow: 'hidden' }}>
        <Image src={post.image} alt={post.title} fill style={{ objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(13,13,26,0.3), rgba(13,13,26,0.85))' }} />
        <div style={{
          position: 'absolute', bottom: '3rem', left: 0, right: 0,
          padding: '0 clamp(1.5rem,4vw,4rem)', maxWidth: '800px', margin: '0 auto',
        }}>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'center' }}>
            <span className="badge">{post.category}</span>
            <span style={{ fontSize: '0.72rem', color: 'rgba(245,240,232,0.6)' }}>{post.readTime}</span>
            <span style={{ fontSize: '0.72rem', color: 'rgba(245,240,232,0.6)' }}>{post.date}</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-lora)', fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', fontWeight: 500, lineHeight: 1.2 }}>{post.title}</h1>
        </div>
      </div>

      {/* Content */}
      <section className="section">
        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          <p style={{ fontFamily: 'var(--font-lora)', fontStyle: 'italic', fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '2.5rem', borderLeft: '2px solid var(--primary)', paddingLeft: '1.5rem' }}>
            {post.excerpt}
          </p>
          <div
            style={{ fontFamily: 'var(--font-lora)', lineHeight: 1.9, color: 'rgba(245,240,232,0.85)', fontSize: '1rem' }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* CTA */}
          <div style={{
            marginTop: '3rem', padding: '2rem', background: 'var(--surface)',
            border: '1px solid var(--border)', borderRadius: '4px', textAlign: 'center',
          }}>
            <p style={{ fontFamily: 'var(--font-lora)', fontStyle: 'italic', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Experience it in person — reserve your table at {site.name}.
            </p>
            <Link href="/reservations" className="btn btn-primary">Reserve a Table</Link>
          </div>

          {/* Back */}
          <div style={{ marginTop: '2.5rem' }}>
            <Link href="/blog" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              ← Back to Blog
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .blog-content p { margin-bottom: 1.5rem; }
        .blog-content h3 { font-family: var(--font-bebas); font-size: 1.6rem; color: var(--primary); margin: 2rem 0 0.75rem; letter-spacing: 0.04em; }
      `}</style>
    </div>
  );
}
