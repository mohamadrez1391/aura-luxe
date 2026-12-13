import { Link } from 'react-router-dom'
import Icon from './Icon'

const footerLinks = {
  shop: {
    title: 'فروشگاه',
    links: [
      { label: 'جدیدترین‌ها', path: '/collections?sort=newest' },
      { label: 'پرفروش‌ها', path: '/collections?filter=bestseller' },
      { label: 'زنانه', path: '/collections?category=women' },
      { label: 'مردانه', path: '/collections?category=men' },
      { label: 'اکسسوری', path: '/collections?category=accessories' },
    ],
  },
  help: {
    title: 'راهنمای مشتریان',
    links: [
      { label: 'راهنمای سایز', path: '/size-guide' },
      { label: 'پیگیری سفارش', path: '/dashboard' },
      { label: 'شرایط بازگشت', path: '/about' },
      { label: 'سوالات متداول', path: '/contact' },
      { label: 'تماس با ما', path: '/contact' },
    ],
  },
  company: {
    title: 'درباره ما',
    links: [
      { label: 'داستان برند', path: '/about' },
      { label: 'پایداری', path: '/about' },
      { label: 'همکاری با ما', path: '/contact' },
      { label: 'حریم خصوصی', path: '/about' },
      { label: 'شرایط استفاده', path: '/about' },
    ],
  },
}

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-white/5">
      <div className="max-w-container mx-auto px-5 md:px-edge">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <span className="font-display text-3xl gold-text">Soheil</span>
              <span className="block font-label text-[9px] text-on-surface-variant uppercase tracking-[0.5em] mt-0.5">
                Boutique
              </span>
            </Link>
            <p className="font-body text-xs text-on-surface-variant leading-relaxed max-w-xs">
              بوتیک سهیل، مقصد نهایی برای کسانی که به دنبال کیفیت بی‌نقص، طراحی جاودانه و تجربه خرید منحصر به فرد هستند.
            </p>

            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: 'camera_alt', label: 'Instagram' },
                { icon: 'smart_display', label: 'Aparat' },
                { icon: 'send', label: 'Telegram' },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  className="w-9 h-9 rounded-lg border border-white/5 flex items-center justify-center
                             hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
                  title={s.label}
                >
                  <Icon name={s.icon} className="text-on-surface-variant text-sm" size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title} className="col-span-1 md:col-span-2 space-y-4">
              <h4 className="font-label text-[11px] text-primary uppercase tracking-[0.2em]">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="font-body text-xs text-on-surface-variant hover:text-on-surface transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div className="col-span-2 md:col-span-2 space-y-4">
            <h4 className="font-label text-[11px] text-primary uppercase tracking-[0.2em]">
              خبرنامه
            </h4>
            <p className="font-body text-xs text-on-surface-variant">
              از جدیدترین محصولات و تخفیف‌ها باخبر شوید.
            </p>
            <div className="relative">
              <input
                type="email"
                placeholder="ایمیل خود را وارد کنید"
                className="input-luxury text-xs pr-0"
              />
              <button className="absolute left-0 top-1/2 -translate-y-1/2 text-primary hover:text-primary-fixed transition-colors">
                <Icon name="arrow_back" size={18} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-col gap-2 pt-2">
              {[
                { icon: 'verified_user', text: 'پرداخت امن' },
                { icon: 'local_shipping', text: 'ارسال سریع' },
                { icon: 'support_agent', text: 'پشتیبانی ۲۴/۷' },
              ].map((b) => (
                <div key={b.text} className="flex items-center gap-2 text-on-surface-variant/60">
                  <Icon name={b.icon} size={14} />
                  <span className="font-label text-[10px]">{b.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-label text-[10px] text-on-surface-variant/50">
            © ۲۰۲۴ بوتیک سهیل. تمامی حقوق محفوظ است.
          </p>
          <div className="flex items-center gap-4">
            <img src="https://img.shields.io/badge/PCI-DSS-compliant-green" alt="PCI" className="h-5 opacity-50" />
            <span className="font-label text-[10px] text-on-surface-variant/30"> | </span>
            <div className="flex gap-2">
              {['Visa', 'MC', 'IranPay'].map((p) => (
                <span key={p} className="font-label text-[9px] text-on-surface-variant/30 border border-white/5 px-2 py-0.5 rounded">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
