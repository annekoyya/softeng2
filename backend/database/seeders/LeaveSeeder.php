<?php

namespace Database\Seeders;

use App\Models\Employee;
use App\Models\LeaveBalance;
use App\Models\LeaveRequest;
use Illuminate\Database\Seeder;
use Carbon\Carbon;

class LeaveSeeder extends Seeder
{
    /**
     * Seeds leave balances and requests for employees.
     */
    public function run(): void
    {
        $currentYear = Carbon::now()->year;
        $employees = Employee::where('status', 'active')->limit(15)->get();

        foreach ($employees as $employee) {
            // Create leave balances for all leave types
            $leaveTypes = ['vacation', 'sick', 'emergency', 'maternity', 'paternity'];

            foreach ($leaveTypes as $type) {
                $balance = match ($type) {
                    'vacation' => 15,
                    'sick' => 10,
                    'emergency' => 5,
                    'maternity' => 0,
                    'paternity' => 0,
                    default => 0,
                };

                LeaveBalance::firstOrCreate([
                    'employee_id' => $employee->id,
                    'leave_type'  => $type,
                    'year'        => $currentYear,
                ], [
                    'entitled_days' => $balance,
                    'used_days'     => $balance * 0.3,
                    'carried_over'  => $type === 'vacation' ? 3 : 0,
                ]);
            }
        }

        // Create leave requests
        $leaveRequest1 = LeaveRequest::firstOrCreate([
            'employee_id'  => $employees->first()?->id ?? 1,
            'leave_type'   => 'vacation',
            'start_date'   => Carbon::now()->addDays(7)->startOfDay(),
            'end_date'     => Carbon::now()->addDays(9)->endOfDay(),
        ], [
            'status'           => 'pending',
            'number_of_days'   => 3,
            'hours_requested'  => 24,
            'reason'           => 'Family trip to Boracay',
            'contact_person'   => 'Juan Santos',
            'contact_phone'    => '09171234567',
            'approver_id'      => null,
            'created_at'       => Carbon::now(),
        ]);

        $leaveRequest2 = LeaveRequest::firstOrCreate([
            'employee_id'  => $employees->get(1)?->id ?? 2,
            'leave_type'   => 'sick',
            'start_date'   => Carbon::now()->addDays(2)->startOfDay(),
            'end_date'     => Carbon::now()->addDays(3)->endOfDay(),
        ], [
            'status'            => 'approved',
            'number_of_days'    => 2,
            'hours_requested'   => 16,
            'reason'            => 'Medical consultation and recovery',
            'contact_person'    => 'Maria Santos',
            'contact_phone'     => '09181234567',
            'approver_id'       => 1,
            'approved_at'       => Carbon::now()->subDays(4),
            'approval_reason'   => 'Approved - Get well soon',
            'created_at'        => Carbon::now()->subDays(5),
        ]);

        $leaveRequest3 = LeaveRequest::firstOrCreate([
            'employee_id'  => $employees->get(2)?->id ?? 3,
            'leave_type'   => 'vacation',
            'start_date'   => Carbon::now()->subDays(15)->startOfDay(),
            'end_date'     => Carbon::now()->subDays(13)->endOfDay(),
        ], [
            'status'            => 'approved',
            'number_of_days'    => 3,
            'hours_requested'   => 24,
            'reason'            => 'Summer vacation',
            'contact_person'    => 'Ana Reyes',
            'contact_phone'     => '09191234567',
            'approver_id'       => 1,
            'approved_at'       => Carbon::now()->subDays(19),
            'approval_reason'   => 'Approved',
            'created_at'        => Carbon::now()->subDays(20),
        ]);

        $leaveRequest4 = LeaveRequest::firstOrCreate([
            'employee_id'  => $employees->get(3)?->id ?? 4,
            'leave_type'   => 'emergency',
            'start_date'   => Carbon::now()->addDays(1)->startOfDay(),
            'end_date'     => Carbon::now()->addDays(1)->endOfDay(),
        ], [
            'status'            => 'rejected',
            'number_of_days'    => 1,
            'hours_requested'   => 8,
            'reason'            => 'Emergency family matter',
            'contact_person'    => 'Carlos Reyes',
            'contact_phone'     => '09201234567',
            'approver_id'       => 1,
            'approved_at'       => Carbon::now()->subDays(2),
            'approval_reason'   => 'Conflict with scheduled event - denied',
            'created_at'        => Carbon::now()->subDays(3),
        ]);

        $this->command->info('✅ Leave data seeded successfully.');
    }
}

