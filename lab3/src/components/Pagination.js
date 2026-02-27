import React from "react";
import "./Pagination.css";

export default function Pagination({ page, setPage, totalPages }) {
  if (totalPages <= 1) return null;

  const maxFirstRow = 14;
  const allPages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const firstRow = allPages.slice(0, maxFirstRow);
  const secondRow = allPages.slice(maxFirstRow);

  const prev = () => setPage(Math.max(1, page - 1));
  const next = () => setPage(Math.min(totalPages, page + 1));

  const renderRow = (pages) =>
    pages.map((p) => (
      <button
        key={p}
        onClick={() => setPage(p)}
        className={p === page ? "active" : ""}
      >
        {p}
      </button>
    ));

  return (
    <div className="pagination">
      <div style={{ marginBottom: 4 }}>
        <button onClick={prev} disabled={page === 1}>Prev</button>
        {renderRow(firstRow)}
      
      </div>

      {secondRow.length > 0 && (
        <div style={{ marginTop: 4 }}>
          {renderRow(secondRow)}
            <button onClick={next} disabled={page === totalPages}>Next</button>
        </div>
      )}

      <div className="page-info">
        Хуудас {page} / {totalPages}
      </div>
    </div>
  );
}
