import { useRef, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'

export default function HoldButton({ score, gameState, onStart, onStop }) {
  const buttonRef = useRef(null)

  const handleStart = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    onStart()
  }, [onStart])

  const handleStop = useCallback((e) => {
    if (e) {
      e.preventDefault?.()
      e.stopPropagation?.()
    }
    onStop()
  }, [onStop])

  const preventDefault = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
  }, [])

  useEffect(() => {
    const el = buttonRef.current
    if (!el) return

    const opts = { passive: false }

    el.addEventListener('touchstart', handleStart, opts)
    el.addEventListener('touchend', handleStop, opts)
    el.addEventListener('touchmove', preventDefault, opts)
    el.addEventListener('touchcancel', handleStop, opts)
    el.addEventListener('mousedown', handleStart)
    el.addEventListener('mouseup', handleStop)
    el.addEventListener('mouseleave', handleStop)
    el.addEventListener('contextmenu', preventDefault, opts)
    el.addEventListener('selectstart', preventDefault, opts)
    el.addEventListener('dragstart', preventDefault, opts)

    window.addEventListener('mouseup', handleStop)
    window.addEventListener('blur', handleStop)
    document.addEventListener('visibilitychange', handleStop)

    return () => {
      el.removeEventListener('touchstart', handleStart, opts)
      el.removeEventListener('touchend', handleStop, opts)
      el.removeEventListener('touchmove', preventDefault, opts)
      el.removeEventListener('touchcancel', handleStop, opts)
      el.removeEventListener('mousedown', handleStart)
      el.removeEventListener('mouseup', handleStop)
      el.removeEventListener('mouseleave', handleStop)
      el.removeEventListener('contextmenu', preventDefault, opts)
      el.removeEventListener('selectstart', preventDefault, opts)
      el.removeEventListener('dragstart', preventDefault, opts)

      window.removeEventListener('mouseup', handleStop)
      window.removeEventListener('blur', handleStop)
      document.removeEventListener('visibilitychange', handleStop)
    }
  }, [handleStart, handleStop, preventDefault])

  const isIdle = gameState === 'idle'
  const isHolding = gameState === 'holding'
  const isEnded = gameState === 'ended'

  return (
    <motion.div
      ref={buttonRef}
      className="hold-button relative w-56 h-56 sm:w-64 sm:h-64 rounded-full cursor-pointer flex items-center justify-center select-none"
      animate={
        isHolding
          ? { scale: 0.95 }
          : isEnded
            ? { scale: 1, opacity: 0.5 }
            : { scale: [1, 1.03, 1] }
      }
      transition={
        isIdle
          ? { duration: 2, repeat: Infinity, ease: 'easeInOut' }
          : { duration: 0.15 }
      }
      style={{
        background: isEnded
          ? 'radial-gradient(circle, #333 0%, #222 100%)'
          : 'radial-gradient(circle, #00f0ff 0%, #8b5cf6 100%)',
        border: `3px solid ${isEnded ? '#444' : '#00f0ff'}`,
        boxShadow: isHolding
          ? '0 0 40px 15px rgba(255,0,170,0.5), 0 0 80px 30px rgba(255,0,170,0.2), inset 0 0 30px rgba(255,0,170,0.3)'
          : isEnded
            ? 'none'
            : '0 0 20px 5px rgba(0,240,255,0.3), 0 0 40px 10px rgba(0,240,255,0.1)',
      }}
    >
      {isHolding && (
        <>
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{ background: i % 2 === 0 ? '#00f0ff' : '#ff00aa' }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{
                x: Math.cos((i * Math.PI) / 4) * 120,
                y: Math.sin((i * Math.PI) / 4) * 120,
                opacity: 0,
                scale: 0,
              }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.15 }}
            />
          ))}
        </>
      )}

      <div className="relative z-10 text-center pointer-events-none">
        {isHolding ? (
          <span className="font-mono text-4xl sm:text-5xl font-bold text-white drop-shadow-lg">
            {score.toFixed(2)}
          </span>
        ) : (
          <span className="font-display text-xl sm:text-2xl font-bold text-white uppercase tracking-wider">
            {isEnded ? '—' : 'Hold'}
          </span>
        )}
      </div>
    </motion.div>
  )
}
