interface PaginationProps {
  page: number;
  totalPages: number;
  itemsCount: number;
  disabled?: boolean;
  onPageChange: (nextPage: number) => void;
}

export function Pagination({
  page,
  totalPages,
  itemsCount,
  disabled = false,
  onPageChange,
}: PaginationProps) {
  const isEmpty = totalPages === 0 || itemsCount === 0;
  const isPrevDisabled = disabled || isEmpty || page <= 1;
  const isNextDisabled = disabled || isEmpty || page >= totalPages;

  return (
    <nav
      aria-label="Paginación"
      className="mt-6 flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm"
    >
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={isPrevDisabled}
        className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Anterior
      </button>

      <span className="text-sm font-medium text-slate-600">
        Página {page} de {totalPages}
      </span>

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={isNextDisabled}
        className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Siguiente
      </button>
    </nav>
  );
}