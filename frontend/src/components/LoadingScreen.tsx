import { motion } from 'framer-motion'

const LoadingScreen = () => (
  <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
    <div className="flex flex-col items-center gap-6">
      <motion.div
        className="relative"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Animated logo mark */}
        <div className="w-16 h-16 relative">
          <div className="absolute inset-0 rounded-full border border-apple-blue/30 animate-pulse" />
          <div className="absolute inset-2 rounded-full border border-apple-blue/50 animate-spin-slow" />
          <div className="absolute inset-4 rounded-full bg-apple-blue shadow-[0_0_10px_rgba(10,132,255,0.4)] opacity-80" />
        </div>
      </motion.div>

      <motion.div
        className="flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <span className="text-apple-blue font-semibold tracking-[0.3em] text-sm uppercase">
          Perfume Prediction System
        </span>
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-apple-blue/60"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  </div>
)

export default LoadingScreen
