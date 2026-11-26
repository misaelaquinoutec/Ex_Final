import { Link } from 'react-router-dom';
import type { Material } from '../types/api';

export type { Material as ResourceItem };

interface ItemCardProps {
  item: Material;
}

export function ItemCard({ item }: ItemCardProps) {
  const hasCopies = item.availableCopies > 0;
  const copiesLabel =
    item.availableCopies === 1
      ? '1 ejemplar disponible'
      : `${item.availableCopies} ejemplares disponibles`;

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-200">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <Link
            to={`/materials/${item.id}`}
            className="text-base font-semibold text-slate-900 hover:text-indigo-700 hover:underline"
          >
            {item.title}
          </Link>
          <p className="mt-1 text-sm text-slate-600">
            {item.author} · {item.category}
          </p>
        </div>

        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
            hasCopies
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-red-50 text-red-700'
          }`}
        >
          {hasCopies ? copiesLabel : 'Sin ejemplares'}
        </span>
      </div>

      {item.description && (
        <p className="mt-2 text-sm text-slate-600">{item.description}</p>
      )}

      <div className="mt-4 flex justify-end">
        <Link
          to={`/materials/${item.id}`}
          className="rounded-md bg-indigo-600 px-3.5 py-1.5 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          Ver detalle
        </Link>
      </div>
    </article>
  );
}
