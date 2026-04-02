<?php

namespace App\Http\Controllers;

use App\Services\ReportGeneratorService;
use App\Models\Employee;
use App\Models\PayrollPeriod;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ReportController extends Controller
{
    private ReportGeneratorService $reportService;

    public function __construct(ReportGeneratorService $reportService)
    {
        $this->middleware('auth:sanctum');
        $this->reportService = $reportService;
    }

    /**
     * GET /api/reports/employee/{employee}/ytd
     */
    public function employeeYTD(Employee $employee, Request $request): JsonResponse
    {
        try {
            $year = $request->year ?? now()->year;
            $report = $this->reportService->getEmployeeYTDReport($employee, $year);

            return response()->json($report);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }

    /**
     * GET /api/reports/department/{department}
     */
    public function departmentAnalytics($department, Request $request): JsonResponse
    {
        try {
            $year = $request->year ?? now()->year;
            $report = $this->reportService->getDepartmentAnalytics($department, $year);

            return response()->json($report);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }

    /**
     * GET /api/reports/trends
     */
    public function salaryTrends(Request $request): JsonResponse
    {
        try {
            $year = $request->year ?? now()->year;
            $trends = $this->reportService->getSalaryTrends($year);

            return response()->json($trends);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }

    /**
     * GET /api/reports/deductions
     */
    public function deductionsAnalysis(Request $request): JsonResponse
    {
        try {
            $year = $request->year ?? now()->year;
            $analysis = $this->reportService->getDeductionsAnalysis($year);

            return response()->json($analysis);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }

    /**
     * GET /api/reports/salary-distribution
     */
    public function salaryDistribution(Request $request): JsonResponse
    {
        try {
            $year = $request->year ?? now()->year;
            $distribution = $this->reportService->getSalaryDistribution($year);

            return response()->json($distribution);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }

    /**
     * GET /api/reports/compare-periods
     */
    public function comparePeriods(Request $request): JsonResponse
    {
        try {
            $period1Id = $request->period1_id;
            $period2Id = $request->period2_id;

            $period1 = PayrollPeriod::findOrFail($period1Id);
            $period2 = PayrollPeriod::findOrFail($period2Id);

            $comparison = $this->reportService->comparePeriods($period1, $period2);

            return response()->json($comparison);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }
}