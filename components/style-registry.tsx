'use client'

import createCache, { type EmotionCache } from '@emotion/cache'
import { CacheProvider } from '@emotion/react'
import { useServerInsertedHTML } from 'next/navigation'
import { useState, type ReactNode } from 'react'
import { GlobalStyles } from '@/theme/global-styles'

type InsertedStyle = {
  name: string
  isGlobal: boolean
}

type StyleRegistry = {
  cache: EmotionCache
  flush: () => InsertedStyle[]
}

function createRegistry(): StyleRegistry {
  const cache = createCache({ key: 'emotion' })
  cache.compat = true

  const previousInsert = cache.insert
  let inserted: InsertedStyle[] = []

  cache.insert = (...args) => {
    const [selector, serialized] = args

    if (cache.inserted[serialized.name] === undefined) {
      inserted.push({ name: serialized.name, isGlobal: !selector })
    }

    return previousInsert(...args)
  }

  const flush = () => {
    const previousInserted = inserted
    inserted = []
    return previousInserted
  }

  return { cache, flush }
}

/**
 * Collects Emotion rules while React renders on the server and flushes them
 * into the HTML stream with useServerInsertedHTML. The incremental flush keeps
 * track of what has already been sent, so Suspense chunks only emit new rules.
 */
export function StyleRegistry({ children }: { children: ReactNode }) {
  const [registry] = useState(createRegistry)

  useServerInsertedHTML(() => {
    const inserted = registry.flush()

    if (inserted.length === 0) {
      return null
    }

    let styles = ''
    let dataEmotionAttribute = registry.cache.key
    const globalStyles: Array<{ name: string; style: string }> = []

    for (const { name, isGlobal } of inserted) {
      const style = registry.cache.inserted[name]

      if (typeof style !== 'string') {
        continue
      }

      if (isGlobal) {
        globalStyles.push({ name, style })
      } else {
        styles += style
        dataEmotionAttribute += ` ${name}`
      }
    }

    return (
      <>
        {globalStyles.map(({ name, style }) => (
          <style
            key={name}
            data-emotion={`${registry.cache.key}-global ${name}`}
            dangerouslySetInnerHTML={{ __html: style }}
          />
        ))}
        {styles ? (
          <style
            data-emotion={dataEmotionAttribute}
            dangerouslySetInnerHTML={{ __html: styles }}
          />
        ) : null}
      </>
    )
  })

  return (
    <CacheProvider value={registry.cache}>
      <GlobalStyles />
      {children}
    </CacheProvider>
  )
}
