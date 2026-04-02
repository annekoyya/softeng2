import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { addDays, startOfMonth, endOfMonth, subMonths } from 'date-fns';

interface Props {
  onDateRangeChange: (from: string, to: string) => void;
}

export function DateRangeSelector({ onDateRangeChange }: Props) {
  const today = new Date();
  const [fromDate, setFromDate] = React.useState('');
  const [toDate, setToDate] = React.useState('');

  const handlePreset = (from: Date, to: Date) => {
    const fromStr = from.toISOString().split('T')[0];
    const toStr = to.toISOString().split('T')[0];
    setFromDate(fromStr);
    setToDate(toStr);
    onDateRangeChange(fromStr, toStr);
  };

  return (
    <Card className="p-4 space-y-3">
      <h4 className="font-semibold text-sm">Date Range Presets</h4>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => handlePreset(today, today)}
        >
          Today
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => handlePreset(addDays(today, -7), today)}
        >
          Last 7 Days
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => handlePreset(addDays(today, -30), today)}
        >
          Last 30 Days
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            handlePreset(startOfMonth(today), endOfMonth(today))
          }
        >
          This Month
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            const lastMonth = subMonths(today, 1);
            handlePreset(startOfMonth(lastMonth), endOfMonth(lastMonth));
          }}
        >
          Last Month
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            handlePreset(new Date(today.getFullYear(), 0, 1), today)
          }
        >
          YTD
        </Button>
      </div>

      {/* Custom Range */}
      <div className="border-t pt-3 space-y-2">
        <p className="text-sm font-medium">Custom Range</p>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="border rounded px-2 py-1 text-sm"
          />
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="border rounded px-2 py-1 text-sm"
          />
        </div>
        <Button
          size="sm"
          onClick={() => onDateRangeChange(fromDate, toDate)}
          className="w-full bg-blue-600"
        >
          Apply
        </Button>
      </div>
    </Card>
  );
}