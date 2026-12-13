import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'

export default function Wishlist() {
  return (
    <div className="pt-28 pb-24 max-w-container mx-auto px-edge-mobile md:px-edge-desktop min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-20"
      >
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Icon name="favorite" className="text-primary" size={32} filled />
        </div>
        <h1 className="font-display text-3xl text-on-surface mb-3">علاقه‌مندی‌های شما</h1>
        <p className="font-body text-sm text-on-surface-variant max-w-md mx-auto mb-8">
          محصولات مورد علاقه خود را اینجا ذخیره کنید تا بعداً به آن‌ها دسترسی داشته باشید.
        </p>
        <Link to="/collections" className="btn-gold inline-block">
          کاوش در مجموعه
        </Link>
      </motion.div>
    </div>
  )
}
