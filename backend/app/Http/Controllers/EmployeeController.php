<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class EmployeeController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum');
    }

    /**
     * POST /api/employees
     * Create employee
     */
    public function store(Request $request): JsonResponse
    {
        $this->middleware('role:HR|Admin');

        $validated = $request->validate([
            'first_name' => 'required|string',
            'last_name' => 'required|string',
            'email' => 'required|email|unique:employees',
            'phone_number' => 'required|string',
            'date_of_birth' => 'required|date',
            'home_address' => 'required|string',
            'department' => 'required|string',
            'job_category' => 'required|string',
            'salary' => 'required|numeric',
            'shift_sched' => 'required|in:morning,afternoon,night',
            'sss_number' => 'nullable|string',
            'pagibig_number' => 'nullable|string',
            'tin' => 'nullable|string',
            'bank_name' => 'nullable|string',
            'account_number' => 'nullable|string',
        ]);

        $employee = Employee::create([
            'first_name' => $validated['first_name'],
            'last_name' => $validated['last_name'],
            'email' => $validated['email'],
            'phone_number' => $validated['phone_number'],
            'date_of_birth' => $validated['date_of_birth'],
            'home_address' => $validated['home_address'],
            'department' => $validated['department'],
            'job_category' => $validated['job_category'],
            'salary' => $validated['salary'],
            'shift_sched' => $validated['shift_sched'],
            'sss_number' => $validated['sss_number'] ?? null,
            'pagibig_number' => $validated['pagibig_number'] ?? null,
            'tin' => $validated['tin'] ?? null,
            'bank_name' => $validated['bank_name'] ?? null,
            'account_number' => $validated['account_number'] ?? null,
            'status' => 'active',
            'start_date' => now()->toDateString(),
        ]);

        return response()->json([
            'message' => 'Employee created',
            'data' => $employee
        ], 201);
    }

    /**
     * GET /api/employees
     * List all employees
     */
    public function index(Request $request): JsonResponse
    {
        $query = Employee::query();

        if ($request->status) {
            $query->where('status', $request->status);
        }

        if ($request->department) {
            $query->where('department', $request->department);
        }

        if ($request->search) {
            $query->where('first_name', 'like', "%{$request->search}%")
                  ->orWhere('last_name', 'like', "%{$request->search}%")
                  ->orWhere('email', 'like', "%{$request->search}%");
        }

        $employees = $query->paginate(20);
        return response()->json($employees);
    }

    /**
     * GET /api/employees/{id}
     * Get employee details
     */
    public function show(Employee $employee): JsonResponse
    {
        $employee->load('reportingManager', 'user');
        return response()->json($employee);
    }

    /**
     * PUT /api/employees/{id}
     * Update employee
     */
    public function update(Request $request, Employee $employee): JsonResponse
    {
        $validated = $request->validate([
            'first_name' => 'string',
            'last_name' => 'string',
            'phone_number' => 'string',
            'home_address' => 'string',
            'department' => 'string',
            'job_category' => 'string',
            'salary' => 'numeric',
            'shift_sched' => 'in:morning,afternoon,night',
            'sss_number' => 'nullable|string',
            'pagibig_number' => 'nullable|string',
            'tin' => 'nullable|string',
            'bank_name' => 'nullable|string',
            'account_number' => 'nullable|string',
        ]);

        $employee->update($validated);

        return response()->json([
            'message' => 'Employee updated',
            'data' => $employee
        ]);
    }

    /**
     * DELETE /api/employees/{id}
     * Archive employee
     */
    public function archive(Employee $employee): JsonResponse
    {
        $employee->update(['status' => 'archived']);

        return response()->json(['message' => 'Employee archived']);
    }
}