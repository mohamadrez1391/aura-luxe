import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Icon from './Icon'
import { useCartStore, useAuthStore } from '../lib/store'

const navLinks = [
  { path: '/collections', label: 'مجموعه‌ها', en: 'COLLECTIONS' },
  { path: '/collections?sort=newest', label: 'جدیدترین‌ها', en: 'NEW IN' },
  { path: '/collections?filter=bestseller', label: 'پرفروش‌ها', en: 'BESTSELLERS' },
  { path: '/size-guide', label: 'راهنمای سایز', en: 'SIZE GUIDE' },
  { path: '/about', label: 'درباره ما', en: 'ABOUT' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()
  const { totalItems, fetchCart } = useCartStore()
  const { isAuthenticated } = useAuthStore()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    fetchCart()
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
  }, [location])

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 w-full z-50 transition-all duration-700 ${
          scrolled
            ? 'glass-strong py-3 shadow-[0_4px_30px_-10px_rgba(0,0,0,0.5)]'
            : 'bg-surface/60 py-5 backdrop-blur-xl'
        }`}
      >
        <div className="flex justify-between items-center px-5 md:px-edge max-w-container mx-auto">
          {/* Mobile Menu */}
          <button
            className="md:hidden p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <Icon name={mobileOpen ? 'close' : 'menu'} className="text-on-surface" size={22} />
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="font-display text-2xl md:text-[28px] gold-text tracking-tight">
              Soheil
            </span>
            <span className="hidden md:block font-label text-[9px] text-on-surface-variant uppercase tracking-[0.4em] mt-1">
              Boutique
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${location.pathname === link.path.split('?')[0] ? 'active' : ''}`}
              >
                {link.en}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 hover:text-primary transition-colors"
            >
              <Icon name="search" className="text-on-surface-variant" size={20} />
            </button>

            <Link to={isAuthenticated ? '/dashboard' : '/auth'} className="p-2 hover:text-primary transition-colors hidden md:block">
              <Icon name="person_outline" className="text-on-surface-variant" size={20} />
            </Link>

            <Link to="/wishlist" className="p-2 hover:text-primary transition-colors hidden md:block">
              <Icon name="favorite_border" className="text-on-surface-variant" size={20} />
            </Link>

            <Link to="/cart" className="relative p-2">
              <Icon name="shopping_bag" className="text-on-surface-variant hover:text-primary transition-colors" size={20} />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 bg-primary text-on-primary text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                >
                  {totalItems}
                </motion.span>
              )}
            </Link>
          </div>
        </div>

        {/* Search Overlay */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden border-t border-white/5"
            >
              <div className="px-5 md:px-edge py-6 max-w-container mx-auto">
                <div className="relative max-w-xl mx-auto">
                  <input
                    type="text"
                    placeholder="جستجوی محصولات..."
                    autoFocus
                    className="input-luxury text-center text-lg py-4"
                  />
                  <Icon name="search" className="absolute left-2 top-1/2 -translate-y-1/2 text-on-surface-variant/30" size={20} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-72 glass-strong z-50 md:hidden"
            >
              <div className="p-6 pt-20 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block py-3 font-body text-sm border-b border-white/5 transition-colors ${
                      location.pathname === link.path.split('?')[0]
                        ? 'text-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-6 space-y-3">
                  <Link to={isAuthenticated ? '/dashboard' : '/auth'} className="block py-2 text-sm text-on-surface-variant hover:text-primary transition-colors">
                    <Icon name="person_outline" className="ml-2" size={18} /> حساب کاربری
                  </Link>
                  <Link to="/wishlist" className="block py-2 text-sm text-on-surface-variant hover:text-primary transition-colors">
                    <Icon name="favorite_border" className="ml-2" size={18} /> علاقه‌مندی‌ها
                  </Link>
                  <Link to="/contact" className="block py-2 text-sm text-on-surface-variant hover:text-primary transition-colors">
                    <Icon name="mail_outline" className="ml-2" size={18} /> تماس با ما
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
