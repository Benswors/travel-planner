import { MapPin } from 'lucide-react'
import { Link } from 'react-router'

interface EmptyStateProps {
  title: string
  description: string
  linkTo?: string
  linkLabel?: string
}

export default function EmptyState({
  title,
  description,
  linkTo,
  linkLabel,
}: EmptyStateProps) {
  return (
    <section className="empty-state">
      <MapPin size={34} strokeWidth={1.5} aria-hidden="true" />
      <h2 className="empty-state__title">{title}</h2>
      <p className="empty-state__description">{description}</p>
      {linkTo && linkLabel && (
        <Link className="button button--primary" to={linkTo}>
          {linkLabel}
        </Link>
      )}
    </section>
  )
}
