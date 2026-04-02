import { useState } from 'react';
import { useHolidayIntegration } from '@/hooks/useHolidayIntegration';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trash2 } from 'lucide-react';

export function HolidayCalendar() {
  const { monthHolidays, selectedMonth, selectedYear, setSelectedMonth, deleteHoliday } = useHolidayIntegration();

  const handleMonthChange = (offset: number) => {
    let newMonth = selectedMonth + offset;
    let newYear = selectedYear;
    
    if (newMonth > 12) {
      newMonth = 1;
      newYear += 1;
    } else if (newMonth < 1) {
      newMonth = 12;
      newYear -= 1;
    }
    
    setSelectedMonth(newMonth);
  };

  const monthName = new Date(selectedYear, selectedMonth - 1).toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">{monthName}</h3>
        <div className="flex gap-2">
          <Button onClick={() => handleMonthChange(-1)} variant="outline">← Prev</Button>
          <Button onClick={() => handleMonthChange(1)} variant="outline">Next →</Button>
        </div>
      </div>

      {/* Holidays List */}
      <div className="space-y-2">
        {monthHolidays.length === 0 ? (
          <Card className="p-4 text-center text-gray-500">
            No holidays this month
          </Card>
        ) : (
          monthHolidays.map((holiday: any) => (
            <Card key={holiday.id} className="p-3 flex justify-between items-center">
              <div>
                <p className="font-semibold">{holiday.name}</p>
                <p className="text-sm text-gray-600">{new Date(holiday.date).toLocaleDateString()}</p>
              </div>
              <div className="flex gap-2 items-center">
                <Badge variant={holiday.type === 'regular' ? 'destructive' : 'secondary'}>
                  {holiday.type === 'regular' ? '1.50x' : '1.30x'}
                </Badge>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => deleteHoliday(holiday.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}