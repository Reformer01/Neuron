import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Neuron Enterprise',
  description: 'Experience the next generation of AI-driven automation.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground overflow-x-hidden">
        <div className="fixed inset-0 pointer-events-none z-[0] bg-noise opacity-40 mix-blend-overlay"></div>
        <div className="fixed top-0 left-0 w-full h-[800px] bg-hero-glow pointer-events-none z-[0]"></div>
        {children}
      </body>
    </html>
  );
}
