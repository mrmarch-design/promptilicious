import { useEffect, useState } from 'react'

export type CopyStatus = 'idle' | 'copied' | 'failed'

/** Announced to screen readers after copying. */
export const copyMessages: Record<CopyStatus, string> = {
  idle: '',
  copied: 'Copied',
  failed: 'Copy failed',
}

/** Copies text and reports the result for 1.5 seconds. */
export function useCopy(text?: string) {
  const [status, setStatus] = useState<CopyStatus>('idle')

  useEffect(() => {
    if (status === 'idle') return
    const timer = setTimeout(() => setStatus('idle'), 1500)
    return () => clearTimeout(timer)
  }, [status])

  async function copy() {
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return { status, copy }
}
