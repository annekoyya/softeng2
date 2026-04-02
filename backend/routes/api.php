<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AccountingController;
use App\Http\Controllers\LeaveRequestController;
// use App\Http\Controllers\OvertimeController;
// use App\Http\Controllers\HolidayController;
use App\Http\Controllers\AttendanceController;
use App\Http\Controllers\EvaluationController;
use App\Http\Controllers\RecruitmentController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\EmployeeController;



Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// ==================== PAYROLL ROUTES ====================
Route::prefix('payroll')->middleware('auth:sanctum')->group(function () {
    // Periods
    Route::post('/periods', [AccountingController::class, 'createPeriod']);
    Route::get('/periods', [AccountingController::class, 'listPeriods']);
    
    // Generate & Approve Payslips
    Route::post('/{period}/generate', [AccountingController::class, 'generatePayslips']);
    Route::get('/{period}/pending', [AccountingController::class, 'getPendingPayslips']);
    Route::get('/{period}/summary', [AccountingController::class, 'getSummary']);
});

Route::prefix('payslips')->middleware('auth:sanctum')->group(function () {
    Route::get('/{id}', [AccountingController::class, 'viewPayslip']);
    Route::post('/{id}/approve', [AccountingController::class, 'approvePayslip']);
    Route::post('/batch-approve', [AccountingController::class, 'batchApprovePayslips']);
    Route::post('/{id}/mark-paid', [AccountingController::class, 'markAsPaid']);
});

// ==================== LEAVE ROUTES ====================
Route::prefix('leaves')->middleware('auth:sanctum')->group(function () {
    Route::post('/request', [LeaveRequestController::class, 'submitRequest']);
    Route::get('/pending', [LeaveRequestController::class, 'getPending']);
    Route::post('/{leaveRequest}/approve', [LeaveRequestController::class, 'approve']);
    Route::post('/{leaveRequest}/reject', [LeaveRequestController::class, 'reject']);
    Route::get('/employee/{employee}', [LeaveRequestController::class, 'getEmployeeLeaves']);
    Route::get('/{leaveRequest}', [LeaveRequestController::class, 'view']);
});

// routes/api.php - Add these routes

Route::post('/auth/login', [AuthController::class, 'login']);
Route::post('/auth/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
Route::get('/auth/me', [AuthController::class, 'me'])->middleware('auth:sanctum');


// ==================== ATTENDANCE ROUTES ====================
Route::prefix('attendance')->middleware('auth:sanctum')->group(function () {
    Route::post('/record', [AttendanceController::class, 'recordAttendance'])->middleware('role:HR|Admin');
    Route::get('/employee/{employee}', [AttendanceController::class, 'getEmployeeAttendance']);
    Route::get('/date/{date}', [AttendanceController::class, 'getAttendanceForDate'])->middleware('role:HR|Admin');
    Route::get('/{attendance}', [AttendanceController::class, 'view']);
    Route::put('/{attendance}', [AttendanceController::class, 'update'])->middleware('role:HR|Admin');
    Route::get('/my-records', [AttendanceController::class, 'getMyAttendance']);
});

// ==================== EVALUATION ROUTES ====================
Route::prefix('evaluations')->middleware('auth:sanctum')->group(function () {
    Route::post('/forms', [EvaluationController::class, 'createForm'])->middleware('role:Admin');
    Route::get('/forms', [EvaluationController::class, 'listForms']);
    Route::post('/submit', [EvaluationController::class, 'submitResponse']);
    Route::get('/{form}/results', [EvaluationController::class, 'getResults'])->middleware('role:Admin');
    Route::get('/employee/{employee}', [EvaluationController::class, 'getEmployeeEvaluations']);
});

// ==================== RECRUITMENT ROUTES ====================
Route::prefix('recruitment')->middleware('auth:sanctum')->group(function () {
    // Job Vacancies
    Route::post('/vacancies', [RecruitmentController::class, 'createVacancy'])->middleware('role:HR|Admin');
    Route::get('/vacancies', [RecruitmentController::class, 'getVacancies']);
    
    // Applicants
    Route::post('/applicants', [RecruitmentController::class, 'submitApplicant']);
    Route::get('/applicants', [RecruitmentController::class, 'listApplicants'])->middleware('role:HR|Admin');
    Route::put('/applicants/{applicant}/shortlist', [RecruitmentController::class, 'shortlistApplicant'])->middleware('role:HR|Admin');
    Route::put('/applicants/{applicant}/approve', [RecruitmentController::class, 'approveApplicant'])->middleware('role:HR|Admin');
    
    // Interviews
    Route::post('/interviews', [RecruitmentController::class, 'scheduleInterview'])->middleware('role:HR|Admin');
    Route::post('/interviews/{interview}/complete', [RecruitmentController::class, 'completeInterview'])->middleware('role:HR|Admin');
    
    // New Hires
    Route::post('/new-hires', [RecruitmentController::class, 'createNewHire'])->middleware('role:HR|Admin');
    Route::post('/new-hires/{newHire}/onboard', [RecruitmentController::class, 'onboardNewHire'])->middleware('role:HR|Admin');
});

// routes/api.php - Add employees routes

Route::prefix('employees')->middleware('auth:sanctum')->group(function () {
    Route::post('/', [EmployeeController::class, 'store'])->middleware('role:HR|Admin');
    Route::get('/', [EmployeeController::class, 'index']);
    Route::get('/{employee}', [EmployeeController::class, 'show']);
    Route::put('/{employee}', [EmployeeController::class, 'update'])->middleware('role:HR|Admin');
    Route::delete('/{employee}', [EmployeeController::class, 'archive'])->middleware('role:HR|Admin');
});