import { useSyncExternalStore } from 'react'

const query = () => window.matchMedia('(max-width: 768px)')

const subscribe = onChange => {
  const media = query()
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

/** True at the width where scenes switch to their portrait layout. Matches scenes.css. */
export const useCompact = () => useSyncExternalStore(subscribe, () => query().matches)
