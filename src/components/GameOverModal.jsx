import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Share2, RotateCcw } from 'lucide-react'
import ShareButton from './ShareButton'
import AdBanner from './AdBanner'

export default function GameOverModal({ score, bestScore, isNewRecord, leaderboard, playerName, onPlayAgain, onShare, copied }) {
  const [displayScore, setDisplayScore] = useState(0)

  useEffect(() => {
    if (score < 1) {
      setDisplayScore(score)
      return
    }

    const duration = 1500
    const steps = 60
    const increment = score / steps
    let current = 0
    let step = 0

    const timer = setInterval(() => {
      step++
      current = Math.min(current + increment, score)
      setDisplayScore(Math.round(current * 100) / 100)
      if (step >= steps) {
        setDisplayScore(score)
        clearInterval(timer)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [score])

  const rank = leaderboard.findIndex(
    (entry) => entry.player_name === playerName && entry.score === score
  )

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

        <motion.div
          className="relative w-full max-w-sm rounded-2xl p-6 flex flex-col items-center gap-5"
          style={{
            background: 'linear-gradient(135deg, rgba(10,10,15,0.95) 0%, rgba(20,15,30,0.95) 100%)',
            border: '1px solid rgba(0,240,255,0.2)',
            boxShadow: '0 0 30px rgba(0,240,255,0.1), 0 0 60px rgba(139,92,246,0.05)',
          }}
          initial={{ scale: 0.8, y: 30 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: 'spring', damping: 20 }}
        >
          <h2 className="font-display text-xl font-bold text-white">
            {isNewRecord ? '¡Nuevo récord!' : 'Fin de la ronda'}
          </h2>

          {isNewRecord && (
            <div className="flex gap-1 text-2xl">
              {'🎉✨🏆✨🎉'.split('').map((e, i) => (
                <motion.span
                  key={i}
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  {e}
                </motion.span>
              ))}
            </div>
          )}

          <div className="text-center">
            <div
              className="font-mono text-5xl font-bold"
              style={{
                color: '#00f0ff',
                textShadow: '0 0 20px rgba(0,240,255,0.5)',
              }}
            >
              {displayScore.toFixed(2)}
            </div>
            <p className="text-gray-400 text-sm mt-1">puntos</p>
          </div>

          <div className="flex gap-6 text-center text-sm">
            <div>
              <p className="text-gray-500">Mejor</p>
              <p className="font-mono text-neon-violet font-bold">{bestScore.toFixed(2)}</p>
            </div>
            {rank >= 0 && (
              <div>
                <p className="text-gray-500">Ranking</p>
                <p className="font-mono text-neon-magenta font-bold">#{rank + 1}</p>
              </div>
            )}
          </div>

          <div className="flex gap-3 w-full">
            <ShareButton score={score} onShare={onShare} copied={copied} />
            <button
              onClick={onPlayAgain}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-display font-semibold transition-all bg-neon-magenta text-white hover:shadow-lg hover:shadow-neon-magenta/25"
            >
              <RotateCcw size={18} />
              De nuevo
            </button>
          </div>

          <AdBanner slot="interstitial" format="rectangle" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
