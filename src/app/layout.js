import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Justin Orfus | Professional Emcee | Man on the Mic',
  description: 'Justin Orfus is a professional emcee with over 20 years of experience hosting weddings, corporate events, and more. Book the Man on the Mic for your next event!',
  keywords: ['emcee', 'MC', 'event host', 'wedding MC', 'corporate events', 'Toronto emcee', 'Justin Orfus'],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
