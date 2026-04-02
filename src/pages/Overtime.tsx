import React, { useState } from 'react';
import { useOvertimeBalance } from '@/hooks/useOvertimeBalance';
import { OvertimeApprovalForm } from '@/components/overtime/OvertimeApprovalForm';
import { OvertimeCalculationBreakdown } from '@/components/overtime/OvertimeCalculationBreakdown';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus } from 'lucide-react';

export default function OvertimePage() {
  const { overtimes, pending, createOvertime } = useOvertimeBalance();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    employee_id: '',
    date: '',
    hours_worked: '',
    day_type: 'regular',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createOvertime({
      employee_id: parseInt(formData.employee_id),
      date: formData.date,
      hours_worked: parseFloat(formData.hours_worked),
      day_type: formData.day_type,
    } as any);
    setFormData({ employee_id: '', date: '', hours_worked: '', day_type: 'regular' });
    setShowForm(false);
  };

  const approvedCount = (overtimes as any[]).filter((ot) => ot.status === 'approved').length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Overtime Management</h1>
        <Button onClick={() => setShowForm(!showForm)} className="bg-blue-600">
          <Plus className="w-4 h-4 mr-2" />
          New Request
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-gray-600">Pending</p>
          <p className="text-3xl font-bold text-orange-600">{pending.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600">Approved</p>
          <p className="text-3xl font-bold text-green-600">{approvedCount}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600">Total Requests</p>
          <p className="text-3xl font-bold">{overtimes.length}</p>
        </Card>
      </div>

      {/* Form */}
      {showForm && (
        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Employee ID</label>
                <input
                  type="number"
                  value={formData.employee_id}
                  onChange={(e) => setFormData({ ...formData, employee_id: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Hours</label>
                <input
                  type="number"
                  step="0.5"
                  value={formData.hours_worked}
                  onChange={(e) => setFormData({ ...formData, hours_worked: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Day Type</label>
                <select
                  value={formData.day_type}
                  onChange={(e) => setFormData({ ...formData, day_type: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="regular">Regular Day (1.25x)</option>
                  <option value="rest_day">Rest Day (1.30x)</option>
                  <option value="special_holiday">Special Holiday (1.30x)</option>
                  <option value="regular_holiday">National Holiday (1.50x)</option>
                </select>
              </div>
            </div>

            {formData.hours_worked && (
              <OvertimeCalculationBreakdown
                hoursWorked={parseFloat(formData.hours_worked) || 0}
                hourlyRate={250}
                multiplier={formData.day_type === 'regular' ? 1.25 : formData.day_type === 'rest_day' ? 1.30 : 1.50}
                dayType={formData.day_type}
              />
            )}

            <div className="flex gap-2">
              <Button type="submit" className="bg-green-600">Create</Button>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Approval Section */}
      <OvertimeApprovalForm />

      {/* All Overtimes */}
      <div>
        <h3 className="text-lg font-semibold mb-4">All Overtime Requests</h3>
        <div className="space-y-2">
          {(overtimes as any[]).map((ot) => (
            <Card key={ot.id} className="p-4 flex justify-between items-center">
              <div>
                <p className="font-semibold">{ot.hours_worked}h OT</p>
                <p className="text-sm text-gray-600">{ot.date} • {ot.day_type}</p>
              </div>
              <Badge variant={ot.status === 'approved' ? 'default' : 'secondary'}>
                {ot.status}
              </Badge>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}