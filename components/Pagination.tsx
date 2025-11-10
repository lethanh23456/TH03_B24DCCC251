'use client';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalProducts: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  totalProducts,
  onPageChange
}: PaginationProps) {
  const startProduct = (currentPage - 1) * 6 + 1;
  const endProduct = Math.min(currentPage * 6, totalProducts);

  return (
    <div className="flex items-center justify-between mt-8 bg-white p-4 rounded-lg shadow-md">
      <div className="text-sm text-gray-700">
        Hiển thị <span className="font-semibold">{startProduct}</span> đến{' '}
        <span className="font-semibold">{endProduct}</span> trong tổng số{' '}
        <span className="font-semibold">{totalProducts}</span> sản phẩm
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
        >
          Previous
        </button>

     
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`px-4 py-2 rounded transition ${
              currentPage === page
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}