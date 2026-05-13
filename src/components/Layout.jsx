import { Link, useLocation } from 'react-router-dom'
import { Trophy } from 'lucide-react'

export default function Layout({ children }) {
  const location = useLocation()
  const isPremium = localStorage.getItem('htb_premium') === 'true'
  const paymentUrl = import.meta.env.VITE_PAYMENT_URL || '#'

  return (
    <div className="min-h-dvh flex flex-col relative overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 50%, rgba(139,92,246,0.08) 0%, #0a0a0f 70%)',
        backgroundSize: '200% 200%',
        animation: 'bg-drift 20s ease-in-out infinite',
      }}
    >
      <div className="particle" style={{ left: '50%', top: '50%' }} />
      <div className="particle" />
      <div className="particle" />
      <div className="particle" />
      <div className="particle" />
      <div className="particle" />

      <header className="relative z-10 flex items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="text-lg font-display font-bold text-white hover:text-neon-cyan transition-colors">
          Hold The Button
        </Link>
        <Link
          to={location.pathname === '/rankings' ? '/' : '/rankings'}
          className="flex items-center gap-1.5 text-sm text-neon-cyan hover:text-neon-magenta transition-colors"
        >
          <Trophy size={16} />
          {location.pathname === '/rankings' ? 'Jugar' : 'Rankings'}
        </Link>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4">
        {children}
      </main>

      <footer className="relative z-10 text-center py-3 px-4 text-xs text-gray-600 flex flex-col items-center gap-1">
        {!isPremium && (
          <a
            href={paymentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neon-violet hover:text-neon-magenta transition-colors"
          >
            Remover Ads — US$1.99
          </a>
        )}
        <span>by <span className="text-neon-cyan">FSP Labs</span></span>
      </footer>
    </div>
  )
}
