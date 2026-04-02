import { useState, useCallback, useEffect } from 'react';
import { api } from './api';

interface LeaveBalance {
  accrued: number;
  remaining: number;
  used: number;
  carryover: number;
  pending_approval: number;
}

interface LeaveBalanceSummary {
  [key: string]: LeaveBalance;
}

export const useLeaveBalance = (employeeId?: number) => {
  const [summary, setSummary] = useState<LeaveBalanceSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get leave balance summary
  const getLeaveBalance = useCallback(async (year: number = new Date().getFullYear()) => {
    if (!employeeId) return;
    setLoading(true);
    try {
      const response = await api.employee().get(`leave-balances/${employeeId}/summary?year=${year}`);
      const data = await response.json();
      setSummary(data.summary);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch leave balance');
    } finally {
      setLoading(false);
    }
  }, [employeeId]);

  // Accrue leaves for current month
  const accrueLeaves = useCallback(async (year?: number, month?: number) => {
    if (!employeeId) return;
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (year) params.append('year', year.toString());
      if (month) params.append('month', month.toString());
      
      await api.employee().post(
        `leave-balances/${employeeId}/accrue?${params}`,
        {}
      );
      await getLeaveBalance(year);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to accrue leaves');
    } finally {
      setLoading(false);
    }
  }, [employeeId, getLeaveBalance]);

  // Adjust balance (for HR)
  const adjustBalance = useCallback(async (
    leaveType: string,
    days: number,
    reason: string
  ) => {
    if (!employeeId) return;
    setLoading(true);
    try {
      await api.employee().post(`leave-balances/${employeeId}/adjust`, {
        leave_type: leaveType,
        days,
        reason,
      });
      await getLeaveBalance();
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to adjust balance');
    } finally {
      setLoading(false);
    }
  }, [employeeId, getLeaveBalance]);

  useEffect(() => {
    if (employeeId) {
      getLeaveBalance();
    }
  }, [employeeId, getLeaveBalance]);

  return {
    summary,
    loading,
    error,
    getLeaveBalance,
    accrueLeaves,
    adjustBalance,
  };
};

export default useLeaveBalance;