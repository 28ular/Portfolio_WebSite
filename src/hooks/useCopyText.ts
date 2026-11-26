import { useCallback, useEffect, useRef, useState } from 'react';

export type CopyStatus = 'idle' | 'copied' | 'error';

export function useCopyText(resetDelayMs = 2000) {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copy = useCallback(
    async (text: string) => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.setAttribute('readonly', '');
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          const copied = document.execCommand('copy');
          document.body.removeChild(textarea);
          if (!copied) {
            throw new Error('Clipboard fallback failed');
          }
        }
        setStatus('copied');
      } catch {
        setStatus('error');
      }

      timerRef.current = window.setTimeout(() => {
        setStatus('idle');
      }, resetDelayMs);
    },
    [resetDelayMs],
  );

  return { status, copy } as const;
}
