import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from './Icon'

export default function AIFAB() {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 200 }}
      className="fixed bottom-6 left-6 z-50"
    >
      <Link to="/ai-stylist" className="group block">
        <div className="relative">
          {/* Glow ring */}
          <div className="absolute -inset-2 rounded-full bg-primary/10 blur-lg group-hover:bg-primary/20 transition-all duration-500" />

          {/* Shimmer border */}
          <div className="absolute -inset-[1px] rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent,rgba(212,175,55,0.3),transparent_30%)] animate-spin-slow" />
          </div>

          {/* Button */}
          <div className="relative w-14 h-14 rounded-full glass-strong flex items-center justify-center
                          group-hover:scale-110 active:scale-95 transition-transform duration-300">
            <div className="ai-shimmer absolute inset-0 rounded-full" />
            <Icon
              name="auto_awesome"
              className="text-primary text-xl z-10 group-hover:rotate-12 transition-transform duration-500"
              filled
            />
          </div>

          {/* Tooltip */}
          <div className="absolute bottom-full left-0 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="glass-strong px-3 py-1.5 rounded-lg whitespace-nowrap">
              <span className="font-label text-[10px] text-primary">استایلیست هوشمند</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
