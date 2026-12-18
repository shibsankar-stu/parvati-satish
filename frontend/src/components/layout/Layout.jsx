import { Outlet } from 'react-router-dom'
import AnnouncementBar from '../AnnouncementBar'
import Header from '../Header'
import Footer from '../Footer'
import CartDrawer from '../CartDrawer'
import WhatsAppButton from '../WhatsAppButton'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-cream"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <WhatsAppButton />
    </div>
  )
}
