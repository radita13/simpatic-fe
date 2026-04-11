'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useDebounce } from '@/hooks/useDebounce';
import { Stase } from '@/types/stase';

interface StaseSearchParams {
  page: number;
  search: string;
  courseOfferingId: string;
}

export function useStaseTable(searchParams: StaseSearchParams) {
  const router = useRouter();
  
  // Search state
  const [searchTerm, setSearchTerm] = useState(searchParams.search || '');
  const debouncedSearch = useDebounce(searchTerm, 300);

  // Dialog states
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedStase, setSelectedStase] = useState<Stase | null>(null);

  /**
   * Updates the URL with new search parameters
   */
  const updateUrl = useCallback(
    (updates: { search?: string; page?: number; courseOfferingId?: string | null }) => {
      const params = new URLSearchParams();

      const searchVal = updates.search !== undefined ? updates.search : searchParams.search;
      if (searchVal) params.set('search', searchVal);

      const offeringId =
        updates.courseOfferingId !== undefined
          ? updates.courseOfferingId === null
            ? ''
            : updates.courseOfferingId
          : searchParams.courseOfferingId;
      if (offeringId) params.set('courseOfferingId', offeringId);

      const pageVal = updates.page !== undefined ? updates.page : searchParams.page;
      if (pageVal > 1) params.set('page', pageVal.toString());

      const newUrl = `/dashboard/admin/stase${params.toString() ? '?' + params.toString() : ''}`;
      router.push(newUrl, { scroll: false });
    },
    [router, searchParams],
  );

  // Sync search with URL automatically
  useEffect(() => {
    if (debouncedSearch !== searchParams.search) {
      updateUrl({ search: debouncedSearch, page: 1 });
    }
  }, [debouncedSearch, searchParams.search, updateUrl]);

  /**
   * Opens a dialog for a specific stase
   */
  const openActionDialog = (stase: Stase, action: 'edit' | 'delete') => {
    setSelectedStase(stase);
    if (action === 'edit') setIsEditOpen(true);
    if (action === 'delete') setIsDeleteOpen(true);
  };

  /**
   * Handles page change
   */
  const handlePageChange = (newPage: number) => {
    updateUrl({ page: newPage });
  };

  /**
   * Handles offering filter change
   */
  const handleOfferingFilter = (offeringId: string | null) => {
    updateUrl({ courseOfferingId: offeringId, page: 1 });
  };

  return {
    // Search
    searchTerm,
    setSearchTerm,
    debouncedSearch,
    
    // Actions
    handlePageChange,
    handleOfferingFilter,
    openActionDialog,
    
    // Dialog states
    isEditOpen,
    setIsEditOpen,
    isDeleteOpen,
    setIsDeleteOpen,
    selectedStase,
    setSelectedStase,
    
    // Helpers
    currentPage: searchParams.page,
  };
}
