<?php

namespace Database\Seeders;

use App\Models\Employee;
use App\Models\PayrollPeriod;
use App\Models\Payslip;
use Illuminate\Database\Seeder;
use Carbon\Carbon;

class PayrollSeeder extends Seeder
{
    /**
     * Seeds payroll data including periods and payslips.
     */
    public function run(): void
    {
        // Current payroll period (March 2026)
        $period = PayrollPeriod::firstOrCreate([
            'period_start' => '2026-03-01',
            'period_end'   => '2026-03-31',
        ], [
            'type'   => 'monthly',
            'label'  => 'March 1-31, 2026',
            'status' => 'open',
        ]);

        $employees = Employee::where('status', 'active')->limit(10)->get();

        foreach ($employees as $employee) {
            // Create payslip
            $basicSalary = $employee->basic_salary ?? 25000;
            
            // Calculate deductions
            $sssEmployee = $basicSalary * 0.045;
            $philhealthEmployee = $basicSalary * 0.0275;
            $pagibigEmployee = $basicSalary * 0.01;
            $birWithholding = $basicSalary * 0.08;
            
            $totalDeductions = $sssEmployee + $philhealthEmployee + $pagibigEmployee + $birWithholding;
            $grossPay = $basicSalary + 2500 + 3000 + 2500; // basic + OT + transport + meal
            $netPay = $grossPay - $totalDeductions;

            Payslip::firstOrCreate([
                'employee_id'       => $employee->id,
                'payroll_period_id' => $period->id,
            ], [
                'status'                      => 'computed',
                'working_days_in_period'      => 22,
                'days_worked'                 => 22,
                'overtime_hours'              => 4,
                'overtime_pay'                => 2500,
                'transport_allowance'         => 3000,
                'meal_allowance'              => 2500,
                'other_allowances'            => 0,
                'bonuses'                     => 0,
                'thirteenth_month_pay'        => 0,
                'basic_pay'                   => $basicSalary,
                'gross_pay'                   => $grossPay,
                'sss_employee'                => $sssEmployee,
                'philhealth_employee'         => $philhealthEmployee,
                'pagibig_employee'            => $pagibigEmployee,
                'bir_withholding_tax'         => $birWithholding,
                'total_deductions'            => $totalDeductions,
                'net_pay'                     => $netPay,
                'adjustments_note'            => 'March 2026 Payroll - Computed',
            ]);
        }

        $this->command->info('✅ Payroll data seeded successfully.');
    }
}
