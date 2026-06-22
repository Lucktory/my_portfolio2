import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Marcus Wong | Python Engineer & AI Specialist',
  description: 'Python Engineer specializing in AI Bots, NLP, and Backend Systems. 15 years experience. Based in Singapore. Open to remote contracts.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
