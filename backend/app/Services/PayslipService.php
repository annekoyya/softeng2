<?php

namespace App\Services;

use App\Models\Employee;
use App\Models\Payslip;
use App\Models\PayrollPeriod;
use App\Models\Attendance;
use Illuminate\Support\Facades\DB;

class PayslipService
{
    /**
     * Calculate gross pay for employee
     * Basic + OT + Holiday
     */
    public function calculateGrossPay(Employee $employee, PayrollPeriod $period): float
    {
        // Get days worked in this period
        $daysWorked = $this->getDaysWorked($employee, $period);
        
        // Calculate basic pay (daily rate × days worked)
        $dailyRate = $employee->salary / 26; // 26 working days per month
        $basicPay = $dailyRate * $daysWorked;
        
        // Get OT and Holiday (will be added later by OvertimeCalculationService and HolidayPayService)
        $overtimePay = 0; // Will be calculated by OvertimeCalculationService
        $holidayPay = 0;  // Will be calculated by HolidayPayService
        
        $grossPay = $basicPay + $overtimePay + $holidayPay;
        
        return round($grossPay, 2);
    }

    /**
     * Calculate all deductions (SSS, PhilHealth, PagIBIG, Tax)
     */
    public function calculateDeductions(float $grossPay): array
    {
        // Philippine deduction rates (simplified)
        $sssRate = 0.11;           // 11%
        $philhealthRate = 0.0275;  // 2.75%
        $pagibigRate = 0.01;       // 1%
        
        // Calculate deductions
        $sssDeduction = round($grossPay * $sssRate, 2);
        $philhealthDeduction = round($grossPay * $philhealthRate, 2);
        $pagibigDeduction = round($grossPay * $pagibigRate, 2);
        
        // Calculate income tax (simplified brackets)
        $taxDeduction = $this->calculateIncomeTax($grossPay);
        
        $totalDeductions = $sssDeduction + $philhealthDeduction + $pagibigDeduction + $taxDeduction;
        
        return [
            'sss_deduction' => $sssDeduction,
            'philhealth_deduction' => $philhealthDeduction,
            'pagibig_deduction' => $pagibigDeduction,
            'tax_deduction' => $taxDeduction,
            'other_deductions' => 0,
            'total_deductions' => round($totalDeductions, 2),
        ];
    }

    /**
     * Calculate income tax (simplified Philippine tax brackets)
     */
    private function calculateIncomeTax(float $grossPay): float
    {
        if ($grossPay < 20000) {
            return 0;
        } elseif ($grossPay < 40000) {
            return round($grossPay * 0.05, 2); // 5%
        } elseif ($grossPay < 60000) {
            return round($grossPay * 0.10, 2); // 10%
        } elseif ($grossPay < 100000) {
            return round($grossPay * 0.15, 2); // 15%
        } else {
            return round($grossPay * 0.20, 2); // 20%
        }
    }

    /**
     * Generate payslip for employee in period
     */
    public function generatePayslip(Employee $employee, PayrollPeriod $period): Payslip
    {
        return DB::transaction(function () use ($employee, $period) {
            // Check if payslip already exists
            $existing = Payslip::where('employee_id', $employee->id)
                ->where('payroll_period_id', $period->id)
                ->first();
            
            if ($existing) {
                return $existing;
            }
            
            // Calculate gross pay
            $grossPay = $this->calculateGrossPay($employee, $period);
            
            // Calculate deductions
            $deductions = $this->calculateDeductions($grossPay);
            
            // Calculate net pay
            $netPay = $grossPay - $deductions['total_deductions'];
            
            // Create payslip
            return Payslip::create([
                'employee_id' => $employee->id,
                'payroll_period_id' => $period->id,
                'basic_pay' => $this->getDaysWorked($employee, $period) * ($employee->salary / 26),
                'overtime_pay' => 0, // Will be updated by OvertimeCalculationService
                'holiday_pay' => 0,  // Will be updated by HolidayPayService
                'gross_pay' => $grossPay,
                'sss_deduction' => $deductions['sss_deduction'],
                'philhealth_deduction' => $deductions['philhealth_deduction'],
                'pagibig_deduction' => $deductions['pagibig_deduction'],
                'tax_deduction' => $deductions['tax_deduction'],
                'other_deductions' => $deductions['other_deductions'],
                'total_deductions' => $deductions['total_deductions'],
                'net_pay' => round($netPay, 2),
                'status' => 'draft',
            ]);
        });
    }

    /**
     * Generate payslips for all employees in period
     */
    public function generatePayslipsForPeriod(PayrollPeriod $period): array
    {
        $employees = Employee::where('status', 'active')->get();
        $payslips = [];
        
        foreach ($employees as $employee) {
            $payslips[] = $this->generatePayslip($employee, $period);
        }
        
        return $payslips;
    }

    /**
     * Approve payslip
     */
    public function approvePayslip(Payslip $payslip): Payslip
    {
        $payslip->update([
            'status' => 'approved',
            'approved_by_user_id' => auth()->id(),
            'approved_date' => now(),
        ]);
        
        return $payslip;
    }

    /**
     * Mark payslip as paid
     */
    public function markAsPaid(Payslip $payslip): Payslip
    {
        $payslip->update([
            'status' => 'paid',
            'paid_date' => now(),
        ]);
        
        return $payslip;
    }

    /**
     * Get days worked in period (from Attendance records)
     */
    private function getDaysWorked(Employee $employee, PayrollPeriod $period): int
    {
        $attendanceRecords = Attendance::where('employee_id', $employee->id)
            ->whereBetween('date', [$period->start_date, $period->end_date])
            ->get();
        
        $daysWorked = 0;
        foreach ($attendanceRecords as $record) {
            if ($record->status === 'Present') {
                $daysWorked++;
            }
        }
        
        return $daysWorked;
    }

    /**
     * Get payslip summary for analytics
     */
    public function getSummary(PayrollPeriod $period): array
    {
        $payslips = Payslip::forPeriod($period->id)->get();
        
        return [
            'total_gross_pay' => $payslips->sum('gross_pay'),
            'total_deductions' => $payslips->sum('total_deductions'),
            'total_net_pay' => $payslips->sum('net_pay'),
            'total_payslips' => $payslips->count(),
            'approved_count' => $payslips->where('status', 'approved')->count(),
            'pending_count' => $payslips->where('status', 'draft')->count(),
        ];
    }
}