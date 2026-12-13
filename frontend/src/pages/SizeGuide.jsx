import { useState } from 'react'
import { motion } from 'framer-motion'
import Icon from '../components/Icon'

const sizeData = {
  women: [
    { size: 'XS', chest: '80-84', waist: '60-64', hips: '86-90' },
    { size: 'S', chest: '84-88', waist: '64-68', hips: '90-94' },
    { size: 'M', chest: '88-92', waist: '68-72', hips: '94-98' },
    { size: 'L', chest: '92-96', waist: '72-76', hips: '98-102' },
    { size: 'XL', chest: '96-100', waist: '76-80', hips: '102-106' },
    { size: 'XXL', chest: '100-104', waist: '80-84', hips: '106-110' },
  ],
  men: [
    { size: 'S', chest: '88-92', waist: '72-76', hips: '88-92' },
    { size: 'M', chest: '92-96', waist: '76-80', hips: '92-96' },
    { size: 'L', chest: '96-100', waist: '80-84', hips: '96-100' },
    { size: 'XL', chest: '100-108', waist: '84-92', hips: '100-108' },
    { size: 'XXL', chest: '108-116', waist: '92-100', hips: '108-116' },
  ],
}

const tips = [
  { icon: 'straighten', title: 'اندازه‌گیری', desc: 'از متر خیاطی نرم استفاده کنید و اندازه‌ها را روی بدن بگیرید.' },
  { icon: 'check_circle', title: 'دقت', desc: 'اندازه‌ها را دوبار بگیرید تا مطمئن شوید.' },
  { icon: 'help', title: 'تردید دارید؟', desc: 'با پشتیبانی تماس بگیرید، خوشحال می‌شویم کمک کنیم.' },
]

export default function SizeGuide() {
  const [activeTab, setActiveTab] = useState('women')

  return (
    <div className="pt-28 pb-24 max-w-container mx-auto px-edge-mobile md:px-edge-desktop">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="text-center mb-12">
          <span className="badge-gold mb-4 inline-flex">راهنمای سایز</span>
          <h1 className="font-display text-4xl text-on-surface mb-3">سایز مناسب خود را پیدا کنید</h1>
          <p className="font-body text-sm text-on-surface-variant max-w-md mx-auto">
            برای بهترین انتخاب، اندازه‌های خود را با جدول زیر مقایسه کنید.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-10">
          {[
            { id: 'women', label: 'زنانه' },
            { id: 'men', label: 'مردانه' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-8 py-3 font-label text-xs uppercase tracking-widest transition-all duration-300 rounded-lg ${
                activeTab === tab.id
                  ? 'bg-primary text-on-primary'
                  : 'border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="glass-card rounded-xl overflow-hidden mb-12">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="py-4 px-6 text-left font-label text-[10px] text-primary uppercase tracking-widest">سایز</th>
                  <th className="py-4 px-6 text-left font-label text-[10px] text-on-surface-variant uppercase tracking-widest">سینه (cm)</th>
                  <th className="py-4 px-6 text-left font-label text-[10px] text-on-surface-variant uppercase tracking-widest">کمر (cm)</th>
                  <th className="py-4 px-6 text-left font-label text-[10px] text-on-surface-variant uppercase tracking-widest">لگن (cm)</th>
                </tr>
              </thead>
              <tbody>
                {sizeData[activeTab].map((row, i) => (
                  <motion.tr
                    key={row.size}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-4 px-6 font-display text-lg text-primary">{row.size}</td>
                    <td className="py-4 px-6 font-body text-sm text-on-surface" dir="ltr">{row.chest}</td>
                    <td className="py-4 px-6 font-body text-sm text-on-surface" dir="ltr">{row.waist}</td>
                    <td className="py-4 px-6 font-body text-sm text-on-surface" dir="ltr">{row.hips}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tips */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tips.map((tip, i) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 rounded-xl text-center"
            >
              <Icon name={tip.icon} className="text-primary mx-auto mb-3" size={24} />
              <h3 className="font-display text-sm text-on-surface mb-2">{tip.title}</h3>
              <p className="font-body text-xs text-on-surface-variant">{tip.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
