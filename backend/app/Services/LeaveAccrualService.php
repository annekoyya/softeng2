<?php

namespace App\Services;

use App\Models\Employee;
use App\Models\LeaveBalance;
use App\Models\LeaveRequest;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class LeaveAccrualService
{
    /**
     * Initialize leave balance for new employee
     */
    public function initializeLeaveBalance(Employee $employee, int $year = null): LeaveBalance
    {
        $year = $year ?? date('Y');
        
        return LeaveBalance::firstOrCreate(
            ['employee_id' => $employee->id, 'year' => $year],
            [
                'vacation_balance' => 10,
                'sick_balance' => 10,
                'emergency_balance' => 2,
                'vacation_used' => 0,
                'sick_used' => 0,
                'emergency_used' => 0,
            ]
        );
    }

    /**
     * Get current leave balance for employee
     */
    public function getBalance(Employee $employee, int $year = null): ?LeaveBalance
    {
        $year = $year ?? date('Y');
        return LeaveBalance::forEmployee($employee->id)->forYear($year)->first();
    }

    /**
     * Check if employee has enough leave balance
     */
    public function hasEnoughBalance(Employee $employee, string $type, int $days): bool
    {
        $balance = $this->getBalance($employee);
        
        if (!$balance) {
            return false;
        }

        $fieldUsed = $type . '_used';
        $fieldBalance = $type . '_balance';
        
        $remaining = $balance->$fieldBalance - $balance->$fieldUsed;
        
        return $remaining >= $days;
    }

    /**
     * Deduct leave when request is approved
     */
    public function deductLeave(LeaveRequest $leaveRequest): LeaveBalance
    {
        return DB::transaction(function () use ($leaveRequest) {
            $balance = $this->getBalance($leaveRequest->employee);
            
            if (!$balance) {
                throw new \Exception('No leave balance found for employee');
            }

            $field = $leaveRequest->leave_type . '_used';
            $balance->increment($field, $leaveRequest->num_days);
            $balance->update(['last_updated' => now()]);

            return $balance;
        });
    }

    /**
     * Restore leave when request is rejected
     */
    public function restoreLeave(LeaveRequest $leaveRequest): LeaveBalance
    {
        return DB::transaction(function () use ($leaveRequest) {
            $balance = $this->getBalance($leaveRequest->employee);
            
            if (!$balance) {
                throw new \Exception('No leave balance found for employee');
            }

            $field = $leaveRequest->leave_type . '_used';
            $balance->decrement($field, $leaveRequest->num_days);
            $balance->update(['last_updated' => now()]);

            return $balance;
        });
    }

    /**
     * Reset leave balance for new year (with carryover)
     */
    public function resetYearlyBalance(int $previousYear): int
    {
        $currentYear = date('Y');
        $count = 0;

        $previousBalances = LeaveBalance::forYear($previousYear)->get();

        foreach ($previousBalances as $prevBalance) {
            // Calculate carryover (max 5 days for vacation and sick)
            $vacationCarryover = min($prevBalance->vacation_balance - $prevBalance->vacation_used, 5);
            $sickCarryover = min($prevBalance->sick_balance - $prevBalance->sick_used, 5);

            // Create new year balance
            LeaveBalance::create([
                'employee_id' => $prevBalance->employee_id,
                'year' => $currentYear,
                'vacation_balance' => 10 + $vacationCarryover,
                'vacation_used' => 0,
                'sick_balance' => 10 + $sickCarryover,
                'sick_used' => 0,
                'emergency_balance' => 2,
                'emergency_used' => 0,
            ]);

            $count++;
        }

        return $count;
    }

    /**
     * Get balance summary for employee
     */
    public function getSummary(Employee $employee): array
    {
        $balance = $this->getBalance($employee);
        
        if (!$balance) {
            return [];
        }

        return [
            'vacation' => [
                'balance' => $balance->vacation_balance,
                'used' => $balance->vacation_used,
                'remaining' => $balance->vacation_remaining,
            ],
            'sick' => [
                'balance' => $balance->sick_balance,
                'used' => $balance->sick_used,
                'remaining' => $balance->sick_remaining,
            ],
            'emergency' => [
                'balance' => $balance->emergency_balance,
                'used' => $balance->emergency_used,
                'remaining' => $balance->emergency_remaining,
            ],
        ];
    }
}