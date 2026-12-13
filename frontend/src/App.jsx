import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AIFAB from './components/AIFAB'
import Home from './pages/Home'
import Collections from './pages/Collections'
import ProductDetail from './pages/ProductDetail'
import AIStylist from './pages/AIStylist'
import Cart from './pages/Cart'
import Dashboard from './pages/Dashboard'
import Auth from './pages/Auth'
import About from './pages/About'
import Contact from './pages/Contact'
import Wishlist from './pages/Wishlist'
import SizeGuide from './pages/SizeGuide'

function Layout({ children }) {
  const location = useLocation()
  const noLayout = ['/auth', '/ai-stylist'].includes(location.pathname)

  if (noLayout) return <>{children}</>

  return (
    <>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <AIFAB />
    </>
  )
}

function AppRoutes() {
  const location = useLocation()

  return (
    <Layout>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/product/:slug" element={<ProductDetail />} />
          <Route path="/ai-stylist" element={<AIStylist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/size-guide" element={<SizeGuide />} />
        </Routes>
      </AnimatePresence>
    </Layout>
  )
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-on-background font-body">
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1e2021',
              color: '#e8e6e3',
              border: '1px solid rgba(212, 175, 55, 0.15)',
              borderRadius: '2px',
              fontFamily: 'Vazirmatn, sans-serif',
              fontSize: '13px',
            },
            success: {
              iconTheme: { primary: '#d4af37', secondary: '#1a1200' },
            },
          }}
        />
        <AppRoutes />
      </div>
    </Router>
  )
}
