<?php

namespace App\Http\Controllers;

use App\Models\Attendance;
use App\Models\Employee;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Carbon\Carbon;

class AttendanceController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum');
        $this->middleware('role:HR|Admin')->except(['getMyAttendance']);
    }

    /**
     * POST /api/attendance/record
     * Record daily attendance
     */
    public function recordAttendance(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'date' => 'required|date',
            'status' => 'required|in:Present,Absent,Late,On-leave,Holiday',
            'check_in' => 'nullable|date_format:H:i',
            'check_out' => 'nullable|date_format:H:i',
            'notes' => 'nullable|string',
        ]);

        $attendance = Attendance::updateOrCreate(
            [
                'employee_id' => $validated['employee_id'],
                'date' => $validated['date'],
            ],
            [
                'status' => $validated['status'],
                'check_in' => $validated['check_in'] ?? null,
                'check_out' => $validated['check_out'] ?? null,
                'notes' => $validated['notes'] ?? null,
                'recorded_by_user_id' => auth()->id(),
            ]
        );

        return response()->json([
            'message' => 'Attendance recorded',
            'data' => $attendance
        ], 201);
    }

    /**
     * GET /api/attendance/employee/{employee}
     * Get attendance records for employee
     */
    public function getEmployeeAttendance(Employee $employee, Request $request): JsonResponse
    {
        $query = Attendance::where('employee_id', $employee->id);

        if ($request->month && $request->year) {
            $query->whereMonth('date', $request->month)
                  ->whereYear('date', $request->year);
        }

        $attendance = $query->orderBy('date', 'desc')->paginate(31);

        return response()->json([
            'employee' => $employee,
            'records' => $attendance
        ]);
    }

    /**
     * GET /api/attendance/date/{date}
     * Get all attendance for a date
     */
    public function getAttendanceForDate($date): JsonResponse
    {
        $attendance = Attendance::where('date', $date)
            ->with('employee')
            ->orderBy('employee_id')
            ->get();

        return response()->json([
            'date' => $date,
            'count' => $attendance->count(),
            'records' => $attendance
        ]);
    }

    /**
     * GET /api/attendance/{id}
     * View attendance record
     */
    public function view(Attendance $attendance): JsonResponse
    {
        $attendance->load('employee', 'recordedBy');
        return response()->json($attendance);
    }

    /**
     * PUT /api/attendance/{id}
     * Update attendance record
     */
    public function update(Request $request, Attendance $attendance): JsonResponse
    {
        $validated = $request->validate([
            'status' => 'in:Present,Absent,Late,On-leave,Holiday',
            'check_in' => 'nullable|date_format:H:i',
            'check_out' => 'nullable|date_format:H:i',
            'notes' => 'nullable|string',
        ]);

        $attendance->update($validated);

        return response()->json([
            'message' => 'Attendance updated',
            'data' => $attendance
        ]);
    }

    /**
     * GET /api/attendance/my-records
     * Get my attendance records
     */
    public function getMyAttendance(Request $request): JsonResponse
    {
        $employee = auth()->user()->employee;
        
        if (!$employee) {
            return response()->json(['error' => 'No employee profile found'], 404);
        }

        $query = Attendance::where('employee_id', $employee->id);

        if ($request->month && $request->year) {
            $query->whereMonth('date', $request->month)
                  ->whereYear('date', $request->year);
        }

        $records = $query->orderBy('date', 'desc')->paginate(31);

        return response()->json($records);
    }
}