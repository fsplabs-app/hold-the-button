import { motion } from 'framer-motion'

export default function ScoreDisplay({ score, bestScore, isHolding }) {
  const glowIntensity = Math.min(score / 30, 1)

  return (
    <div className="text-center mb-8">
      <motion.div
        className="font-mono text-5xl sm:text-6xl font-bold"
        style={{
          color: '#00f0ff',
          textShadow: isHolding
            ? `0 0 ${10 + glowIntensity * 30}px rgba(0,240,255,${0.3 + glowIntensity * 0.5}), 0 0 ${20 + glowIntensity * 60}px rgba(0,240,255,${0.1 + glowIntensity * 0.3})`
            : '0 0 10px rgba(0,240,255,0.3)',
        }}
        animate={isHolding ? { scale: [1, 1.02, 1] } : {}}
        transition={{ duration: 0.3, repeat: Infinity }}
      >
        {score.toFixed(2)}
      </motion.div>
      <p className="text-gray-500 text-sm mt-2 font-mono">
        Mejor: {bestScore.toFixed(2)}
      </p>
    </div>
  )
}
