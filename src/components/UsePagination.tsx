import { useState } from "react";
import usePagination from "../hooks/UsePagination";

function PaginationDemo() {
  const [items, setItems] = useState(
    Array.from({ length: 100 }, (_, i) => "Item " + (i + 1)),
  );

  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  const {
    currentPage,
    totalPages,
    startIndex,
    endIndex,
    itemsOnCurrentPage,
    setPage,
    nextPage,
    prevPage,
    canNextPage,
    canPrevPage,
  } = usePagination(items.length, itemsPerPage);

 const currentItems = items.slice(startIndex, endIndex);

  return (
    <div>
      <h2>Pagination Demo</h2>
      <div>
        <select
          value={itemsPerPage}
          onChange={(e) => setItemsPerPage(parseInt(e.target.value))}
        >
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="15">15</option>
          <option value="20">20</option>
        </select>

        <div>Total Items: {items.length}</div>
      </div>
      <hr/>
      <ul>
        {currentItems.map((item, index) => (
          <li key = {index}>{item}</li>
        ))}
      </ul>
      <div>
        <button onClick={prevPage} disabled={!canPrevPage}>
          Previous
        </button>
      
        <span >
          Page {currentPage} of {totalPages}
        </span>

        <button onClick={nextPage} disabled={!canNextPage}>
          Next
        </button>
      </div>

    </div>
  );
}

export default PaginationDemo;