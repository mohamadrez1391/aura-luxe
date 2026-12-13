import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from './Icon'
import { useCartStore } from '../lib/store'
import toast from 'react-hot-toast'

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCartStore()

  const handleAdd = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    const ok = await addItem(product.id)
    if (ok) toast.success('به سبد خرید اضافه شد')
  }

  const fmt = (p) => new Intl.NumberFormat('fa-IR').format(p)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={`/product/${product.slug}`} className="product-card group block">
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-surface-container rounded-lg mb-3">
          {product.primary_image?.image ? (
            <img
              src={product.primary_image.image}
              alt={product.primary_image.alt_text || product.name}
              className="product-image w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-surface-container-high">
              <Icon name="checkroom" className="text-on-surface-variant/10" size={56} />
            </div>
          )}

          {/* Gradient overlay */}
          <div className="product-overlay absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          {/* Badge */}
          {product.is_featured && (
            <div className="absolute top-3 right-3 z-10">
              <span className="badge-gold">جدید</span>
            </div>
          )}

          {/* Actions */}
          <div className="product-actions absolute bottom-3 left-3 right-3 z-10 flex gap-2">
            <button
              onClick={handleAdd}
              className="flex-1 bg-primary/90 backdrop-blur-sm text-on-primary py-2.5 rounded-lg
                         font-label text-[10px] uppercase tracking-widest
                         hover:bg-primary transition-colors flex items-center justify-center gap-2"
            >
              <Icon name="shopping_bag" size={14} />
              افزودن
            </button>
            <button
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
              className="bg-white/10 backdrop-blur-sm p-2.5 rounded-lg hover:bg-white/20 transition-colors"
            >
              <Icon name="favorite_border" className="text-white" size={14} />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="space-y-1 px-1">
          <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-[0.15em]">
            {product.category_name || 'مجموعه'}
          </p>
          <h4 className="font-body text-sm text-on-surface group-hover:text-primary transition-colors duration-300 line-clamp-1">
            {product.name_fa || product.name}
          </h4>
          <div className="flex items-center gap-2 pt-0.5">
            <span className="font-label text-xs text-primary font-medium">{fmt(product.price)} تومان</span>
            {product.compare_price && (
              <span className="font-label text-[10px] text-on-surface-variant/50 line-through">
                {fmt(product.compare_price)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
