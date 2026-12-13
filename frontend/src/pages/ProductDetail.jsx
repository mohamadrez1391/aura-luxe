import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Icon from '../components/Icon'
import ProductCard from '../components/ProductCard'
import { useProductStore, useCartStore } from '../lib/store'
import toast from 'react-hot-toast'

export default function ProductDetail() {
  const { slug } = useParams()
  const { currentProduct, fetchProduct, loading } = useProductStore()
  const { addItem } = useCartStore()
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    fetchProduct(slug)
    window.scrollTo(0, 0)
  }, [slug])

  const handleAddToCart = async () => {
    if (!currentProduct) return
    const success = await addItem(currentProduct.id, quantity)
    if (success) toast.success('به سبد خرید اضافه شد')
  }

  const formatPrice = (price) => new Intl.NumberFormat('fa-IR').format(price)

  if (loading || !currentProduct) {
    return (
      <div className="pt-28 pb-24 max-w-container mx-auto px-edge-mobile md:px-edge-desktop">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 animate-pulse">
          <div className="aspect-[3/4] bg-surface-container-high rounded-sm" />
          <div className="space-y-4">
            <div className="h-8 bg-surface-container-high rounded w-3/4" />
            <div className="h-4 bg-surface-container-high rounded w-1/2" />
            <div className="h-20 bg-surface-container-high rounded" />
          </div>
        </div>
      </div>
    )
  }

  const images = currentProduct.images || []

  return (
    <div className="pt-28 pb-24 max-w-container mx-auto px-edge-mobile md:px-edge-desktop">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 font-label text-xs text-on-surface-variant mb-8">
        <Link to="/" className="hover:text-primary transition-colors">خانه</Link>
        <Icon name="chevron_right" className="text-[10px] rotate-180" />
        <Link to="/collections" className="hover:text-primary transition-colors">مجموعه‌ها</Link>
        <Icon name="chevron_right" className="text-[10px] rotate-180" />
        <span className="text-on-surface">{currentProduct.name_fa || currentProduct.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="aspect-[3/4] bg-surface-container rounded-sm overflow-hidden"
            >
              {images[selectedImage] ? (
                <img
                  src={images[selectedImage].image}
                  alt={currentProduct.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Icon name="image" className="text-on-surface-variant/20" size={64} />
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {images.length > 1 && (
            <div className="flex gap-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-sm overflow-hidden border-2 transition-all ${
                    selectedImage === i ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img.image} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div>
            <span className="font-label text-xs text-primary uppercase tracking-[0.2em]">
              {currentProduct.category?.name_fa || currentProduct.category?.name}
            </span>
            <h1 className="font-display text-3xl md:text-4xl text-on-surface mt-2">
              {currentProduct.name_fa || currentProduct.name}
            </h1>
          </div>

          <div className="flex items-baseline gap-4">
            <span className="font-display text-2xl text-primary">
              {formatPrice(currentProduct.price)} تومان
            </span>
            {currentProduct.compare_price && (
              <span className="font-body text-sm text-on-surface-variant line-through">
                {formatPrice(currentProduct.compare_price)}
              </span>
            )}
          </div>

          <div className="editorial-line" />

          <p className="font-body text-sm text-on-surface-variant leading-relaxed">
            {currentProduct.description_fa || currentProduct.description}
          </p>

          {/* Quantity */}
          <div className="space-y-2">
            <span className="font-label text-xs text-on-surface uppercase tracking-widest">تعداد</span>
            <div className="flex items-center border border-outline-variant w-fit">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-surface-variant transition-colors"
              >
                <Icon name="remove" className="text-sm" />
              </button>
              <span className="px-6 font-body text-sm">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 hover:bg-surface-variant transition-colors"
              >
                <Icon name="add" className="text-sm" />
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className="w-full btn-primary flex items-center justify-center gap-2 py-4"
          >
            <Icon name="shopping_bag" className="text-sm" />
            افزودن به سبد خرید
          </button>

          {/* Features */}
          <div className="space-y-3 pt-4">
            {[
              { icon: 'verified', text: 'تضمین اصالت کالا' },
              { icon: 'local_shipping', text: 'ارسال رایگان ویژه اعضای Aura' },
              { icon: 'lock', text: 'درگاه پرداخت امن' },
            ].map((f) => (
              <div key={f.text} className="flex items-center gap-3 text-on-surface-variant">
                <Icon name={f.icon} className="text-primary" size={18} />
                <span className="font-label text-xs">{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
