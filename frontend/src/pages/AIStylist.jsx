import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Icon from '../components/Icon'
import api from '../lib/api'

export default function AIStylist() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'شب بخیر. مجموعه‌ای از قطعات جاودانه را برای رویداد آینده شما در دریاچه کومو انتخاب کرده‌ام. آیا می‌خواهید بافت‌های ابریشمی را بررسی کنیم یا بر برش‌های معماری تمرکز کنیم؟',
      timestamp: new Date().toISOString(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [chatId, setChatId] = useState(null)
  const [recommendations, setRecommendations] = useState([])
  const chatEndRef = useRef(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMessage = {
      role: 'user',
      content: input,
      timestamp: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const { data } = await api.post('/ai-stylist/chat/', {
        message: input,
        chat_id: chatId,
      })

      setChatId(data.chat_id)
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: data.message,
          timestamp: new Date().toISOString(),
        },
      ])
      if (data.recommended_products?.length) {
        setRecommendations(data.recommended_products)
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'متأسفانه در برقراری ارتباط مشکلی پیش آمد. لطفاً دوباره تلاش کنید.',
          timestamp: new Date().toISOString(),
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const quickPrompts = ['لباس مجلسی', 'لباس عروس', 'سبک مینیمال', 'اکسسوری طلایی']

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Top Bar */}
      <nav className="flex justify-between items-center px-6 py-4 bg-surface/80 backdrop-blur-3xl border-b border-white/10">
        <Link to="/" className="font-display text-2xl text-primary">Aura Luxe</Link>
        <div className="flex items-center gap-6">
          <Link to="/collections" className="font-body text-xs uppercase tracking-[0.2em] text-on-surface-variant hover:text-on-surface transition-colors">
            مجموعه‌ها
          </Link>
          <Link to="/cart" className="relative">
            <Icon name="shopping_bag" className="text-on-surface-variant" />
          </Link>
        </div>
      </nav>

      <main className="flex-1 flex overflow-hidden">
        {/* Chat Section */}
        <section className="w-full md:w-5/12 flex flex-col border-l border-outline-variant">
          {/* Chat Header */}
          <div className="px-6 py-4 glass-panel flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full border border-primary flex items-center justify-center bg-primary/10">
                <Icon name="smart_toy" className="text-primary" filled />
              </div>
              <div>
                <h2 className="font-display text-lg">Aura AI</h2>
                <span className="text-[10px] font-label text-primary tracking-widest uppercase">دستیار دیجیتال</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-label opacity-60">آنلاین</span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex flex-col gap-1 max-w-[85%] ${
                    msg.role === 'user' ? 'ml-auto items-end' : ''
                  }`}
                >
                  <div className={`p-5 rounded-xl font-body text-sm leading-relaxed ${
                    msg.role === 'assistant'
                      ? 'chat-bubble-ai glass-panel'
                      : 'chat-bubble-user glass-panel'
                  }`}>
                    {msg.content}
                  </div>
                  <span className="text-[10px] font-label opacity-40">
                    {new Date(msg.timestamp).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>

            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-1 max-w-[85%]"
              >
                <div className="chat-bubble-ai glass-panel p-5 rounded-xl">
                  <div className="flex gap-2">
                    <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div className="p-6 glass-panel border-t border-outline-variant">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="چشم‌انداز خود را توصیف کنید..."
                className="input-luxury pr-12"
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || loading}
                className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-primary text-on-primary rounded-full flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-50"
              >
                <Icon name="arrow_forward" className="text-sm" />
              </button>
            </div>
            <div className="mt-3 flex gap-2 flex-wrap">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => { setInput(prompt); }}
                  className="text-[10px] font-label px-3 py-1 rounded-full border border-outline-variant hover:border-primary transition-colors text-on-surface-variant"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Style Board */}
        <section className="hidden md:flex w-7/12 flex-col bg-surface-container-lowest overflow-y-auto">
          <div className="p-8">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h1 className="font-display text-2xl mb-2">تخته استایل</h1>
                <p className="font-body text-sm text-on-surface-variant">پیشنهادات بر اساس مکالمه شما با Aura AI</p>
              </div>
              <div className="flex gap-2">
                <button className="p-2 border border-outline-variant rounded-full hover:bg-surface-variant transition-colors">
                  <Icon name="share" className="text-sm" />
                </button>
                <button className="p-2 border border-outline-variant rounded-full hover:bg-surface-variant transition-colors">
                  <Icon name="download" className="text-sm" />
                </button>
              </div>
            </div>

            {recommendations.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {recommendations.map((product, i) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    className="group relative overflow-hidden rounded-lg aspect-[3/4]"
                  >
                    {product.primary_image?.image ? (
                      <img
                        src={product.primary_image.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full bg-surface-container-high flex items-center justify-center">
                        <Icon name="image" className="text-on-surface-variant/20" size={48} />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4">
                      <h3 className="font-display text-sm text-white mb-1">{product.name_fa || product.name}</h3>
                      <span className="text-[10px] font-label text-primary">
                        {new Intl.NumberFormat('fa-IR').format(product.price)} تومان
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <Icon name="auto_awesome" className="text-primary/30 mb-4" size={48} />
                <h3 className="font-display text-lg text-on-surface mb-2">تخته استایل شما</h3>
                <p className="font-body text-sm text-on-surface-variant max-w-sm">
                  با چت کردن با Aura AI، پیشنهادات شخصی‌سازی شده در اینجا نمایش داده می‌شوند.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
