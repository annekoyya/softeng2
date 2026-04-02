import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Props {
  holidayName: string;
  holidayDate: string;
  dailyRate: number;
  multiplier: number;
  hoursWorked?: number;
}

export function HolidayPayBreakdown({
  holidayName,
  holidayDate,
  dailyRate,
  multiplier,
  hoursWorked
}: Props) {
  const holidayPay = hoursWorked 
    ? (dailyRate / 8) * hoursWorked * multiplier
    : dailyRate * multiplier;

  return (
    <Card className="p-4 space-y-3">
      <div className="flex justify-between items-start">
        <div>
          <p className="font-semibold">{holidayName}</p>
          <p className="text-sm text-gray-600">{holidayDate}</p>
        </div>
        <Badge variant={multiplier === 1.50 ? 'destructive' : 'secondary'}>
          {multiplier}x Multiplier
        </Badge>
      </div>

      <div className="bg-gray-50 p-3 rounded space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Daily Rate:</span>
          <span className="font-semibold">₱{dailyRate.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Multiplier:</span>
          <span className="font-semibold text-orange-600">{multiplier}x</span>
        </div>
        {hoursWorked && (
          <div className="flex justify-between">
            <span>Hours Worked:</span>
            <span className="font-semibold">{hoursWorked}h</span>
          </div>
        )}
        <div className="border-t pt-2 flex justify-between font-bold text-green-600">
          <span>Holiday Pay:</span>
          <span>₱{holidayPay.toFixed(2)}</span>
        </div>
      </div>

      <p className="text-xs text-gray-500 italic">
        {hoursWorked 
          ? 'Employee worked on holiday' 
          : 'Full pay holiday (no work required)'}
      </p>
    </Card>
  );
}