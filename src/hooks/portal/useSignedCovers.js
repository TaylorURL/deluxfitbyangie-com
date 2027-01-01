import { useEffect, useState } from 'react'
import { resolveSignedUrl } from '@/services/supabase/FunctionService'

/** Short-lived URLs for private cover files, by path. A path is missing while it loads and null if it failed. */
export function useSignedCovers(paths) {
  const [urls, setUrls] = useState({})
  const wanted = [...new Set(paths.filter(Boolean))].sort().join('\n')

  useEffect(() => {
    let current = true
    for (const path of wanted ? wanted.split('\n') : []) {
      resolveSignedUrl('library-media', path).then(url => {
        if (current) setUrls(prev => ({ ...prev, [path]: url }))
      })
    }
    return () => {
      current = false
    }
  }, [wanted])

  return urls
}
