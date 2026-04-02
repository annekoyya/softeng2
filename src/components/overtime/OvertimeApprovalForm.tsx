import { useState } from 'react';
import { useOvertimeBalance } from '@/hooks/useOvertimeBalance';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

export function OvertimeApprovalForm() {
  const { pending, approveOvertime, rejectOvertime, batchApproveOvertimes } = useOvertimeBalance();
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [rejectingId, setRejectingId] = useState<number | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  const handleSelectAll = (e: any) => {
    if (e.target.checked) {
      setSelectedIds(pending.map((ot: any) => ot.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id: number, checked: boolean) => {
    if (checked) {
      setSelectedIds([...selectedIds, id]);
    } else {
      setSelectedIds(selectedIds.filter(sid => sid !== id));
    }
  };

  const handleBatchApprove = () => {
    if (selectedIds.length === 0) return;
    batchApproveOvertimes(selectedIds);
    setSelectedIds([]);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Pending Overtime Approvals</h3>
        {selectedIds.length > 0 && (
          <Button onClick={handleBatchApprove} className="bg-green-600">
            Approve Selected ({selectedIds.length})
          </Button>
        )}
      </div>

      {pending.length === 0 ? (
        <Card className="p-4 text-center text-gray-500">
          No pending overtime requests
        </Card>
      ) : (
        <div className="space-y-2">
          {/* Select All */}
          <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
            <Checkbox onChange={handleSelectAll} />
            <span className="text-sm font-medium">Select All</span>
          </div>

          {/* Overtime Items */}
          {pending.map((overtime: any) => (
            <Card key={overtime.id} className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <Checkbox
                  checked={selectedIds.includes(overtime.id)}
                  onChange={(e) => handleSelectOne(overtime.id, (e.target as HTMLInputElement).checked)}
                />
                <div>
                  <p className="font-semibold">
                    {overtime.employee?.first_name} {overtime.employee?.last_name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {overtime.date} • {overtime.hours_worked}h • {overtime.day_type}
                  </p>
                </div>
              </div>

              {rejectingId !== overtime.id ? (
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => approveOvertime(overtime.id)}
                    className="bg-green-600"
                  >
                    Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => setRejectingId(overtime.id)}
                  >
                    Reject
                  </Button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Reason..."
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    className="border rounded px-2 py-1 text-sm"
                  />
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => {
                      rejectOvertime({ id: overtime.id, reason: rejectionReason });
                      setRejectingId(null);
                      setRejectionReason('');
                    }}
                  >
                    Confirm
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setRejectingId(null)}
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}