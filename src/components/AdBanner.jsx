/*
  AdBanner — Placeholder para Google AdSense.

  Para integrar AdSense real:
  1. Agregá el script de AdSense en index.html:
     <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXX" crossorigin="anonymous"></script>
  2. Seteá VITE_ADSENSE_ID en tus env vars.
  3. Reemplazá el contenido de este componente con:
     <ins className="adsbygoogle" data-ad-client={adsenseId} data-ad-slot={slot} data-ad-format={format} style={{display:'block', width:'300px', height:'250px'}} />
  4. Llamá a (adsbygoogle = window.adsbygoogle || []).push({}) en un useEffect.
*/

export default function AdBanner({ slot = 'default', format = 'rectangle' }) {
  const adsenseId = import.meta.env.VITE_ADSENSE_ID
  const isPremium = localStorage.getItem('htb_premium') === 'true'

  if (isPremium) return null

  if (!adsenseId) {
    return (
      <div
        data-ad-slot={slot}
        data-ad-format={format}
        className="w-[300px] h-[250px] border border-dashed border-gray-700 rounded-lg flex items-center justify-center text-gray-600 text-xs"
      >
        Ad Space
      </div>
    )
  }

  return (
    <div
      id={`ad-${slot}`}
      data-ad-slot={slot}
      data-ad-format={format}
      className="w-[300px] h-[250px]"
    />
  )
}
