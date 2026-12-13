import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import Icon from '../components/Icon'
import ProductCard from '../components/ProductCard'
import { useProductStore } from '../lib/store'

export default function Home() {
  const { featuredProducts, fetchFeatured } = useProductStore()
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 500], [0, 150])
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0])

  useEffect(() => {
    fetchFeatured()
  }, [])

  return (
    <div>
      {/* ═══ Hero ═══ */}
      <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1600&q=85"
            alt="Soheil Boutique"
            className="w-full h-full object-cover scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-surface/20" />
          <div className="absolute inset-0 bg-gradient-to-l from-surface/80 via-transparent to-transparent" />
        </motion.div>

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 max-w-container mx-auto px-5 md:px-edge w-full">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-[1px] bg-primary" />
                <span className="font-label text-[10px] text-primary uppercase tracking-[0.4em]">
                  مجموعه جدید
                </span>
              </div>

              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-on-surface leading-[1.1] mb-6">
                زیبایی
                <br />
                <span className="gold-text italic">جاودانه</span>
              </h1>

              <p className="font-body text-base text-on-surface-variant max-w-md mb-10 leading-relaxed">
                مجموعه جدید بوتیک سهیل با طراحی‌های منحصر به فرد و پارچه‌های لوکس، تعریفی نو از مد ارائه می‌دهد.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/collections" className="btn-gold inline-flex items-center gap-3">
                  مشاهده مجموعه
                  <Icon name="arrow_back" size={16} />
                </Link>
                <Link to="/ai-stylist" className="btn-outline-gold inline-flex items-center gap-2">
                  <Icon name="auto_awesome" size={16} filled />
                  استایلیست هوشمند
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center gap-2"
          >
            <span className="font-label text-[9px] text-on-surface-variant/40 uppercase tracking-[0.3em]">
              اسکرول
            </span>
            <div className="w-px h-8 bg-gradient-to-b from-primary/50 to-transparent" />
          </motion.div>
        </motion.div>
      </section>

      {/* ═══ Features Strip ═══ */}
      <section className="py-6 border-y border-white/5 bg-surface-container-low/30">
        <div className="max-w-container mx-auto px-5 md:px-edge">
          <div className="flex justify-between items-center overflow-x-auto gap-8 md:gap-0">
            {[
              { icon: 'local_shipping', text: 'ارسال رایگان' },
              { icon: 'verified', text: 'تضمین اصالت' },
              { icon: 'auto_awesome', text: 'مشاوره AI' },
              { icon: 'support_agent', text: 'پشتیبانی ۲۴/۷' },
              { icon: 'autorenew', text: 'بازگشت ۷ روزه' },
            ].map((f, i) => (
              <div key={f.text} className="flex items-center gap-2 shrink-0">
                <Icon name={f.icon} className="text-primary/60" size={16} />
                <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-wider whitespace-nowrap">
                  {f.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Featured Products ═══ */}
      <section className="py-20 md:py-28">
        <div className="max-w-container mx-auto px-5 md:px-edge">
          <div className="flex justify-between items-end mb-14">
            <div>
              <span className="font-label text-[10px] text-primary uppercase tracking-[0.3em] mb-3 block">
                منتخب ویژه
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-on-surface">
                پرفروش‌های <span className="gold-text">هفته</span>
              </h2>
            </div>
            <Link
              to="/collections"
              className="hidden md:flex items-center gap-2 font-label text-[11px] text-primary uppercase tracking-widest
                         border-b border-primary/30 pb-1 hover:border-primary transition-colors"
            >
              مشاهده همه
              <Icon name="arrow_back" size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
            {featuredProducts.slice(0, 8).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <div className="text-center mt-12 md:hidden">
            <Link to="/collections" className="btn-outline-gold inline-flex items-center gap-2">
              مشاهده همه محصولات
              <Icon name="arrow_back" size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ AI Stylist Banner ═══ */}
      <section className="py-8 md:py-16">
        <div className="max-w-container mx-auto px-5 md:px-edge">
          <div className="relative overflow-hidden rounded-2xl h-[450px] md:h-[500px] flex items-center">
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1400&q=85"
                alt="AI Stylist"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-surface via-surface/70 to-surface/30" />
            </div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10 max-w-lg p-8 md:p-12"
            >
              <div className="flex items-center gap-3 text-primary mb-5">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon name="auto_awesome" size={18} filled />
                </div>
                <span className="font-label text-[10px] uppercase tracking-[0.3em]">
                  استایلیست هوشمند
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl text-on-surface mb-4 leading-tight">
                استایل اختصاصی
                <br />
                <span className="gold-text italic">برای شما</span>
              </h2>
              <p className="font-body text-sm text-on-surface-variant mb-8 leading-relaxed max-w-sm">
                هوش مصنوعی ما با تحلیل سلیقه شما، بهترین پیشنهادات را از مجموعه بوتیک سهیل انتخاب می‌کند.
              </p>
              <Link to="/ai-stylist" className="btn-gold inline-flex items-center gap-2">
                <Icon name="chat" size={16} />
                شروع مشاوره
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ Categories ═══ */}
      <section className="py-20 md:py-28">
        <div className="max-w-container mx-auto px-5 md:px-edge">
          <div className="text-center mb-14">
            <span className="font-label text-[10px] text-primary uppercase tracking-[0.3em] mb-3 block">
              دسته‌بندی‌ها
            </span>
            <h2 className="font-display text-3xl text-on-surface">
              مجموعه‌های <span className="gold-text">ما</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { title: 'زنانه', img: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=600&q=80', count: '۱۲۰+' },
              { title: 'مردانه', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80', count: '۸۵+' },
              { title: 'اکسسوری', img: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&q=80', count: '۲۰۰+' },
              { title: 'کفش', img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80', count: '۶۰+' },
            ].map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={`/collections?category=${cat.title}`}
                  className="group block relative aspect-[3/4] rounded-xl overflow-hidden"
                >
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-display text-xl text-white mb-1">{cat.title}</h3>
                    <span className="font-label text-[10px] text-white/60 uppercase tracking-widest">
                      {cat.count} محصول
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Testimonial ═══ */}
      <section className="py-20 bg-surface-container-low/30">
        <div className="max-w-container mx-auto px-5 md:px-edge text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <Icon name="format_quote" className="text-primary/30 mx-auto mb-6" size={40} />
            <p className="font-display text-xl md:text-2xl text-on-surface leading-relaxed mb-8">
              «کیفیت و طراحی محصولات بوتیک سهیل واقعاً بی‌نظیره. هر بار که خرید می‌کنم، حس لوکس بودن رو تجربه می‌کنم.»
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="font-display text-sm text-primary">ن م</span>
              </div>
              <div className="text-right">
                <p className="font-body text-sm text-on-surface">نیلوفر محمدی</p>
                <p className="font-label text-[10px] text-on-surface-variant">مشتری وفادار</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ Instagram Feed ═══ */}
      <section className="py-20">
        <div className="max-w-container mx-auto px-5 md:px-edge text-center">
          <span className="font-label text-[10px] text-primary uppercase tracking-[0.3em] mb-3 block">
            اینستاگرام
          </span>
          <h2 className="font-display text-2xl text-on-surface mb-10">
            ما را دنبال کنید <span className="gold-text">@soheilboutique</span>
          </h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-lg group cursor-pointer">
                <img
                  src={`https://picsum.photos/400/400?random=${i}`}
                  alt=""
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
