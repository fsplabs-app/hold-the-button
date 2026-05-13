import { motion } from 'framer-motion'
import { Wifi } from 'lucide-react'
import { supabase } from '../lib/supabase'

const MEDALS = ['🥇', '🥈', '🥉']

export default function Leaderboard({ leaderboard, isLoading, playerName, compact = false }) {
  const entries = compact ? leaderboard.slice(0, 10) : leaderboard

  return (
    <div className="w-full max-w-md">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-display text-lg font-bold text-white">
          Ranking Global
        </h2>
        {supabase && (
          <span className="flex items-center gap-1 text-xs text-neon-cyan">
            <Wifi size={12} className="animate-blink" />
            EN VIVO
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="text-center py-8 text-gray-500">Cargando...</div>
      ) : entries.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          {supabase ? 'Sé el primero en jugar' : 'Conectá Supabase para ver el ranking'}
        </div>
      ) : (
        <div className={`rounded-xl overflow-hidden border border-white/5 ${compact ? '' : 'max-h-[60vh] overflow-y-auto scrollbar-thin'}`}>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-500 text-xs uppercase">
                <th className="text-left py-2 px-3 w-10">#</th>
                <th className="text-left py-2 px-3">Jugador</th>
                <th className="text-right py-2 px-3">Puntos</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, i) => {
                const isCurrentPlayer = entry.player_name === playerName
                return (
                  <motion.tr
                    key={`${entry.player_name}-${entry.score}-${i}`}
                    className={`border-t border-white/5 ${
                      isCurrentPlayer
                        ? 'bg-neon-cyan/10'
                        : i % 2 === 0
                          ? 'bg-white/[0.02]'
                          : ''
                    }`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <td className="py-2.5 px-3 font-mono text-xs text-gray-400">
                      {i < 3 ? MEDALS[i] : i + 1}
                    </td>
                    <td className={`py-2.5 px-3 font-medium truncate max-w-[150px] ${
                      isCurrentPlayer ? 'text-neon-cyan' : 'text-white'
                    }`}>
                      {entry.player_name}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono font-bold text-neon-violet">
                      {entry.score.toFixed(2)}
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
