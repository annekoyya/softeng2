import React, { useState } from 'react';
import { useHolidayIntegration } from '@/hooks/useHolidayIntegration';
import { HolidayCalendar } from '@/components/holiday/HolidayCalendar';
import { HolidayPayBreakdown } from '@/components/holiday/HolidayPayBreakdown';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export default function HolidayCalendarPage() {
  const { createHoliday, monthHolidays } = useHolidayIntegration();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    type: 'regular',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createHoliday(formData as any);
    setFormData({ name: '', date: '', type: 'regular' });
    setShowForm(false);
  };

  const regularCount = (monthHolidays as any[]).filter((h) => h.type === 'regular').length;
  const specialCount = (monthHolidays as any[]).filter((h) => h.type === 'special').length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Holiday Calendar</h1>
        <Button onClick={() => setShowForm(!showForm)} className="bg-blue-600">
          <Plus className="w-4 h-4 mr-2" />
          Add Holiday
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-gray-600">Total Holidays</p>
          <p className="text-3xl font-bold">{monthHolidays.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600">National Holidays</p>
          <p className="text-3xl font-bold text-red-600">{regularCount}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-gray-600">Special Holidays</p>
          <p className="text-3xl font-bold text-orange-600">{specialCount}</p>
        </Card>
      </div>

      {/* Form */}
      {showForm && (
        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Holiday Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  placeholder="e.g., New Year"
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
                <label className="block text-sm font-medium mb-1">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="regular">National Holiday (1.50x)</option>
                  <option value="special">Special Holiday (1.30x)</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2">
              <Button type="submit" className="bg-green-600">Create</Button>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Calendar */}
      <HolidayCalendar />

      {/* Sample Holiday Pay Breakdown */}
      {monthHolidays.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Holiday Pay Examples</h3>
          <HolidayPayBreakdown
            holidayName={(monthHolidays[0] as any).name}
            holidayDate={(monthHolidays[0] as any).date}
            dailyRate={1500}
            multiplier={(monthHolidays[0] as any).type === 'regular' ? 1.50 : 1.30}
          />
        </div>
      )}
    </div>
  );
}