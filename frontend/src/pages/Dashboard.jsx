import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from '../components/Icon'
import { useAuthStore } from '../lib/store'

const orders = [
  {
    id: 'AL-88291',
    name: 'تاکسیدو نیمه‌شب آتلیه',
    date: '۱۲ نوامبر ۲۰۲۴',
    status: 'processing',
    desc: 'دوخته شده با دست در کارگاه میلان ما.',
  },
  {
    id: 'AL-88104',
    name: 'ست راحتی پشم مرینوس',
    date: '۲۸ اکتبر ۲۰۲۴',
    status: 'delivered',
    desc: 'تحویل داده شده به محل اقامت.',
  },
]

export default function Dashboard() {
  const { user, isAuthenticated, fetchProfile } = useAuthStore()

  useEffect(() => {
    if (isAuthenticated) fetchProfile()
  }, [])

  if (!isAuthenticated) {
    return (
      <div className="pt-28 pb-24 max-w-container mx-auto px-edge-mobile md:px-edge-desktop text-center py-20">
        <Icon name="lock" className="text-on-surface-variant/30 mx-auto mb-4" size={48} />
        <h2 className="font-display text-xl text-on-surface mb-2">ورود به پنل کاربری</h2>
        <p className="font-body text-sm text-on-surface-variant mb-6">
          برای مشاهده پنل کاربری، ابتدا وارد شوید.
        </p>
        <Link to="/auth" className="btn-primary inline-block">
          ورود / ثبت‌نام
        </Link>
      </div>
    )
  }

  const formatPrice = (price) => new Intl.NumberFormat('fa-IR').format(price)

  return (
    <div className="pt-28 pb-24 max-w-container mx-auto px-edge-mobile md:px-edge-desktop">
      {/* Header */}
      <header className="mb-12">
        <h2 className="font-display text-3xl text-on-surface">
          خوش آمدید، <span className="text-primary italic">{user?.first_name || 'کاربر'}</span>
        </h2>
        <p className="font-body text-sm text-on-surface-variant mt-2 max-w-xl">
          اکوسیستم استایل اختصاصی خود را کاوش کنید و مجموعه لباس‌های منحصر به فرد خود را مدیریت کنید.
        </p>
      </header>

      {/* Bento Grid */}
      <div className="grid grid-cols-12 gap-5">
        {/* Wallet Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="col-span-12 lg:col-span-8 glass-panel p-6 rounded-xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 blur-[100px] -ml-32 -mt-32" />
          <div className="relative z-10">
            <div className="flex justify-between items-start">
              <div>
                <span className="font-label text-xs text-primary uppercase tracking-[0.2em] mb-2 block">
                  کیف پول استایل
                </span>
                <h3 className="font-display text-4xl text-on-surface" dir="ltr">
                  {formatPrice(user?.wallet_balance || 0)}<span className="text-lg"> تومان</span>
                </h3>
              </div>
              <div className="bg-surface-container-highest p-3 rounded-xl border border-white/5">
                <Icon name="account_balance_wallet" className="text-primary text-2xl" filled />
              </div>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-6">
              <div>
                <p className="font-label text-[10px] text-on-surface-variant uppercase mb-1">اعتبار فروشگاه</p>
                <p className="font-display text-lg" dir="ltr">{formatPrice(2800)} تومان</p>
              </div>
              <div>
                <p className="font-label text-[10px] text-on-surface-variant uppercase mb-1">امتیاز پاداش</p>
                <p className="font-display text-lg" dir="ltr">{user?.loyalty_points || 0}</p>
              </div>
              <div className="flex items-end">
                <button className="bg-primary text-on-primary px-6 py-2 rounded-full font-label text-[10px] uppercase tracking-widest hover:brightness-110 transition-all w-full">
                  افزایش اعتبار
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* AI Size Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="col-span-12 lg:col-span-4 p-[1px] rounded-xl shimmer-border"
        >
          <div className="glass-panel h-full rounded-xl p-6 bg-surface-container-lowest/80 backdrop-blur-3xl">
            <div className="flex items-center gap-3 mb-4">
              <Icon name="smart_toy" className="text-primary" filled />
              <h4 className="font-display text-sm">تناسب هوش مصنوعی</h4>
            </div>
            <p className="font-body text-xs text-on-surface-variant mb-4">
              با استفاده از اسکن سه بعدی اخیر بدن شما
            </p>
            <div className="space-y-3">
              {[
                { label: 'قفسه سینه', value: '۴۰.۵"', badge: 'سفارشی' },
                { label: 'دور کمر', value: '۳۲.۲"', badge: 'فیت عالی' },
                { label: 'فاق شلوار', value: '۳۱.۰"', badge: null },
              ].map((m) => (
                <div key={m.label} className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="font-label text-[10px] text-on-surface-variant uppercase">{m.label}</span>
                  <span className="font-body text-xs" dir="ltr">
                    {m.value} {m.badge && <span className="text-primary text-[10px]">({m.badge})</span>}
                  </span>
                </div>
              ))}
            </div>
            <button className="mt-4 w-full border border-outline-variant py-2 rounded-full font-label text-[10px] uppercase tracking-widest hover:bg-white/5 transition-colors">
              اسکن مجدد
            </button>
          </div>
        </motion.div>

        {/* Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-12 glass-panel p-6 rounded-xl"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-display text-lg">سفارشات اخیر</h3>
            <a className="font-label text-xs text-primary uppercase tracking-widest border-b border-primary/30 pb-1">
              مشاهده همه
            </a>
          </div>
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="flex flex-col md:flex-row items-center gap-4 p-4 bg-surface-container/50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-display text-base text-on-surface">{order.name}</h4>
                  <p className="font-label text-[10px] text-on-surface-variant mt-1 uppercase tracking-widest">
                    سفارش #{order.id} • {order.date}
                  </p>
                  <p className="font-body text-xs text-on-surface-variant mt-2">{order.desc}</p>
                </div>
                <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center ${
                  order.status === 'delivered'
                    ? 'border-on-surface-variant/30'
                    : 'border-primary'
                }`}>
                  {order.status === 'delivered' ? (
                    <Icon name="check" className="text-on-surface-variant text-sm" />
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        {[
          { icon: 'auto_fix_high', title: 'انتخاب استایل', desc: 'اجازه دهید استایلیست هوشمند ظاهری جدید بسازد.' },
          { icon: 'event', title: 'رزرو پرو', desc: 'جلسه پرو خصوصی در شعبه‌های جهانی رزرو کنید.' },
          { icon: 'loyalty', title: 'سطوح ویژه', desc: 'تنها ۴۰۰ امتیاز تا پلاتینیوم فاصله دارید.' },
        ].map((action, i) => (
          <motion.div
            key={action.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="col-span-12 md:col-span-4 glass-panel p-6 rounded-xl hover:bg-surface-container-high transition-colors cursor-pointer group"
          >
            <Icon name={action.icon} className="text-primary mb-3 text-2xl" />
            <h4 className="font-display text-sm mb-1">{action.title}</h4>
            <p className="font-body text-xs text-on-surface-variant">{action.desc}</p>
            <div className="mt-4 flex items-center gap-2 text-primary font-label text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
              اجرای استایلیست
              <Icon name="arrow_forward" className="text-sm rotate-180" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
