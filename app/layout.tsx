import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Alex Taylor · Product Designer & Developer',
  description:
    'Personal website for Alex Taylor, showcasing design-led engineering, selected projects, and ways to get in touch.',
  metadataBase: new URL('https://agentic-d6d9e127.vercel.app'),
  openGraph: {
    title: 'Alex Taylor · Product Designer & Developer',
    description:
      'Design-led engineer crafting thoughtful product experiences across web and mobile.',
    url: 'https://agentic-d6d9e127.vercel.app',
    siteName: 'Alex Taylor',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alex Taylor · Product Designer & Developer',
    description: 'Design-led engineer crafting thoughtful product experiences across web and mobile.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased">
      <body>
        <div className="noise" aria-hidden />
        <div className="app-shell">{children}</div>
      </body>
    </html>
  );
}
