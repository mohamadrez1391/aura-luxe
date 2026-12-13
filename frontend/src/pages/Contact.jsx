import { useState } from 'react'
import { motion } from 'framer-motion'
import Icon from '../components/Icon'
import toast from 'react-hot-toast'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [sending, setSending] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSending(true)
    setTimeout(() => {
      toast.success('پیام شما ارسال شد. به زودی با شما تماس می‌گیریم.')
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
      setSending(false)
    }, 1500)
  }

  const contactInfo = [
    { icon: 'location_on', title: 'آدرس', value: 'قزوین، خیابان امام، بوتیک سهیل' },
    { icon: 'phone', title: 'تلفن', value: '۰۲۸-۱۲۳۴۵۶۷۸', direction: 'ltr' },
    { icon: 'mail', title: 'ایمیل', value: 'info@soheilboutique.ir', direction: 'ltr' },
    { icon: 'schedule', title: 'ساعت کاری', value: 'شنبه تا پنجشنبه ۱۰ صبح - ۱۰ شب' },
  ]

  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <section className="max-w-container mx-auto px-5 md:px-edge text-center py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="badge-gold mb-4 inline-flex">ارتباط با ما</span>
          <h1 className="font-display text-4xl md:text-5xl text-on-surface mb-4">
            ما اینجاییم برای <span className="gold-text">شما</span>
          </h1>
          <p className="font-body text-sm text-on-surface-variant max-w-md mx-auto">
            سوالات، پیشنهادات یا انتقادات شما برای ما ارزشمند است.
          </p>
        </motion.div>
      </section>

      <div className="max-w-container mx-auto px-5 md:px-edge">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-5 rounded-xl flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon name={c.icon} className="text-primary" size={18} />
                </div>
                <div>
                  <h3 className="font-label text-xs text-primary uppercase tracking-widest mb-1">{c.title}</h3>
                  <p className="font-body text-sm text-on-surface-variant" dir={c.direction || 'rtl'}>
                    {c.value}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Map placeholder */}
            <div className="glass-card rounded-xl overflow-hidden h-48">
              <div className="w-full h-full bg-surface-container-high flex items-center justify-center">
                <div className="text-center">
                  <Icon name="map" className="text-on-surface-variant/20 mx-auto mb-2" size={32} />
                  <span className="font-label text-[10px] text-on-surface-variant/30">نقشه</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="glass-card p-8 rounded-xl space-y-6"
            >
              <h2 className="font-display text-xl text-on-surface mb-2">پیام بفرستید</h2>
              <div className="divider-gold mb-6" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-2">
                    نام و نام خانوادگی
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input-luxury"
                    required
                  />
                </div>
                <div>
                  <label className="block font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-2">
                    ایمیل
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-luxury"
                    dir="ltr"
                    required
                  />
                </div>
                <div>
                  <label className="block font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-2">
                    تلفن
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="input-luxury"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-2">
                    موضوع
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="input-luxury"
                  />
                </div>
              </div>

              <div>
                <label className="block font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-2">
                  پیام شما
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  className="input-luxury resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="btn-gold w-full md:w-auto flex items-center justify-center gap-2"
              >
                {sending ? (
                  <span className="w-5 h-5 border-2 border-on-primary border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Icon name="send" size={16} />
                    ارسال پیام
                  </>
                )}
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </div>
  )
}
