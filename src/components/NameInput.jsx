import { useState } from 'react'
import { motion } from 'framer-motion'
import { User } from 'lucide-react'

export default function NameInput({ onSubmit }) {
  const [name, setName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (trimmed.length > 0 && trimmed.length <= 20) {
      onSubmit(trimmed)
    }
  }

  return (
    <motion.div
      className="flex flex-col items-center gap-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="text-center">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">
          Hold The Button
        </h1>
        <p className="text-gray-400 text-sm">
          Mantené presionado y acumulá puntos
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4 w-full max-w-xs">
        <div className="relative w-full">
          <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre"
            maxLength={20}
            autoFocus
            className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-colors"
          />
        </div>
        <button
          type="submit"
          disabled={name.trim().length === 0}
          className="w-full py-3 rounded-xl font-display font-semibold text-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed bg-gradient-to-r from-neon-cyan to-neon-violet text-dark hover:shadow-lg hover:shadow-neon-cyan/25"
        >
          Jugar
        </button>
      </form>
    </motion.div>
  )
}
