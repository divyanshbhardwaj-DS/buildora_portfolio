import { useEffect, type RefObject } from 'react'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Accessible dialog behaviour shared by the mobile menu and project modal:
 * - locks page scroll
 * - moves focus into the panel and traps Tab / Shift+Tab
 * - closes on Escape
 * - restores focus to the trigger element on close
 */
export function useDialog(
  open: boolean,
  onClose: () => void,
  panelRef: RefObject<HTMLElement | null>,
  /** Focused when the dialog was opened programmatically and nothing meaningful had focus. */
  fallbackFocusRef?: RefObject<HTMLElement | null>,
): void {
  useEffect(() => {
    if (!open) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    const fallbackFocus = fallbackFocusRef?.current ?? null
    const panel = panelRef.current

    const getFocusable = (): HTMLElement[] => {
      if (!panel) return []
      return Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.getClientRects().length > 0 && !el.hasAttribute('inert'),
      )
    }

    const focusTimer = window.setTimeout(() => {
      const focusable = getFocusable()
      ;(focusable[0] ?? panel)?.focus({ preventScroll: true })
    }, 40)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const focusable = getFocusable()
      if (focusable.length === 0) {
        event.preventDefault()
        panel?.focus({ preventScroll: true })
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const activeEl = document.activeElement

      if (event.shiftKey) {
        if (activeEl === first || activeEl === panel || !panel?.contains(activeEl)) {
          event.preventDefault()
          last.focus()
        }
      } else if (activeEl === last || !panel?.contains(activeEl)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      const restoreTarget =
        previouslyFocused &&
        previouslyFocused !== document.body &&
        previouslyFocused !== document.documentElement
          ? previouslyFocused
          : fallbackFocus
      restoreTarget?.focus?.({ preventScroll: true })
    }
  }, [open, onClose, panelRef, fallbackFocusRef])
}
