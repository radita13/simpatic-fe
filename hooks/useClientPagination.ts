import { useState, useMemo } from 'react';

interface UseClientPaginationProps<T> {
  data: T[];
  itemsPerPage?: number;
  filterFn?: (item: T) => boolean;
}

export function useClientPagination<T>({
  data,
  itemsPerPage = 10,
  filterFn,
}: UseClientPaginationProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = useMemo(() => {
    return filterFn ? data.filter(filterFn) : data;
  }, [data, filterFn]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage) || 1;
  const validCurrentPage = Math.min(Math.max(1, currentPage), totalPages);

  const paginatedData = useMemo(() => {
    const startIndex = (validCurrentPage - 1) * itemsPerPage;
    return filteredData.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredData, validCurrentPage, itemsPerPage]);

  return {
    currentPage: validCurrentPage,
    totalPages,
    paginatedData,
    filteredData,
    totalItems: filteredData.length,
    setCurrentPage,
  };
}
