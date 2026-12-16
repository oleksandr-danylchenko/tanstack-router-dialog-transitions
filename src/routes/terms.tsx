import { useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { createFileRoute, useNavigate } from '@tanstack/react-router'

export const Route = createFileRoute('/terms')({ component: Terms })

function Terms() {
  const dialog = useRef<HTMLDialogElement>(null)
  const navigate = useNavigate()
  useLayoutEffect(() => {
    dialog.current!.showModal()
  }, [])

  return (
    <>
      <main>Incoming page</main>
      {createPortal(
        <dialog ref={dialog} aria-labelledby="heading" onClose={() => navigate({ to: '/', replace: true })}>
          <small>NATIVE DIALOG</small>
          <h2 id="heading">Terms of service</h2>
          <p>This dialog stays open throughout the transition.</p>
          <button onClick={() => dialog.current!.close()}>Close and compare</button>
        </dialog>,
        document.body,
      )}
    </>
  )
}
