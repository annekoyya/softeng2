import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import useLeaveBalance from '@/hooks/useLeaveBalance';

const LEAVE_COLORS: Record<string, string> = {
  vacation: 'bg-blue-100 text-blue-800',
  sick: 'bg-red-100 text-red-800',
  emergency: 'bg-orange-100 text-orange-800',
  maternity: 'bg-purple-100 text-purple-800',
  paternity: 'bg-green-100 text-green-800',
  unpaid: 'bg-gray-100 text-gray-800',
};

export const LeaveBalanceWidget = ({ employeeId }: { employeeId: number }) => {
  const { summary, loading } = useLeaveBalance(employeeId);

  if (loading) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Leave Balance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center text-gray-500">Loading...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg">Leave Balance Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {summary && Object.entries(summary).map(([leaveType, balance]) => (
          <div key={leaveType} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-medium capitalize">{leaveType}</span>
              <Badge className={LEAVE_COLORS[leaveType] || 'bg-gray-100'}>
                {balance.remaining.toFixed(1)} days
              </Badge>
            </div>
            <Progress
              value={(balance.remaining / (balance.accrued + balance.carryover)) * 100}
              className="h-2"
            />
            <div className="text-xs text-gray-600 flex justify-between">
              <span>Accrued: {balance.accrued.toFixed(1)}</span>
              <span>Used: {balance.used.toFixed(1)}</span>
              <span>Pending: {balance.pending_approval.toFixed(1)}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default LeaveBalanceWidget;
