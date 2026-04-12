'use client';

import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import { submitAttendance, getActiveStaseGroup, AttendanceStatus } from '@/services/students/attendance.service';

type ActiveGroup = NonNullable<AttendanceStatus['activeStaseGroup']>;

/**
 * Haversine formula to calculate distance between two coordinates in meters
 */
function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371e3; // metres
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // in metres
}

export function useAttendance(token: string) {
  const [activeGroup, setActiveGroup] = useState<ActiveGroup | null>(null);
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);
  const [distance, setDistance] = useState<number | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchActiveGroup = useCallback(async () => {
    if (!token) return;
    
    setIsLoading(true);
    try {
      const res = await getActiveStaseGroup(token);
      if (res.success) {
        setActiveGroup(res.data || null);
      }
    } catch (error) {
      console.error('Fetch active group error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchActiveGroup();
  }, [fetchActiveGroup]);

  const getLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Browser Anda tidak mendukung geolokasi.');
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCoords({ latitude, longitude });
        setIsLocating(false);

        if (activeGroup?.latitude && activeGroup?.longitude) {
          const d = getDistance(latitude, longitude, activeGroup.latitude, activeGroup.longitude);
          setDistance(d);
        }
        toast.success('Lokasi berhasil didapatkan.');
      },
      (error) => {
        setIsLocating(false);
        let msg = 'Gagal mendapatkan lokasi.';
        if (error.code === 1) msg = 'Izin lokasi ditolak.';
        toast.error(msg);
      },
      { enableHighAccuracy: true },
    );
  };

  const handleAttendance = async () => {
    if (!token || !activeGroup || !coords) return;

    setIsSubmitting(true);
    const res = await submitAttendance(token, {
      staseGroupId: activeGroup.id,
      latitude: coords.latitude,
      longitude: coords.longitude,
    });

    if (res.success) {
      toast.success(res.message);
    } else {
      toast.error(res.message);
    }
    setIsSubmitting(false);
  };

  const isInRadius = distance !== null && activeGroup?.radius && distance <= activeGroup.radius;

  return {
    activeGroup,
    coords,
    distance,
    isLocating,
    isSubmitting,
    isLoading,
    currentTime,
    isInRadius,
    getLocation,
    handleAttendance,
    refresh: fetchActiveGroup,
  };
}
