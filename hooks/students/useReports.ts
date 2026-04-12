'use client';

import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import { 
  getStudentReports, 
  submitStaseReport, 
  StaseReport, 
  ReportType 
} from '@/services/students/report.service';
import { getActiveStaseGroup, AttendanceStatus } from '@/services/students/attendance.service';

type ActiveGroup = NonNullable<AttendanceStatus['activeStaseGroup']>;

export function useReports(token: string) {
  const [reports, setReports] = useState<StaseReport[]>([]);
  const [activeGroup, setActiveGroup] = useState<ActiveGroup | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Form State
  const [reportType, setReportType] = useState<ReportType>('LOGBOOK');
  const [gdriveUrl, setGdriveUrl] = useState('');

  const fetchData = useCallback(async () => {
    if (!token) return;
    
    setIsLoading(true);
    try {
      const [reportsRes, groupRes] = await Promise.all([
        getStudentReports(token),
        getActiveStaseGroup(token)
      ]);

      if (reportsRes.success) setReports(reportsRes.data || []);
      if (groupRes.success) setActiveGroup(groupRes.data || null);
    } catch (error) {
      console.error('Fetch reports error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) {
      toast.error('Sesi tidak valid. Silakan login kembali.');
      return;
    }

    if (!activeGroup) {
      toast.error('Gagal mendapatkan stase aktif.');
      return;
    }

    if (!gdriveUrl.includes('drive.google.com')) {
      toast.error('Mohon masukkan URL Google Drive yang valid.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await submitStaseReport(token, {
        staseGroupId: activeGroup.id,
        type: reportType,
        gdriveUrl,
      });

      if (res.success) {
        toast.success(res.message);
        setIsDialogOpen(false);
        setGdriveUrl('');
        fetchData();
      } else {
        toast.error(res.message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const openSubmitDialog = () => {
    setReportType('LOGBOOK');
    setGdriveUrl('');
    setIsDialogOpen(true);
  };

  const openEditDialog = (report: StaseReport) => {
    setReportType(report.type);
    setGdriveUrl(report.gdriveUrl);
    setIsDialogOpen(true);
  };

  return {
    reports,
    activeGroup,
    isLoading,
    isSubmitting,
    isDialogOpen,
    setIsDialogOpen,
    reportType,
    setReportType,
    gdriveUrl,
    setGdriveUrl,
    handleSubmit,
    openSubmitDialog,
    openEditDialog,
    refresh: fetchData,
  };
}
