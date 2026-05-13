import { motion } from 'framer-motion'
import Leaderboard from '../components/Leaderboard'
import { useLeaderboard } from '../hooks/useLeaderboard'

export default function Rankings() {
  const playerName = localStorage.getItem('htb_player_name') || ''
  const { leaderboard, isLoading } = useLeaderboard(playerName)

  return (
    <motion.div
      className="w-full max-w-md py-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Leaderboard
        leaderboard={leaderboard}
        isLoading={isLoading}
        playerName={playerName}
      />
    </motion.div>
  )
}
