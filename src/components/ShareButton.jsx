import { Share2, Check } from 'lucide-react'

export default function ShareButton({ score, onShare, copied }) {
  return (
    <button
      onClick={() => onShare(score)}
      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-display font-semibold border transition-all border-neon-cyan text-neon-cyan hover:bg-neon-cyan/10"
    >
      {copied ? <Check size={18} /> : <Share2 size={18} />}
      {copied ? '¡Copiado!' : 'Compartir'}
    </button>
  )
}
