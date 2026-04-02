<?php

namespace App\Http\Controllers;

use App\Models\Payslip;
use App\Models\PayrollPeriod;
use App\Services\PayslipService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class AccountingController extends Controller
{
    private PayslipService $payslipService;

    public function __construct(PayslipService $payslipService)
    {
        $this->middleware('auth:sanctum');
        $this->middleware('role:Accounting|Admin');
        $this->payslipService = $payslipService;
    }

    /**
     * POST /api/payroll/periods
     * Create payroll period
     */
    public function createPeriod(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'period_name' => 'required|string',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after:start_date',
        ]);

        $period = PayrollPeriod::create($validated);

        return response()->json([
            'message' => 'Payroll period created',
            'data' => $period
        ], 201);
    }

    /**
     * GET /api/payroll/periods
     * List all payroll periods
     */
    public function listPeriods(): JsonResponse
    {
        $periods = PayrollPeriod::orderBy('start_date', 'desc')->paginate(20);
        return response()->json($periods);
    }

    /**
     * POST /api/payroll/{period}/generate
     * Generate payslips for period
     */
    public function generatePayslips($periodId): JsonResponse
    {
        $period = PayrollPeriod::findOrFail($periodId);

        if ($period->status !== 'open') {
            return response()->json(['error' => 'Period must be open to generate payslips'], 422);
        }

        try {
            $payslips = $this->payslipService->generatePayslipsForPeriod($period);
            $period->update(['status' => 'closed']);

            return response()->json([
                'message' => 'Payslips generated',
                'count' => count($payslips),
                'data' => $payslips
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }

    /**
     * GET /api/payroll/{period}/pending
     * Get pending payslips for approval
     */
    public function getPendingPayslips($periodId): JsonResponse
    {
        $payslips = Payslip::where('payroll_period_id', $periodId)
            ->pending()
            ->with('employee')
            ->get();

        return response()->json([
            'count' => $payslips->count(),
            'data' => $payslips
        ]);
    }

    /**
     * POST /api/payslips/{id}/approve
     * Approve payslip
     */
    public function approvePayslip($payslipId): JsonResponse
    {
        $payslip = Payslip::findOrFail($payslipId);

        if ($payslip->status !== 'draft') {
            return response()->json(['error' => 'Only draft payslips can be approved'], 422);
        }

        try {
            $approved = $this->payslipService->approvePayslip($payslip);

            return response()->json([
                'message' => 'Payslip approved',
                'data' => $approved
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }

    /**
     * POST /api/payslips/batch-approve
     * Approve multiple payslips
     */
    public function batchApprovePayslips(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'payslip_ids' => 'required|array',
            'payslip_ids.*' => 'exists:payslips,id',
        ]);

        try {
            foreach ($validated['payslip_ids'] as $id) {
                $payslip = Payslip::find($id);
                if ($payslip && $payslip->status === 'draft') {
                    $this->payslipService->approvePayslip($payslip);
                }
            }

            return response()->json(['message' => 'Payslips approved']);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }

    /**
     * GET /api/payslips/{id}
     * View payslip details
     */
    public function viewPayslip($payslipId): JsonResponse
    {
        $payslip = Payslip::with(['employee', 'payrollPeriod', 'approvedBy'])->findOrFail($payslipId);
        return response()->json($payslip);
    }

    /**
     * GET /api/payroll/{period}/summary
     * Get payroll summary
     */
    public function getSummary($periodId): JsonResponse
    {
        $period = PayrollPeriod::findOrFail($periodId);
        $summary = $this->payslipService->getSummary($period);

        return response()->json([
            'period' => $period,
            'summary' => $summary
        ]);
    }

    /**
     * POST /api/payslips/{id}/mark-paid
     * Mark payslip as paid
     */
    public function markAsPaid($payslipId): JsonResponse
    {
        $payslip = Payslip::findOrFail($payslipId);

        if ($payslip->status !== 'approved') {
            return response()->json(['error' => 'Only approved payslips can be marked as paid'], 422);
        }

        try {
            $paid = $this->payslipService->markAsPaid($payslip);

            return response()->json([
                'message' => 'Payslip marked as paid',
                'data' => $paid
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }
}