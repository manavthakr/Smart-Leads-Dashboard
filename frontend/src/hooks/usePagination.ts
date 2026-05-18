import { useState } from 'react';

interface UsePaginationOptions {
  initialPage?: number;
  limit?: number;
}

interface UsePaginationReturn {
  page: number;
  limit: number;
  setPage: (page: number) => void;
  goToNext: () => void;
  goToPrev: () => void;
  resetPage: () => void;
}

export const usePagination = ({
  initialPage = 1,
  limit = 10,
}: UsePaginationOptions = {}): UsePaginationReturn => {
  const [page, setPage] = useState(initialPage);

  const goToNext = () => setPage((p) => p + 1);
  const goToPrev = () => setPage((p) => Math.max(1, p - 1));
  const resetPage = () => setPage(1);

  return { page, limit, setPage, goToNext, goToPrev, resetPage };
};
