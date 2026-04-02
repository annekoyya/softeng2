import { useState, useCallback } from 'react';
import { api } from './api';

interface OvertimeRequest {
  id: number;
  employee_id: number;
  employee_name: string;
  date: string;
  overtime_type: 'regular' | 'rest_day' | 'special_holiday' | 'regular_holiday';
  hours_requested: number;
  estimated_pay: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

interface OvertimeStats {
  pending_count: number;
  approved_this_month: number;
  total_hours_this_month: number;
  total_amount_this_month: number;
}

export const useOvertimeBalance = () => {
  const [pendings, setPendings] = useState<OvertimeRequest[]>([]);
  const [stats, setStats] = useState<OvertimeStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get pending overtime requests
  const getPendingOvertimes = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.employee().get('overtime-requests/pending');
      const data = await response.json();
      setPendings(data.data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch pending overtimes');
    } finally {
      setLoading(false);
    }
  }, []);

  // Get overtime stats
  const getOvertimeStats = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.employee().get('overtime-requests/stats');
      const data = await response.json();
      setStats(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch stats');
    } finally {
      setLoading(false);
    }
  }, []);

  // Approve single overtime
  const approveOvertime = useCallback(async (id: number, hoursApproved: number) => {
    setLoading(true);
    try {
      await api.employee().post(`overtime-requests/${id}/approve`, {
        hours_approved: hoursApproved,
      });
      await getPendingOvertimes();
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to approve overtime');
    } finally {
      setLoading(false);
    }
  }, [getPendingOvertimes]);

  // Reject overtime
  const rejectOvertime = useCallback(async (id: number, reason: string) => {
    setLoading(true);
    try {
      await api.employee().post(`overtime-requests/${id}/reject`, { reason });
      await getPendingOvertimes();
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to reject overtime');
    } finally {
      setLoading(false);
    }
  }, [getPendingOvertimes]);

  // Batch approve overtimes
  const batchApproveOvertimes = useCallback(async (ids: number[]) => {
    setLoading(true);
    try {
      await api.employee().post('overtime-requests/batch-approve', { ids });
      await getPendingOvertimes();
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to batch approve overtimes');
    } finally {
      setLoading(false);
    }
  }, [getPendingOvertimes]);

  return {
    pendings,
    stats,
    loading,
    error,
    getPendingOvertimes,
    getOvertimeStats,
    approveOvertime,
    rejectOvertime,
    batchApproveOvertimes,
  };
};

export default useOvertimeBalance;