import { createFileRoute, useNavigate } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const navigate = useNavigate()
  const app = document.getElementById('app')! as HTMLElement & {
    startViewTransition?: (update: () => Promise<void>) => ViewTransition
  }

  function scoped() {
    // Let the element own the transition. Avoid a nested document transition.
    app.startViewTransition?.(() => navigate({ to: '/terms', viewTransition: false }))
  }

  return (
    <section>
      <small>TANSTACK ROUTER</small>
      <h1>Can you still see the dialog?</h1>
      <p>Both buttons open the same route. Watch the dialog as the blue page fades in over two seconds.</p>
      <button disabled={!document.startViewTransition}
        onClick={() => navigate({ to: '/terms', viewTransition: true })}>
        Document scope
      </button>{' '}
      <button disabled={!app.startViewTransition} onClick={scoped}>Element scope</button>
      {!app.startViewTransition && <p>For element scope, try Chrome 147 or later.</p>}
    </section>
  )
}
