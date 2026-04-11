import { useState, useCallback, useEffect } from 'react';
import { toast } from 'sonner';
import { 
  getStaseTemplateAction,
  createStaseAspectAction,
  updateStaseAspectAction,
  deleteStaseAspectAction,
  createStaseSubIndicatorAction,
  updateStaseSubIndicatorAction,
  deleteStaseSubIndicatorAction
} from '@/app/actions/admin/stase';
import { StaseAssessmentTemplate } from '@/types/stase';

export function useManageAspects(initialTemplate: StaseAssessmentTemplate, open: boolean) {
  const [template, setTemplate] = useState<StaseAssessmentTemplate>(initialTemplate);
  const [isLoading, setIsLoading] = useState(false);
  const [isActionLoading, setIsActionLoading] = useState<string | null>(null);

  const refreshData = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await getStaseTemplateAction(initialTemplate.id);
      if (result.success && result.data) {
        setTemplate(result.data);
      }
    } catch {
      toast.error('Gagal menyinkronkan data');
    } finally {
      setIsLoading(false);
    }
  }, [initialTemplate.id]);

  useEffect(() => {
    if (open) {
      refreshData();
    }
  }, [open, refreshData]);

  const addAspect = async (name: string) => {
    if (!name.trim()) return false;
    setIsActionLoading('add-aspect');
    try {
      const result = await createStaseAspectAction(template.id, name);
      if (result.success) {
        toast.success(result.message);
        refreshData();
        return true;
      } else {
        toast.error(result.message);
        return false;
      }
    } catch {
      toast.error('Gagal menambah aspek');
      return false;
    } finally {
      setIsActionLoading(null);
    }
  };

  const updateAspect = async (id: string, name: string) => {
    if (!name.trim()) return false;
    setIsActionLoading(`update-aspect-${id}`);
    try {
      const result = await updateStaseAspectAction(id, name);
      if (result.success) {
        toast.success(result.message);
        refreshData();
        return true;
      } else {
        toast.error(result.message);
        return false;
      }
    } catch {
      toast.error('Gagal memperbarui aspek');
      return false;
    } finally {
      setIsActionLoading(null);
    }
  };

  const deleteAspect = async (id: string) => {
    setIsActionLoading(`delete-aspect-${id}`);
    try {
      const result = await deleteStaseAspectAction(id);
      if (result.success) {
        toast.success(result.message);
        refreshData();
        return true;
      } else {
        toast.error(result.message);
        return false;
      }
    } catch {
      toast.error('Gagal menghapus aspek');
      return false;
    } finally {
      setIsActionLoading(null);
    }
  };

  const addSubIndicator = async (aspectId: string, data: { name: string; weight: number }) => {
    if (!data.name || !data.weight) return false;
    setIsActionLoading(`add-sub-${aspectId}`);
    try {
      const result = await createStaseSubIndicatorAction(aspectId, data);
      if (result.success) {
        toast.success(result.message);
        refreshData();
        return true;
      } else {
        toast.error(result.message);
        return false;
      }
    } catch {
      toast.error('Gagal menambah sub-indikator');
      return false;
    } finally {
      setIsActionLoading(null);
    }
  };

  const updateSubIndicator = async (id: string, data: { name: string; weight: number }) => {
    if (!data.name) return false;
    setIsActionLoading(`update-sub-${id}`);
    try {
      const result = await updateStaseSubIndicatorAction(id, data);
      if (result.success) {
        toast.success(result.message);
        refreshData();
        return true;
      } else {
        toast.error(result.message);
        return false;
      }
    } catch {
      toast.error('Gagal memperbarui sub-indikator');
      return false;
    } finally {
      setIsActionLoading(null);
    }
  };

  const deleteSubIndicator = async (id: string) => {
    setIsActionLoading(`delete-sub-${id}`);
    try {
      const result = await deleteStaseSubIndicatorAction(id);
      if (result.success) {
        toast.success(result.message);
        refreshData();
        return true;
      } else {
        toast.error(result.message);
        return false;
      }
    } catch {
      toast.error('Gagal menghapus sub-indikator');
      return false;
    } finally {
      setIsActionLoading(null);
    }
  };

  return {
    template,
    isLoading,
    isActionLoading,
    refreshData,
    addAspect,
    updateAspect,
    deleteAspect,
    addSubIndicator,
    updateSubIndicator,
    deleteSubIndicator,
  };
}
