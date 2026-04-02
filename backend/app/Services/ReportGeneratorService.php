<?php

namespace App\Services;

use App\Models\Payslip;
use App\Models\Employee;
use App\Models\PayrollPeriod;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class ReportGeneratorService
{
    /**
     * Get YTD report for employee
     */
    public function getEmployeeYTDReport(Employee $employee, ?int $year = null): array
    {
        $year = $year ?? now()->year;
        
        $payslips = Payslip::where('employee_id', $employee->id)
            ->whereYear('created_at', $year)
            ->get();

        return [
            'employee' => [
                'id' => $employee->id,
                'name' => "{$employee->first_name} {$employee->last_name}",
                'department' => $employee->department,
            ],
            'year' => $year,
            'total_gross' => $payslips->sum('gross_pay'),
            'total_deductions' => $payslips->sum('total_deductions'),
            'total_net' => $payslips->sum('net_pay'),
            'payslip_count' => $payslips->count(),
            'average_gross' => $payslips->avg('gross_pay'),
            'breakdown' => [
                'earnings' => [
                    'basic_pay' => $payslips->sum('basic_pay'),
                    'overtime' => $payslips->sum('overtime_pay'),
                    'holiday_pay' => $payslips->sum('holiday_pay'),
                ],
                'deductions' => [
                    'sss' => $payslips->sum('sss_deduction'),
                    'philhealth' => $payslips->sum('philhealth_deduction'),
                    'pagibig' => $payslips->sum('pagibig_deduction'),
                    'tax' => $payslips->sum('tax'),
                ],
            ],
        ];
    }

    /**
     * Get department analytics
     */
    public function getDepartmentAnalytics(string $department, ?int $year = null): array
    {
        $year = $year ?? now()->year;

        $payslips = Payslip::whereHas('employee', fn($q) => $q->where('department', $department))
            ->whereYear('created_at', $year)
            ->get();

        $employees = Employee::where('department', $department)->count();

        return [
            'department' => $department,
            'year' => $year,
            'employee_count' => $employees,
            'total_payroll' => $payslips->sum('gross_pay'),
            'average_salary' => $payslips->avg('gross_pay'),
            'total_deductions' => $payslips->sum('total_deductions'),
            'total_net' => $payslips->sum('net_pay'),
            'payslip_count' => $payslips->count(),
            'top_earners' => Employee::where('department', $department)
                ->orderBy('basic_salary', 'desc')
                ->limit(5)
                ->get()
                ->map(fn($e) => [
                    'name' => "{$e->first_name} {$e->last_name}",
                    'salary' => $e->basic_salary,
                ])
                ->toArray(),
        ];
    }

    /**
     * Get salary trends (monthly)
     */
    public function getSalaryTrends(?int $year = null): array
    {
        $year = $year ?? now()->year;

        $monthly = [];
        for ($month = 1; $month <= 12; $month++) {
            $payslips = Payslip::whereYear('created_at', $year)
                ->whereMonth('created_at', $month)
                ->get();

            $monthly[] = [
                'month' => Carbon::create($year, $month, 1)->format('M'),
                'month_num' => $month,
                'gross' => $payslips->sum('gross_pay'),
                'deductions' => $payslips->sum('total_deductions'),
                'net' => $payslips->sum('net_pay'),
                'count' => $payslips->count(),
            ];
        }

        return [
            'year' => $year,
            'monthly' => $monthly,
            'ytd' => [
                'gross' => array_sum(array_column($monthly, 'gross')),
                'deductions' => array_sum(array_column($monthly, 'deductions')),
                'net' => array_sum(array_column($monthly, 'net')),
            ],
        ];
    }

    /**
     * Get deductions breakdown
     */
    public function getDeductionsAnalysis(?int $year = null): array
    {
        $year = $year ?? now()->year;

        $payslips = Payslip::whereYear('created_at', $year)->get();

        return [
            'year' => $year,
            'total_deductions' => $payslips->sum('total_deductions'),
            'breakdown' => [
                'sss' => [
                    'amount' => $payslips->sum('sss_deduction'),
                    'percentage' => ($payslips->sum('sss_deduction') / max($payslips->sum('gross_pay'), 1)) * 100,
                ],
                'philhealth' => [
                    'amount' => $payslips->sum('philhealth_deduction'),
                    'percentage' => ($payslips->sum('philhealth_deduction') / max($payslips->sum('gross_pay'), 1)) * 100,
                ],
                'pagibig' => [
                    'amount' => $payslips->sum('pagibig_deduction'),
                    'percentage' => ($payslips->sum('pagibig_deduction') / max($payslips->sum('gross_pay'), 1)) * 100,
                ],
                'tax' => [
                    'amount' => $payslips->sum('tax'),
                    'percentage' => ($payslips->sum('tax') / max($payslips->sum('gross_pay'), 1)) * 100,
                ],
            ],
        ];
    }

    /**
     * Get salary distribution (histogram data)
     */
    public function getSalaryDistribution(?int $year = null): array
    {
        $year = $year ?? now()->year;

        $ranges = [
            '0-20k' => 0,
            '20k-40k' => 0,
            '40k-60k' => 0,
            '60k-80k' => 0,
            '80k-100k' => 0,
            '100k+' => 0,
        ];

        $payslips = Payslip::whereYear('created_at', $year)->get();

        foreach ($payslips as $payslip) {
            if ($payslip->gross_pay < 20000) {
                $ranges['0-20k']++;
            } elseif ($payslip->gross_pay < 40000) {
                $ranges['20k-40k']++;
            } elseif ($payslip->gross_pay < 60000) {
                $ranges['40k-60k']++;
            } elseif ($payslip->gross_pay < 80000) {
                $ranges['60k-80k']++;
            } elseif ($payslip->gross_pay < 100000) {
                $ranges['80k-100k']++;
            } else {
                $ranges['100k+']++;
            }
        }

        return [
            'year' => $year,
            'distribution' => $ranges,
        ];
    }

    /**
     * Compare two periods
     */
    public function comparePeriods(PayrollPeriod $period1, PayrollPeriod $period2): array
    {
        $payslips1 = Payslip::where('payroll_period_id', $period1->id)->get();
        $payslips2 = Payslip::where('payroll_period_id', $period2->id)->get();

        $gross1 = $payslips1->sum('gross_pay');
        $gross2 = $payslips2->sum('gross_pay');
        $grossChange = (($gross2 - $gross1) / max($gross1, 1)) * 100;

        return [
            'period1' => [
                'name' => $period1->period_name,
                'gross' => $gross1,
                'net' => $payslips1->sum('net_pay'),
                'deductions' => $payslips1->sum('total_deductions'),
            ],
            'period2' => [
                'name' => $period2->period_name,
                'gross' => $gross2,
                'net' => $payslips2->sum('net_pay'),
                'deductions' => $payslips2->sum('total_deductions'),
            ],
            'comparison' => [
                'gross_change' => $grossChange,
                'gross_difference' => $gross2 - $gross1,
                'employee_count_1' => $payslips1->count(),
                'employee_count_2' => $payslips2->count(),
            ],
        ];
    }
}