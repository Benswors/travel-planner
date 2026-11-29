import { useEffect, useId, useRef } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { X } from 'lucide-react'
import './Dialog.scss'

interface DialogProps {
  title: string
  children: ReactNode
  busy?: boolean
  onClose: () => void
}

export default function Dialog({ title, children, busy, onClose }: DialogProps) {
  const reference = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = reference.current
    const trigger = document.activeElement
    dialog?.showModal()

    return () => {
      dialog?.close()

      if (trigger instanceof HTMLElement
        && trigger !== document.body
        && trigger.isConnected) {
        trigger.focus({ preventScroll: true })
      } else {
        document.getElementById('main-content')?.focus({ preventScroll: true })
      }
    }
  }, [])

  useEffect(() => {
    if (busy && reference.current?.open) {
      document.getElementById(titleId)?.focus({ preventScroll: true })
    }
  }, [busy, titleId])

  function keepFocusInside(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Tab') return

    const elements = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
      'a[href], button, input, select, textarea, [tabindex]',
    )).filter((element) =>
      element.tabIndex >= 0
      && !element.matches(':disabled')
      && element.getClientRects().length > 0,
    )
    const first = elements[0]
    const last = elements[elements.length - 1]

    if (!first) {
      event.preventDefault()
      document.getElementById(titleId)?.focus()
    } else if (!elements.some((element) => element === document.activeElement)) {
      event.preventDefault()
      const target = event.shiftKey ? last : first
      target.focus()
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <dialog
      ref={reference}
      className="dialog"
      aria-labelledby={titleId}
      aria-busy={busy || undefined}
      onKeyDown={keepFocusInside}
      onCancel={(event) => {
        event.preventDefault()
        if (!busy) onClose()
      }}
    >
      <header className="dialog__header">
        <h2 id={titleId} tabIndex={-1}>{title}</h2>
        <button
          className="button"
          type="button"
          aria-label="Закрити"
          disabled={busy}
          onClick={onClose}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </header>
      {children}
    </dialog>
  )
}
