import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });

export const metadata: Metadata = {
  title: 'Muhammad Sultan Abbas | AI & Software Engineer, 3D Artist',
  description: 'Portfolio of Muhammad Sultan Abbas - AI & Software Engineer, RAG & Agentic AI Specialist, and 3D Generalist.',
  keywords: ['Muhammad Sultan Abbas', 'AI Engineer', 'Software Engineer', '3D Generalist', 'LangChain', 'LangGraph', 'Next.js', 'React', 'Blender'],
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' }
    ],
    shortcut: ['/icon.svg'],
    apple: [
      { url: '/icon.svg', type: 'image/svg+xml' }
    ]
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <ThemeProvider>
          <div className="page">
            <Navbar />
            <main>
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
