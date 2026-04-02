import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Props {
  hoursWorked: number;
  hourlyRate: number;
  multiplier: number;
  dayType: string;
}

export function OvertimeCalculationBreakdown({
  hoursWorked,
  hourlyRate,
  multiplier,
  dayType
}: Props) {
  const totalAmount = hoursWorked * hourlyRate * multiplier;

  return (
    <Card className="p-4 space-y-3">
      <h4 className="font-semibold">OT Pay Calculation</h4>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-gray-600">Hours</p>
          <p className="text-lg font-bold">{hoursWorked}h</p>
        </div>
        <div>
          <p className="text-gray-600">Hourly Rate</p>
          <p className="text-lg font-bold">₱{hourlyRate.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-gray-600">Multiplier</p>
          <Badge>{multiplier}x</Badge>
        </div>
        <div>
          <p className="text-gray-600">Day Type</p>
          <p className="text-sm">{dayType}</p>
        </div>
      </div>

      <div className="bg-blue-50 p-3 rounded">
        <p className="text-2xl font-bold text-green-600">
          ₱{totalAmount.toFixed(2)}
        </p>
        <p className="text-xs text-gray-600 mt-1">
          {hoursWorked}h × ₱{hourlyRate.toFixed(2)} × {multiplier}x
        </p>
      </div>
    </Card>
  );
}