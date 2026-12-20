import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';
import { ENV } from '@/config/env';
import { ThemeProvider } from '@/context/ThemeContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(ENV.SITE_URL),
  openGraph: { type: 'website', siteName: 'Sultan Abbas' },
  twitter: { card: 'summary_large_image' },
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

export const viewport: Viewport = { themeColor: '#e7e7e7' };

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {/* Apply the saved theme before first paint so dark mode does not flash light. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(localStorage.getItem('msa-theme')==='dark')document.body.dataset.theme='dark'}catch(e){}"
          }}
        />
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
