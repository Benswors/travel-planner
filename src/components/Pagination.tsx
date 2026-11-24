import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export default function Pagination({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null

  return (
    <nav className="pagination" aria-label="Сторінки результатів">
      <button
        className="button pagination__step"
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        aria-label="Попередня сторінка"
      >
        <ChevronLeft size={20} aria-hidden="true" />
      </button>

      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (number) => (
          <button
            key={number}
            className={
              `button pagination__number` +
              (number === page ? ' button--primary' : '')
            }
            type="button"
            aria-label={`Сторінка ${number}`}
            aria-current={number === page ? 'page' : undefined}
            onClick={() => onPageChange(number)}
          >
            {number}
          </button>
        ),
      )}

      <button
        className="button pagination__step"
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Наступна сторінка"
      >
        <ChevronRight size={20} aria-hidden="true" />
      </button>
    </nav>
  )
}
