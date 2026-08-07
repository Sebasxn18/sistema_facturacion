import './Pagination.css';

function Pagination({ currentPage, onPageChange, pages }) {
  return (
    <div className="pagination">
      {pages.map((page) => (
        <button
          key={page}
          className={`pagination__item ${page === currentPage ? 'active' : ''}`}
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}
      <button className="pagination__item pagination__next" onClick={() => onPageChange(currentPage + 1)}>
        &gt;
      </button>
    </div>
  );
}

export default Pagination;
