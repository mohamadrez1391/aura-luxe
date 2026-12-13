import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Icon from '../components/Icon'
import { useCartStore } from '../lib/store'

export default function Cart() {
  const { items, totalPrice, totalItems, fetchCart, updateItem, removeItem } = useCartStore()

  useEffect(() => {
    fetchCart()
  }, [])

  const formatPrice = (price) => new Intl.NumberFormat('fa-IR').format(price)

  return (
    <div className="pt-28 pb-24 px-edge-mobile md:px-edge-desktop max-w-container mx-auto min-h-screen">
      {/* Header */}
      <header className="mb-12">
        <h1 className="font-display text-3xl md:text-4xl text-on-surface mb-2">سبد خرید شما</h1>
        <p className="font-body text-sm text-on-surface-variant">
          انتخاب‌های منحصر به فرد شما برای یک استایل متمایز.
        </p>
      </header>

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <Icon name="shopping_bag" className="text-on-surface-variant/20 mx-auto mb-6" size={64} />
          <h2 className="font-display text-xl text-on-surface mb-2">سبد خرید شما خالی است</h2>
          <p className="font-body text-sm text-on-surface-variant mb-6">
            محصولات ما را کاوش کنید و چیزی که دوست دارید پیدا کنید.
          </p>
          <Link to="/collections" className="btn-primary inline-block">
            مشاهده مجموعه
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Cart Items */}
          <section className="lg:col-span-8 space-y-4">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  exit={{ opacity: 0, x: -100 }}
                  className="flex flex-col md:flex-row gap-4 p-4 glass-panel rounded-lg hover:shadow-2xl transition-all duration-500"
                >
                  <div className="w-full md:w-40 h-48 overflow-hidden rounded-sm">
                    {item.product?.primary_image?.image ? (
                      <img
                        src={item.product.primary_image.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full bg-surface-container-high flex items-center justify-center">
                        <Icon name="image" className="text-on-surface-variant/20" size={32} />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-display text-lg text-on-surface">
                          {item.product?.name_fa || item.product?.name}
                        </h3>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="hover:text-error transition-colors"
                        >
                          <Icon name="close" className="text-on-surface-variant" />
                        </button>
                      </div>
                      <span className="font-label text-[10px] text-primary uppercase tracking-widest">
                        {item.product?.category_name || 'مجموعه'}
                      </span>
                    </div>

                    <div className="flex justify-between items-end mt-4">
                      <div className="flex items-center border border-outline-variant">
                        <button
                          onClick={() => updateItem(item.id, item.quantity - 1)}
                          className="p-2 hover:bg-surface-variant transition-colors"
                        >
                          <Icon name="remove" className="text-sm" />
                        </button>
                        <span className="px-4 font-body text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateItem(item.id, item.quantity + 1)}
                          className="p-2 hover:bg-surface-variant transition-colors"
                        >
                          <Icon name="add" className="text-sm" />
                        </button>
                      </div>
                      <div className="text-left">
                        <span className="font-display text-lg text-primary">
                          {formatPrice(item.subtotal)}
                        </span>
                        <span className="font-label text-xs text-on-surface-variant mr-1">تومان</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Promo Code */}
            <div className="mt-8 p-6 border border-outline-variant rounded-lg">
              <label className="block font-label text-xs text-on-surface-variant mb-3 uppercase tracking-widest">
                کوپن تخفیف
              </label>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="کد تخفیف خود را وارد کنید"
                  className="flex-1 bg-transparent border-b border-outline py-2 focus:border-primary focus:ring-0 transition-all outline-none font-body text-sm"
                />
                <button className="px-6 py-2 border border-secondary text-secondary font-label text-xs hover:bg-secondary hover:text-on-secondary transition-all duration-300">
                  اعمال کد
                </button>
              </div>
            </div>
          </section>

          {/* Order Summary */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 glass-panel p-6 rounded-lg">
              <h2 className="font-display text-lg text-on-surface mb-6 border-b border-outline-variant pb-4">
                خلاصه سفارش
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="font-body text-sm text-on-surface-variant">جمع جزء</span>
                  <span className="font-body text-sm text-on-surface">{formatPrice(totalPrice)} تومان</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-body text-sm text-on-surface-variant">هزینه ارسال</span>
                  <span className="font-body text-sm text-on-surface">رایگان (ویژه Aura)</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-body text-sm text-on-surface-variant">مالیات</span>
                  <span className="font-body text-sm text-on-surface">۰ تومان</span>
                </div>
                <div className="editorial-line my-4" />
                <div className="flex justify-between items-end">
                  <span className="font-display text-lg text-on-surface">مبلغ کل</span>
                  <div className="text-left">
                    <span className="font-display text-xl text-primary">{formatPrice(totalPrice)}</span>
                    <span className="font-label text-xs text-on-surface-variant mr-1">تومان</span>
                  </div>
                </div>
              </div>

              <button className="w-full mt-8 py-4 bg-primary text-on-primary-container font-label text-xs uppercase tracking-[0.2em] hover:bg-primary-fixed-dim hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-xl shadow-primary/10">
                تکمیل و پرداخت نهایی
              </button>

              <div className="mt-6 space-y-3">
                {[
                  { icon: 'verified', text: 'تضمین اصالت کالا' },
                  { icon: 'local_shipping', text: 'ارسال امن و اختصاصی' },
                  { icon: 'lock', text: 'درگاه پرداخت امن بانکی' },
                ].map((f) => (
                  <div key={f.text} className="flex items-center gap-3 text-on-surface-variant">
                    <Icon name={f.icon} className="text-primary" size={18} />
                    <span className="font-label text-xs">{f.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
