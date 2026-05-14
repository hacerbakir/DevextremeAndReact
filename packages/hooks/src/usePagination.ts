import { useState, useCallback } from 'react';
import type { TableQueryParams } from '@repo/types';

interface UsePaginationReturn {
  params: TableQueryParams;
  setPage: (page: number) => void;
  setPageSize: (pageSize: number) => void;
  setSearch: (search: string) => void;
  setSortBy: (field: string, dir?: 'asc' | 'desc') => void;
  setFilter: (key: string, value: string | string[]) => void;
  resetFilters: () => void;
}

const DEFAULT_PARAMS: TableQueryParams = {
  page: 0,
  pageSize: 20,
  sortBy: undefined,
  sortDir: 'asc',
  search: '',
  filters: {},
};

export function usePagination(initial?: Partial<TableQueryParams>): UsePaginationReturn {
  const [params, setParams] = useState<TableQueryParams>({
    ...DEFAULT_PARAMS,
    ...initial,
  });

  const setPage = useCallback((page: number) => {
    setParams((p) => ({ ...p, page }));
  }, []);

  const setPageSize = useCallback((pageSize: number) => {
    setParams((p) => ({ ...p, pageSize, page: 0 }));
  }, []);

  const setSearch = useCallback((search: string) => {
    setParams((p) => ({ ...p, search, page: 0 }));
  }, []);

  const setSortBy = useCallback((field: string, dir: 'asc' | 'desc' = 'asc') => {
    setParams((p) => ({ ...p, sortBy: field, sortDir: dir }));
  }, []);

  const setFilter = useCallback((key: string, value: string | string[]) => {
    setParams((p) => ({
      ...p,
      page: 0,
      filters: { ...p.filters, [key]: value },
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setParams((p) => ({ ...p, filters: {}, search: '', page: 0 }));
  }, []);

  return { params, setPage, setPageSize, setSearch, setSortBy, setFilter, resetFilters };
}