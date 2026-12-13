import { motion } from 'framer-motion'
import Icon from '../components/Icon'

const values = [
  {
    icon: 'diamond',
    title: 'کیفیت بی‌نقص',
    desc: 'هر محصول با دقت و ظرافت از بهترین مواد اولیه ساخته شده است.',
  },
  {
    icon: 'eco',
    title: 'پایداری',
    desc: 'تعهد ما به محیط زیست در تمام مراحل تولید و بسته‌بندی.',
  },
  {
    icon: 'auto_awesome',
    title: 'طراحی خلاقانه',
    desc: 'ترکیب هنر سنتی با نوآوری مدرن در هر مجموعه.',
  },
  {
    icon: 'handshake',
    title: 'اعتماد و صداقت',
    desc: 'شفافیت در قیمت‌ها و تعهد به رضایت مشتریان.',
  },
]

const timeline = [
  { year: '۱۳۹۵', title: 'آغاز مسیر', desc: 'تاسیس بوتیک سهیل با هدف ارائه مد باکیفیت' },
  { year: '۱۳۹۸', title: 'رشد و توسعه', desc: 'راه‌اندازی فروشگاه آنلاین و گسترش مجموعه' },
  { year: '۱۴۰۱', title: 'هوش مصنوعی', desc: 'معرفی استایلیست هوشمند برای تجربه خرید شخصی‌سازی شده' },
  { year: '۱۴۰۳', title: 'آینده', desc: 'گسترش به بازارهای منطقه‌ای و معرفی مجموعه‌های جدید' },
]

export default function About() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=80"
            alt="Soheil Boutique"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
        </div>
        <div className="relative z-10 max-w-container mx-auto px-5 md:px-edge text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="badge-gold mb-6 inline-flex">داستان ما</span>
            <h1 className="font-display text-4xl md:text-6xl text-on-surface mb-4">
              هنر <span className="gold-text">زیبایی</span> جاودانه
            </h1>
            <p className="font-body text-sm text-on-surface-variant max-w-lg mx-auto">
              بوتیک سهیل از سال ۱۳۹۵ با هدف ارائه بهترین مد و پوشاک لوکس فعالیت می‌کند.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="max-w-container mx-auto px-5 md:px-edge">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="badge-gold mb-4 inline-flex">داستان برند</span>
              <h2 className="font-display text-3xl text-on-surface mb-6">
                از علاقه به <span className="gold-text">زیبایی</span>
              </h2>
              <div className="space-y-4 font-body text-sm text-on-surface-variant leading-relaxed">
                <p>
                  بوتیک سهیل با یک ایده ساده اما عمیق متولد شد: هر فرد سزاوار دسترسی به پوشاک باکیفیت و طراحی شده با دقت است.
                </p>
                <p>
                  ما باور داریم که مد فقط پوشش نیست، بلکه زبان بیان خود و اعتماد به نفس است. هر محصول در مجموعه ما با دقت انتخاب شده تا داستان خاص خود را روایت کند.
                </p>
                <p>
                  از پارچه‌های ایتالیایی تا طراحی‌های معماری، هر جزئیات نشان‌دهنده تعهد ما به کیفیت و هنر است.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80"
                  alt="Boutique Interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 glass-strong p-6 rounded-xl">
                <span className="font-display text-3xl gold-text block">۸+</span>
                <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">
                  سال تجربه
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-surface-container-low/50">
        <div className="max-w-container mx-auto px-5 md:px-edge">
          <div className="text-center mb-14">
            <span className="badge-gold mb-4 inline-flex">ارزش‌های ما</span>
            <h2 className="font-display text-3xl text-on-surface">چیزی که ما را متمایز می‌کند</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 rounded-xl text-center"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Icon name={v.icon} className="text-primary" size={22} />
                </div>
                <h3 className="font-display text-sm text-on-surface mb-2">{v.title}</h3>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="max-w-container mx-auto px-5 md:px-edge">
          <div className="text-center mb-14">
            <span className="badge-gold mb-4 inline-flex">مسیر ما</span>
            <h2 className="font-display text-3xl text-on-surface">از ابتدا تا امروز</h2>
          </div>
          <div className="max-w-2xl mx-auto">
            {timeline.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-6 mb-10 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  {i < timeline.length - 1 && <div className="w-px flex-1 bg-outline-variant/30 mt-2" />}
                </div>
                <div className="pb-8">
                  <span className="font-label text-[10px] text-primary uppercase tracking-widest">{t.year}</span>
                  <h3 className="font-display text-lg text-on-surface mt-1">{t.title}</h3>
                  <p className="font-body text-xs text-on-surface-variant mt-1">{t.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-container mx-auto px-5 md:px-edge">
          <div className="glass-card p-12 md:p-16 rounded-2xl text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
            <div className="relative z-10">
              <h2 className="font-display text-3xl text-on-surface mb-4">
                آماده کشف <span className="gold-text">زیبایی</span> هستید؟
              </h2>
              <p className="font-body text-sm text-on-surface-variant mb-8 max-w-md mx-auto">
                مجموعه جدید ما را کاوش کنید و استایل منحصر به فرد خود را پیدا کنید.
              </p>
              <a href="/collections" className="btn-gold inline-block">
                مشاهده مجموعه
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
