import { Component, Suspense } from 'react'
import type { ReactNode } from 'react'
import { useLocation } from 'react-router'

interface RouteErrorBoundaryProps {
  pathname: string
  children: ReactNode
}

class RouteErrorBoundary extends Component<RouteErrorBoundaryProps> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidUpdate(previous: RouteErrorBoundaryProps) {
    if (previous.pathname !== this.props.pathname && this.state.hasError) {
      this.setState({ hasError: false })
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container page">
          <title>Помилка завантаження | Travel Planner</title>
          <section className="empty-state" role="alert">
            <h1
              className="empty-state__title"
              tabIndex={-1}
              ref={(element) => { element?.focus() }}
            >
              Не вдалося відкрити сторінку
            </h1>
            <p className="empty-state__description">
              Перевір з’єднання та перезавантаж сторінку або обери інший розділ.
            </p>
            <button
              className="button button--primary"
              type="button"
              onClick={() => window.location.reload()}
            >
              Перезавантажити сторінку
            </button>
          </section>
        </div>
      )
    }

    return this.props.children
  }
}

export default function RouteContent({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()

  return (
    <RouteErrorBoundary pathname={pathname}>
      <Suspense fallback={(
        <div className="container page" role="status">
          Завантаження сторінки…
        </div>
      )}>
        {children}
      </Suspense>
    </RouteErrorBoundary>
  )
}
