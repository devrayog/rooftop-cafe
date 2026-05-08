import { NextResponse } from 'next/server';
import { site, contact, hours, llmsDescription } from '@/lib/config';

export async function GET() {
  const content = `# ${site.name}

${llmsDescription || site.description}

## Business Information
- Name: ${site.name}
- Tagline: ${site.tagline}
- Established: ${site.established}
- City: ${site.city}
- Phone: ${contact.phone}
- Email: ${contact.email}
- Address: ${contact.address}
- Website: ${site.url}

## Hours
- ${hours.weekdayLabel}: ${hours.weekday}
- ${hours.weekendLabel}: ${hours.weekend}
${hours.closedDay ? `- Closed: ${hours.closedDay}` : ''}

## Pages
- Homepage: ${site.url}/
- Menu: ${site.url}/menu
- Gallery: ${site.url}/gallery
- Events: ${site.url}/events
- About: ${site.url}/about
- Contact: ${site.url}/contact
- Reservations: ${site.url}/reservations
`;

  return new NextResponse(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
