import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'YieldTip - Turn Social Engagement into Yield-Backed Rewards',
  description: 'A Base MiniApp that allows creators to automatically tip engagement on their social posts with yield-optimized USDC.',
  keywords: ['Base', 'MiniApp', 'DeFi', 'Social', 'Tipping', 'Yield', 'USDC'],
  openGraph: {
    title: 'YieldTip',
    description: 'Turn your social engagement into yield-backed rewards',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
