// src/hooks/usePayroll.ts

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export interface PayrollPeriod {
  id: number;
  period_name: string;
  start_date: string;
  end_date: string;
  status: 'open' | 'closed' | 'approved' | 'paid';
  created_at: string;
}

export interface Payslip {
  id: number;
  employee_id: number;
  payroll_period_id: number;
  basic_pay: number;
  holiday_pay: number;
  gross_pay: number;
  sss_deduction: number;
  philhealth_deduction: number;
  pagibig_deduction: number;
  tax_deduction: number;
  total_deductions: number;
  net_pay: number;
  status: 'draft' | 'approved' | 'paid';
  approved_date?: string;
  paid_date?: string;
  employee?: {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
  };
}

const token = localStorage.getItem('token');

export function usePayroll() {
  const queryClient = useQueryClient();

  // Get all payroll periods
  const { data: periods = [], isLoading: periodsLoading } = useQuery({
    queryKey: ['payroll-periods'],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/payroll/periods`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data.data || [];
    },
  });

  // Get pending payslips for a period
  const { data: pendingPayslips = [] } = useQuery({
    queryKey: ['pending-payslips'],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/payroll/1/pending`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data.data || [];
    },
  });

  // Create payroll period
  const createPeriodMutation = useMutation({
    mutationFn: async (periodData: Omit<PayrollPeriod, 'id' | 'created_at'>) => {
      const { data } = await axios.post(`${API_URL}/payroll/periods`, periodData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payroll-periods'] });
    },
  });

  // Generate payslips for period
  const generatePayslipsMutation = useMutation({
    mutationFn: async (periodId: number) => {
      const { data } = await axios.post(
        `${API_URL}/payroll/${periodId}/generate`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payroll-periods', 'pending-payslips'] });
    },
  });

  // Approve payslip
  const approvePayslipMutation = useMutation({
    mutationFn: async (payslipId: number) => {
      const { data } = await axios.post(
        `${API_URL}/payslips/${payslipId}/approve`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pending-payslips'] });
    },
  });

  // Batch approve payslips
  const batchApproveMutation = useMutation({
    mutationFn: async (payslipIds: number[]) => {
      const { data } = await axios.post(
        `${API_URL}/payslips/batch-approve`,
        { payslip_ids: payslipIds },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pending-payslips'] });
    },
  });

  // Mark payslip as paid
  const markAsPaidMutation = useMutation({
    mutationFn: async (payslipId: number) => {
      const { data } = await axios.post(
        `${API_URL}/payslips/${payslipId}/mark-paid`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pending-payslips'] });
    },
  });

  // Get payroll summary
  const { data: summary } = useQuery({
    queryKey: ['payroll-summary'],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/payroll/1/summary`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data.summary || {};
    },
  });

  return {
    periods,
    pendingPayslips,
    summary,
    periodsLoading,
    createPeriod: createPeriodMutation.mutate,
    generatePayslips: generatePayslipsMutation.mutate,
    approvePayslip: approvePayslipMutation.mutate,
    batchApprove: batchApproveMutation.mutate,
    markAsPaid: markAsPaidMutation.mutate,
    isCreatingPeriod: createPeriodMutation.isPending,
    isGenerating: generatePayslipsMutation.isPending,
    isApproving: approvePayslipMutation.isPending,
  };
}