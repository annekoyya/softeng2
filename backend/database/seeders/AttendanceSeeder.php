<?php

namespace Database\Seeders;

use App\Models\Employee;
use App\Models\Attendance;
use Illuminate\Database\Seeder;
use Carbon\Carbon;

class AttendanceSeeder extends Seeder
{
    /**
     * Seeds attendance records for the current month.
     */
    public function run(): void
    {
        $employees = Employee::where('status', 'active')->limit(15)->get();
        $now = Carbon::now();
        $startOfMonth = $now->copy()->startOfMonth();
        $endOfMonth = $now->copy()->endOfMonth();

        foreach ($employees as $employee) {
            $current = $startOfMonth->copy();

            while ($current <= $endOfMonth) {
                // Skip weekends
                if ($current->isWeekend()) {
                    $current->addDay();
                    continue;
                }

                $status = ['present', 'absent', 'late', 'on_leave', 'half_day'][rand(0, 4)];

                // Reduce chance of absent and late
                if (rand(1, 100) < 80) {
                    $status = 'present';
                } elseif (rand(1, 100) < 90) {
                    $status = 'late';
                }

                $timeIn = null;
                $timeOut = null;
                $hoursWorked = 0;

                if ($status === 'present' || $status === 'late') {
                    $baseTime = $current->copy()->setHour(8)->setMinute(0);
                    $lateMin = $status === 'late' ? rand(5, 45) : 0;
                    $timeIn = $baseTime->addMinutes($lateMin)->format('H:i:s');
                    $timeOut = $current->copy()->setHour(17)->setMinute(0)->format('H:i:s');
                    $hoursWorked = 8.5;
                } elseif ($status === 'on_leave' || $status === 'half_day') {
                    $hoursWorked = $status === 'half_day' ? 4.25 : 8.5;
                } else {
                    $hoursWorked = 0;
                }

                Attendance::firstOrCreate([
                    'employee_id'  => $employee->id,
                    'date'         => $current->toDateString(),
                ], [
                    'status'        => $status,
                    'time_in'       => $timeIn,
                    'time_out'      => $timeOut,
                    'hours_worked'  => $hoursWorked,
                    'minutes_late'  => $status === 'late' ? $lateMin : 0,
                    'notes'         => match($status) {
                        'late' => 'Arrived late - traffic',
                        'absent' => 'No show',
                        'on_leave' => 'Approved leave',
                        'half_day' => 'Half day',
                        default => 'Regular working day',
                    },
                    'created_at'    => $current->copy(),
                ]);

                $current->addDay();
            }
        }

        $this->command->info('✅ Attendance data seeded successfully.');
    }
}
