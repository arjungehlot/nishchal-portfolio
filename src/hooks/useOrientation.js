import { useEffect, useState } from 'react'
// Detects horizontal/vertical from each video's thumbnail. Set `orientation` in config to override.
export function useOrientation(videos) {
  const [map, setMap] = useState({})
  useEffect(() => {
    videos.forEach((v) => {
      if (v.orientation || !v.thumbnail) return
      const img = new Image()
      img.referrerPolicy = 'no-referrer'
      img.onload = () => setMap((m) => ({ ...m, [v.id]: img.naturalHeight > img.naturalWidth ? 'vertical' : 'horizontal' }))
      img.src = v.thumbnail
    })
  }, [videos])
  return videos.map((v) => ({ ...v, orientation: v.orientation || map[v.id] || (v.form === 'short' ? 'vertical' : 'horizontal') }))
}
