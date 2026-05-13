import { useState, useCallback } from 'react'

export function useShare() {
  const [copied, setCopied] = useState(false)

  const share = useCallback(async (score) => {
    const shareData = {
      title: 'Hold The Button',
      text: `Aguanté ${score.toFixed(2)}s en Hold The Button! ¿Podés superarme?`,
      url: window.location.origin,
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData)
        return true
      } catch {
        // user cancelled
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
      return true
    } catch {
      return false
    }
  }, [])

  return { share, copied }
}
