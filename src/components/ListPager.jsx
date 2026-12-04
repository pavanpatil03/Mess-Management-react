export default function ListPager({ page, totalPages, total, start, end, onPageChange }) {
  if (!total) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-white border-t">
      <p className="text-sm text-gray-600">
        Showing {start}-{end} of {total}
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="border rounded-lg px-3 py-2 disabled:opacity-50"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </button>
        <span className="text-sm px-1">
          Page {page} of {totalPages}
        </span>
        <button
          type="button"
          className="border rounded-lg px-3 py-2 disabled:opacity-50"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
