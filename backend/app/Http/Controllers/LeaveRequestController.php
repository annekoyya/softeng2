<?php

namespace App\Http\Controllers;

use App\Models\LeaveRequest;
use App\Models\Employee;
use App\Services\LeaveAccrualService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Carbon\Carbon;

class LeaveRequestController extends Controller
{
    private LeaveAccrualService $leaveService;

    public function __construct(LeaveAccrualService $leaveService)
    {
        $this->middleware('auth:sanctum');
        $this->leaveService = $leaveService;
    }

    /**
     * POST /api/leaves/request
     * Submit leave request
     */
    public function submitRequest(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'leave_type' => 'required|in:vacation,sick,emergency,unpaid,other',
            'start_date' => 'required|date|after_or_equal:today',
            'end_date' => 'required|date|after:start_date',
            'reason' => 'nullable|string',
        ]);

        // Calculate number of days (excluding weekends - simplified: just date difference)
        $startDate = Carbon::parse($validated['start_date']);
        $endDate = Carbon::parse($validated['end_date']);
        $numDays = $startDate->diffInDays($endDate) + 1;

        // Check if employee has enough balance
        if (!$this->leaveService->hasEnoughBalance(
            Employee::find($validated['employee_id']),
            $validated['leave_type'],
            $numDays
        )) {
            return response()->json(['error' => 'Insufficient leave balance'], 422);
        }

        $leaveRequest = LeaveRequest::create([
            'employee_id' => $validated['employee_id'],
            'leave_type' => $validated['leave_type'],
            'start_date' => $validated['start_date'],
            'end_date' => $validated['end_date'],
            'num_days' => $numDays,
            'reason' => $validated['reason'],
            'status' => 'pending',
        ]);

        return response()->json([
            'message' => 'Leave request submitted',
            'data' => $leaveRequest
        ], 201);
    }

    /**
     * GET /api/leaves/pending
     * Get pending leave requests for manager approval
     */
    public function getPending(): JsonResponse
    {
        $pending = LeaveRequest::pending()
            ->with('employee')
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return response()->json($pending);
    }

    /**
     * POST /api/leaves/{id}/approve
     * Approve leave request
     */
    public function approve(LeaveRequest $leaveRequest): JsonResponse
    {
        if ($leaveRequest->status !== 'pending') {
            return response()->json(['error' => 'Only pending requests can be approved'], 422);
        }

        try {
            // Deduct leave from balance
            $this->leaveService->deductLeave($leaveRequest);

            // Update request status
            $leaveRequest->update([
                'status' => 'approved',
                'approved_by_user_id' => auth()->id(),
                'approved_date' => now(),
            ]);

            // Mark attendance as "On-leave" for those dates
            $this->markAttendanceOnLeave($leaveRequest);

            return response()->json([
                'message' => 'Leave request approved',
                'data' => $leaveRequest
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }

    /**
     * POST /api/leaves/{id}/reject
     * Reject leave request
     */
    public function reject(Request $request, LeaveRequest $leaveRequest): JsonResponse
    {
        if ($leaveRequest->status !== 'pending') {
            return response()->json(['error' => 'Only pending requests can be rejected'], 422);
        }

        $validated = $request->validate([
            'reason' => 'required|string',
        ]);

        $leaveRequest->update([
            'status' => 'rejected',
            'rejected_date' => now(),
            'rejection_reason' => $validated['reason'],
        ]);

        return response()->json([
            'message' => 'Leave request rejected',
            'data' => $leaveRequest
        ]);
    }

    /**
     * GET /api/leaves/employee/{employee}
     * Get leave requests for employee
     */
    public function getEmployeeLeaves(Employee $employee): JsonResponse
    {
        $leaves = LeaveRequest::forEmployee($employee->id)
            ->orderBy('start_date', 'desc')
            ->paginate(20);

        $balance = $this->leaveService->getSummary($employee);

        return response()->json([
            'employee' => $employee,
            'balance' => $balance,
            'requests' => $leaves,
        ]);
    }

    /**
     * GET /api/leaves/{id}
     * View leave request details
     */
    public function view(LeaveRequest $leaveRequest): JsonResponse
    {
        $leaveRequest->load('employee', 'approvedBy');
        return response()->json($leaveRequest);
    }

    /**
     * Helper: Mark attendance as On-leave for approved dates
     */
    private function markAttendanceOnLeave(LeaveRequest $leaveRequest): void
    {
        $startDate = $leaveRequest->start_date;
        $endDate = $leaveRequest->end_date;

        $currentDate = $startDate;
        while ($currentDate <= $endDate) {
            // Check if attendance record exists
            $attendance = \App\Models\Attendance::where('employee_id', $leaveRequest->employee_id)
                ->where('date', $currentDate->toDateString())
                ->first();

            if (!$attendance) {
                // Create attendance record
                \App\Models\Attendance::create([
                    'employee_id' => $leaveRequest->employee_id,
                    'date' => $currentDate->toDateString(),
                    'status' => 'On-leave',
                    'recorded_by_user_id' => auth()->id(),
                ]);
            } else {
                // Update existing record
                $attendance->update(['status' => 'On-leave']);
            }

            $currentDate->addDay();
        }
    }
}