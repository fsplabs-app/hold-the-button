import { useState, useRef, useCallback, useEffect } from 'react'

const BEST_SCORE_KEY = 'htb_best_score'

function getBestScore() {
  const stored = localStorage.getItem(BEST_SCORE_KEY)
  return stored ? parseFloat(stored) : 0
}

function saveBestScore(score) {
  const current = getBestScore()
  if (score > current) {
    localStorage.setItem(BEST_SCORE_KEY, score.toString())
    return true
  }
  return false
}

export function useHoldTimer() {
  const [score, setScore] = useState(0)
  const [gameState, setGameState] = useState('idle')
  const [bestScore, setBestScore] = useState(getBestScore)
  const [isNewRecord, setIsNewRecord] = useState(false)

  const startTimeRef = useRef(null)
  const rafRef = useRef(null)
  const lastScoreRef = useRef(0)

  const updateDisplay = useCallback(() => {
    if (startTimeRef.current !== null) {
      const elapsed = (performance.now() - startTimeRef.current) / 1000
      const rounded = Math.round(elapsed * 100) / 100
      lastScoreRef.current = rounded
      setScore(rounded)
      rafRef.current = requestAnimationFrame(updateDisplay)
    }
  }, [])

  const clearTimers = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [])

  const startHold = useCallback(() => {
    if (gameState === 'ended' || gameState === 'holding') return

    clearTimers()

    lastScoreRef.current = 0
    setScore(0)
    setGameState('holding')
    setIsNewRecord(false)

    startTimeRef.current = performance.now()
    rafRef.current = requestAnimationFrame(updateDisplay)
  }, [gameState, updateDisplay, clearTimers])

  const stopHold = useCallback(() => {
    if (gameState !== 'holding') return

    clearTimers()

    const finalScore = lastScoreRef.current > 0
      ? lastScoreRef.current
      : startTimeRef.current !== null
        ? Math.max(0.01, Math.round(((performance.now() - startTimeRef.current) / 1000) * 100) / 100)
        : 0.01

    startTimeRef.current = null
    lastScoreRef.current = 0
    setScore(finalScore)
    setGameState('ended')

    const wasNewRecord = saveBestScore(finalScore)
    if (wasNewRecord) {
      setBestScore(finalScore)
      setIsNewRecord(true)
    }
  }, [gameState, clearTimers])

  const resetGame = useCallback(() => {
    startTimeRef.current = null
    setScore(0)
    setGameState('idle')
    setIsNewRecord(false)
    setBestScore(getBestScore())
  }, [])

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return {
    score,
    isHolding: gameState === 'holding',
    bestScore,
    isNewRecord,
    startHold,
    stopHold,
    resetGame,
    gameState,
  }
}
