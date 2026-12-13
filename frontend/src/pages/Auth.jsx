import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Icon from '../components/Icon'
import { useAuthStore } from '../lib/store'
import api from '../lib/api'
import toast from 'react-hot-toast'

export default function Auth() {
  const [step, setStep] = useState('phone') // phone | code
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [debugCode, setDebugCode] = useState(null)
  const { login } = useAuthStore()
  const navigate = useNavigate()

  const sendCode = async () => {
    if (!phone || phone.length < 10) {
      toast.error('شماره موبایل معتبر وارد کنید')
      return
    }
    setLoading(true)
    try {
      const { data } = await api.post('/auth/send-code/', { phone })
      setStep('code')
      if (data.debug_code) setDebugCode(data.debug_code)
      toast.success('کد تایید ارسال شد')
    } catch (err) {
      toast.error(err.response?.data?.error || 'خطا در ارسال کد')
    } finally {
      setLoading(false)
    }
  }

  const verifyCode = async () => {
    if (!code || code.length < 4) {
      toast.error('کد معتبر وارد کنید')
      return
    }
    setLoading(true)
    try {
      const { data } = await api.post('/auth/verify-code/', { phone, code })
      login(data.user, { access: data.access, refresh: data.refresh })
      toast.success(data.is_new ? 'حساب شما ایجاد شد' : 'خوش آمدید!')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.error || 'کد نامعتبر است')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="font-display text-4xl text-primary">Aura Luxe</Link>
          <p className="font-body text-sm text-on-surface-variant mt-2">
            ورود به دنیای تجمل هوشمند
          </p>
        </div>

        <div className="glass-panel p-8 rounded-xl">
          <AnimatePresence mode="wait">
            {step === 'phone' ? (
              <motion.div
                key="phone"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="font-display text-xl text-on-surface mb-2">ورود با پیامک</h2>
                  <p className="font-body text-xs text-on-surface-variant">
                    شماره موبایل خود را وارد کنید تا کد تایید برایتان ارسال شود.
                  </p>
                </div>

                <div>
                  <label className="block font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-2">
                    شماره موبایل
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="09xxxxxxxxx"
                      className="input-luxury text-left"
                      dir="ltr"
                    />
                    <Icon name="phone" className="absolute right-1 top-1/2 -translate-y-1/2 text-on-surface-variant/30" size={18} />
                  </div>
                </div>

                <button
                  onClick={sendCode}
                  disabled={loading || !phone}
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-on-primary border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Icon name="send" className="text-sm" />
                      ارسال کد تایید
                    </>
                  )}
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="code"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="font-display text-xl text-on-surface mb-2">تایید شماره</h2>
                  <p className="font-body text-xs text-on-surface-variant">
                    کد ارسال شده به <span className="text-primary">{phone}</span> را وارد کنید.
                  </p>
                </div>

                {debugCode && (
                  <div className="bg-primary/10 border border-primary/30 p-3 rounded-lg">
                    <p className="font-label text-[10px] text-primary uppercase">کد تست (DEBUG):</p>
                    <p className="font-display text-2xl text-primary tracking-[0.3em]" dir="ltr">{debugCode}</p>
                  </div>
                )}

                <div>
                  <label className="block font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-2">
                    کد تایید
                  </label>
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="123456"
                    className="input-luxury text-center text-2xl tracking-[0.5em]"
                    dir="ltr"
                    maxLength={6}
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => { setStep('phone'); setCode(''); setDebugCode(null); }}
                    className="btn-outline flex-1"
                  >
                    تغییر شماره
                  </button>
                  <button
                    onClick={verifyCode}
                    disabled={loading || !code}
                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-on-primary border-t-transparent rounded-full animate-spin" />
                    ) : (
                      'تایید'
                    )}
                  </button>
                </div>

                <button
                  onClick={sendCode}
                  className="w-full text-center font-label text-[10px] text-primary uppercase tracking-widest hover:text-primary-fixed-dim transition-colors"
                >
                  ارسال مجدد کد
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="text-center mt-6">
          <Link to="/" className="font-label text-xs text-on-surface-variant hover:text-primary transition-colors">
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
