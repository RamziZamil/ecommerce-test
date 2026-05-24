import { ChevronLeft, ChevronRight } from "lucide-react";

export function formatAdminStat(value) {
  if (typeof value === "number" && !Number.isNaN(value)) {
    return value.toLocaleString();
  }
  return value ?? "—";
}

export function AdminStatCard({ label, value }) {
  return (
    <div className="bg-white border border-slate-200/80 shadow-sm p-4">
      <p className="text-[10px] uppercase tracking-[0.2em] text-muted-dark font-medium">
        {label}
      </p>
      <p className="mt-1 text-2xl font-semibold tabular-nums tracking-normal text-ink">
        {formatAdminStat(value)}
      </p>
    </div>
  );
}

export default function AdminPagination({
  currentPage,
  totalPages,
  totalItems,
  indexOfFirst,
  indexOfLast,
  onPageChange,
}) {
  if (totalItems <= 0) return null;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white border border-slate-200/80 px-4 py-3">
      <p className="text-sm text-muted-dark">
        Showing {indexOfFirst + 1}–{Math.min(indexOfLast, totalItems)} of{" "}
        {totalItems}
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="p-2 border border-slate-200 disabled:opacity-40 hover:bg-slate-50"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="text-sm text-ink px-2">
          Page {currentPage} of {totalPages}
        </span>
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage >= totalPages}
          className="p-2 border border-slate-200 disabled:opacity-40 hover:bg-slate-50"
          aria-label="Next page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function usePaginatedSlice(items, currentPage, perPage) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const indexOfLast = currentPage * perPage;
  const indexOfFirst = indexOfLast - perPage;
  const slice = items.slice(indexOfFirst, indexOfLast);
  return { slice, totalPages, indexOfFirst, indexOfLast };
}
