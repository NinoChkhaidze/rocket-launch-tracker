function Pagination({ page, pageCount, perPage, onPageChange, onPerPageChange }) {
  return (
    <nav className="pagination" aria-label="Pagination">
      <button type="button" className="link-button" disabled={page === 0}
        onClick={() => onPageChange(page - 1)}>Previous</button>
      <span aria-live="polite">Page {page + 1} of {pageCount}</span>
      <button type="button" className="link-button" disabled={page >= pageCount - 1}
        onClick={() => onPageChange(page + 1)}>Next</button>
      <select className="pill" aria-label="Launches per page" value={perPage}
        onChange={(event) => onPerPageChange(Number(event.target.value))}>
        {[3, 6, 12].map((count) => (
          <option key={count} value={count}>{count} per page</option>
        ))}
      </select>
    </nav>
  );
}

export default Pagination;
