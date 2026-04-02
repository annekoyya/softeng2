// src/hooks/useAttendance.ts

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export interface AttendanceRecord {
  id: number;
  employee_id: number;
  date: string;
  status: 'Present' | 'Absent' | 'Late' | 'On-leave' | 'Holiday';
  check_in?: string;
  check_out?: string;
  notes?: string;
}

const token = localStorage.getItem('token');

export function useAttendance(employeeId?: number, month?: number, year?: number) {
  const queryClient = useQueryClient();

  // Get attendance records for employee
  const { data: attendanceRecords = [] } = useQuery({
    queryKey: ['attendance-records', employeeId, month, year],
    queryFn: async () => {
      if (!employeeId) return [];
      const { data } = await axios.get(`${API_URL}/attendance/employee/${employeeId}`, {
        params: { month, year },
        headers: { Authorization: `Bearer ${token}` },
      });
      return data.records?.data || [];
    },
    enabled: !!employeeId,
  });

  // Get attendance for specific date
  const { data: dateAttendance = [] } = useQuery({
    queryKey: ['attendance-by-date'],
    queryFn: async () => {
      const today = new Date().toISOString().split('T')[0];
      const { data } = await axios.get(`${API_URL}/attendance/date/${today}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data.records || [];
    },
  });

  // Record attendance
  const recordMutation = useMutation({
    mutationFn: async (attendanceData: Omit<AttendanceRecord, 'id'>) => {
      const { data } = await axios.post(`${API_URL}/attendance/record`, attendanceData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['attendance-records', 'attendance-by-date'] });
    },
  });

  // Update attendance
  const updateMutation = useMutation({
    mutationFn: async ({
      id,
      ...updates
    }: {
      id: number;
    } & Partial<AttendanceRecord>) => {
      const { data } = await axios.put(`${API_URL}/attendance/${id}`, updates, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['attendance-records', 'attendance-by-date'] });
    },
  });

  // Get my attendance
  const { data: myAttendance = [] } = useQuery({
    queryKey: ['my-attendance', month, year],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/attendance/my-records`, {
        params: { month, year },
        headers: { Authorization: `Bearer ${token}` },
      });
      return data.data || [];
    },
  });

  return {
    attendanceRecords,
    dateAttendance,
    myAttendance,
    recordAttendance: recordMutation.mutate,
    updateAttendance: updateMutation.mutate,
    isRecording: recordMutation.isPending,
    isUpdating: updateMutation.isPending,
  };
}