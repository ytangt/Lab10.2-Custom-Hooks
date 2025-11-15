import { useState } from "react";

function usePagination(totalItems: number,itemsPerPage: number = 10,initialPage: number = 1) {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (currentPage < 1) {
    setCurrentPage(1);
  } else if (currentPage > totalPages) {
    setCurrentPage(totalPages);
  }

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage - 1;

  const itemsOnCurrentPage =
    endIndex < totalItems ? endIndex - startIndex + 1 : totalItems - startIndex;

  return {
    currentPage,
    totalPages,
    startIndex, 
    endIndex, 
    itemsOnCurrentPage, 
    setPage: setCurrentPage, 
    prevPage: () => setCurrentPage(currentPage - 1), 
    canPrevPage: currentPage > 1, 
  };
}

export default usePagination;