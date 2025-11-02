import { Button } from "@/lib/imports";

interface PaginationProps {
  currentPage: number;
  setCurrentPage: (page: number) => void;
  totalPages: number;
}

export default function Pagination({
  currentPage,
  setCurrentPage,
  totalPages,
}: PaginationProps) {
  const pages: (number | string)[] = [];
  const maxVisible = 4;

  if (totalPages <= maxVisible) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    if (currentPage <= 3) pages.push(1, 2, 3, "...", totalPages);
    else if (currentPage >= totalPages - 2)
      pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
    else
      pages.push(
        1,
        "...",
        currentPage - 1,
        currentPage,
        currentPage + 1,
        "...",
        totalPages
      );
  }

  return (
    <div className="flex justify-center items-center gap-2 mt-6 text-sm">
      {/* Previous Button */}
      <Button
        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="px-4 py-2 rounded-full border border-gray-300 bg-white hover:bg-gray-100 disabled:opacity-50 transition"
      >
        &lt;
      </Button>

      {/* Page Numbers */}
      {pages.map((page, idx) => (
        <Button
          key={idx}
          onClick={() => typeof page === "number" && setCurrentPage(page)}
          disabled={page === "..."}
          className={`
            px-4 py-2 rounded-full border 
            ${currentPage === page ? "bg-blue-600 text-white border-blue-600 " : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"} 
            ${page === "..." ? "cursor-default bg-transparent border-none text-gray-400" : ""} 
            transition
          `}
        >
          {page}
        </Button>
      ))}

      {/* Next Button */}
      <Button
        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="px-4 py-2 rounded-full border border-gray-300 bg-white hover:bg-gray-100 disabled:opacity-50 transition"
      >
        &gt;
      </Button>
    </div>
  );
}
