import React from "react";

export default function Pagination({ total, perPage, page, setPage }: { total: number, perPage: number, page: number, setPage: Function }) {
  const totalPages = Math.ceil(total / perPage);

  if (totalPages <= 1) return null;

  const handlePrev = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNext = () => {
    if (page < totalPages) setPage(page + 1);
  };

  return (
    <div  style={{ display: 'flex', justifyContent: 'center', alignItems: 'end', gap: '10px', marginTop: '20px' }}>
      <button
        onClick={handlePrev}
        disabled={page === 1}
        
      >
        Prev
      </button>

      <span className="text-sm font-medium">
        Page {page} of {totalPages}
      </span>

      <button
        onClick={handleNext}
        disabled={page === totalPages}
       
      >
        Next
      </button>
    </div>
  );
}
