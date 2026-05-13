import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import HoldButton from '../components/HoldButton'
import ScoreDisplay from '../components/ScoreDisplay'
import GameOverModal from '../components/GameOverModal'
import NameInput from '../components/NameInput'
import Leaderboard from '../components/Leaderboard'
import { useHoldTimer } from '../hooks/useHoldTimer'
import { useLeaderboard } from '../hooks/useLeaderboard'
import { useShare } from '../hooks/useShare'

const NAME_KEY = 'htb_player_name'

export default function Home() {
  const [playerName, setPlayerName] = useState(() => localStorage.getItem(NAME_KEY) || '')
  const { score, isHolding, bestScore, isNewRecord, startHold, stopHold, resetGame, gameState } = useHoldTimer()
  const { leaderboard, isLoading, submitScore } = useLeaderboard(playerName)
  const { share, copied } = useShare()

  const handleNameSubmit = (name) => {
    localStorage.setItem(NAME_KEY, name)
    setPlayerName(name)
  }

  const handleStop = useCallback(() => {
    stopHold()
  }, [stopHold])

  useEffect(() => {
    if (gameState === 'ended' && score > 0 && playerName) {
      submitScore(playerName, score)
    }
  }, [gameState, score, playerName, submitScore])

  if (!playerName) {
    return <NameInput onSubmit={handleNameSubmit} />
  }

  return (
    <>
      <motion.div
        className="flex flex-col items-center gap-2 w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <p className="text-gray-400 text-sm mb-2">
          Hola, <span className="text-neon-cyan">{playerName}</span>
        </p>

        <ScoreDisplay score={score} bestScore={bestScore} isHolding={isHolding} />

        <HoldButton
          score={score}
          gameState={gameState}
          onStart={startHold}
          onStop={handleStop}
        />

        {gameState === 'idle' && (
          <motion.p
            className="text-gray-500 text-sm mt-4 uppercase tracking-widest"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Mantené presionado
          </motion.p>
        )}

        {gameState === 'idle' && (
          <div className="mt-8 w-full">
            <Leaderboard
              leaderboard={leaderboard}
              isLoading={isLoading}
              playerName={playerName}
              compact
            />
          </div>
        )}
      </motion.div>

      <AnimatePresence>
        {gameState === 'ended' && score > 0 && (
          <GameOverModal
            score={score}
            bestScore={bestScore}
            isNewRecord={isNewRecord}
            leaderboard={leaderboard}
            playerName={playerName}
            onPlayAgain={resetGame}
            onShare={share}
            copied={copied}
          />
        )}
      </AnimatePresence>
    </>
  )
}
