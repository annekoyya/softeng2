import { useState, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export interface OvertimeRequest {
  id: number;
  employee_id: number;
  date: string;
  hours_worked: number;
  day_type: 'regular' | 'rest_day' | 'special_holiday' | 'regular_holiday';
  status: 'pending' | 'approved' | 'rejected';
  calculated_pay?: number;
  approved_at?: string;
  rejected_at?: string;
  rejection_reason?: string;
  employee?: {
    id: number;
    first_name: string;
    last_name: string;
  };
}

export function useOvertimeBalance() {
  const queryClient = useQueryClient();

  // Get all overtimes
  const { data: overtimes = [], isLoading } = useQuery({
    queryKey: ['overtimes'],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/overtime`);
      return data.data || [];
    },
  });

  // Get pending overtimes
  const { data: pending = [] } = useQuery({
    queryKey: ['overtime-pending'],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/overtime/pending`);
      return data.data || [];
    },
  });

  // Create overtime
  const createMutation = useMutation({
    mutationFn: async (data: Partial<OvertimeRequest>) => {
      const { data: result } = await axios.post(`${API_URL}/overtime`, data);
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['overtimes'] });
    },
  });

  // Approve overtime
  const approveMutation = useMutation({
    mutationFn: async (id: number) => {
      const { data } = await axios.post(`${API_URL}/overtime/${id}/approve`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['overtimes', 'overtime-pending'] });
    },
  });

  // Reject overtime
  const rejectMutation = useMutation({
    mutationFn: async ({ id, reason }: { id: number; reason: string }) => {
      const { data } = await axios.post(`${API_URL}/overtime/${id}/reject`, { reason });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['overtimes', 'overtime-pending'] });
    },
  });

  // Batch approve
  const batchApproveMutation = useMutation({
    mutationFn: async (ids: number[]) => {
      const { data } = await axios.post(`${API_URL}/overtime/batch-approve`, {
        overtime_ids: ids,
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['overtimes', 'overtime-pending'] });
    },
  });

  return {
    overtimes,
    pending,
    isLoading,
    createOvertime: createMutation.mutate,
    approveOvertime: approveMutation.mutate,
    rejectOvertime: rejectMutation.mutate,
    batchApproveOvertimes: batchApproveMutation.mutate,
    isApproving: approveMutation.isPending,
    isRejecting: rejectMutation.isPending,
  };
}