import type { ResourceItem } from '../types/api';

export type { ResourceItem };

interface ItemCardProps {
  item: ResourceItem;
}

export function ItemCard({ item }: ItemCardProps) {
  const heading = item.title || item.name || `Elemento #${item.id}`;
  const subtitleParts = [
    item.author,
    item.category || item.type,
    item.location,
    item.capacity !== undefined ? `Capacidad: ${item.capacity}` : undefined,
    item.availableCopies !== undefined && item.totalCopies !== undefined
      ? `Disponibles: ${item.availableCopies}/${item.totalCopies}`
      : undefined,
  ].filter(Boolean);

  const badgeText =
    item.status ??
    (item.available !== undefined
      ? item.available
        ? 'Disponible'
        : 'No disponible'
      : undefined);

  const isUnavailable =
    item.available === false ||
    item.status?.toLowerCase() === 'unavailable' ||
    item.status?.toLowerCase() === 'no disponible';

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">{heading}</h2>
          {subtitleParts.length > 0 && (
            <p className="mt-1 text-sm text-slate-600">{subtitleParts.join(' · ')}</p>
          )}
        </div>
        {badgeText && (
          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
              isUnavailable
                ? 'bg-red-50 text-red-700'
                : 'bg-emerald-50 text-emerald-700'
            }`}
          >
            {badgeText}
          </span>
        )}
      </div>

      {item.description && (
        <p className="mt-2 text-sm text-slate-600">{item.description}</p>
      )}
    </article>
  );
}
