import type { Metadata } from 'next'
import './globals.css'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingCallBtn from './components/FloatingCallBtn'
import CartDrawer from './components/CartDrawer'
import ToastContainer from './components/ToastContainer'
import AuthModal from './components/AuthModal'
import CheckoutModal from './components/CheckoutModal'
import { CartProvider } from './lib/store/CartContext'
import { AuthProvider } from './lib/store/AuthContext'
import { UIProvider } from './lib/store/UIContext'

export const metadata: Metadata = {
  title: 'Борідний — Преміум Барбершоп у Києві',
  description: 'Борідний — преміум барбершоп на Оболонському проспекті, 40. Стрижки, борода, гоління. Відчинено 24/7. Тел: +380738258528',
  openGraph: {
    title: 'Борідний — Преміум Барбершоп',
    description: 'Стиль починається з правильної стрижки. Оболонь, Київ.',
    type: 'website',
    locale: 'uk_UA',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'HairSalon',
              name: 'Борідний Барбершоп',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Оболонський проспект, 40',
                addressLocality: 'Київ',
                addressCountry: 'UA',
              },
              telephone: '+380738258528',
              openingHours: 'Mo-Su 00:00-24:00',
              priceRange: '$$',
            }),
          }}
        />
      </head>
      <body>
        <AuthProvider>
          <CartProvider>
            <UIProvider>
              <Header />
              <main>{children}</main>
              <Footer />
              <FloatingCallBtn />
              <CartDrawer />
              <AuthModal />
              <CheckoutModal />
              <ToastContainer />
            </UIProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
