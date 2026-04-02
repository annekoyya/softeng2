<?php

namespace App\Http\Controllers;

use App\Models\JobVacancy;
use App\Models\Applicant;
use App\Models\Interview;
use App\Models\NewHire;
use App\Models\Employee;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class RecruitmentController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum');
        $this->middleware('role:HR|Admin')->except(['getVacancies']);
    }

    /**
     * POST /api/recruitment/vacancies
     * Create job vacancy
     */
    public function createVacancy(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'job_title' => 'required|string',
            'department' => 'required|string',
            'num_slots' => 'required|integer|min:1',
            'requirements' => 'nullable|array',
        ]);

        $vacancy = JobVacancy::create([
            'job_title' => $validated['job_title'],
            'department' => $validated['department'],
            'num_slots' => $validated['num_slots'],
            'requirements' => $validated['requirements'] ?? [],
            'status' => 'open',
            'posted_date' => now()->toDateString(),
        ]);

        return response()->json([
            'message' => 'Job vacancy created',
            'data' => $vacancy
        ], 201);
    }

    /**
     * GET /api/recruitment/vacancies
     * List job vacancies
     */
    public function getVacancies(): JsonResponse
    {
        $vacancies = JobVacancy::where('status', 'open')->paginate(20);
        return response()->json($vacancies);
    }

    /**
     * POST /api/recruitment/applicants
     * Submit applicant
     */
    public function submitApplicant(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'job_vacancy_id' => 'required|exists:job_vacancies,id',
            'full_name' => 'required|string',
            'email' => 'required|email',
            'phone' => 'required|string',
            'resume_path' => 'nullable|string',
        ]);

        $applicant = Applicant::create([
            'job_vacancy_id' => $validated['job_vacancy_id'],
            'full_name' => $validated['full_name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'],
            'resume_path' => $validated['resume_path'] ?? null,
            'status' => 'applied',
            'applied_date' => now()->toDateString(),
        ]);

        return response()->json([
            'message' => 'Application submitted',
            'data' => $applicant
        ], 201);
    }

    /**
     * GET /api/recruitment/applicants
     * List all applicants
     */
    public function listApplicants(Request $request): JsonResponse
    {
        $query = Applicant::query();

        if ($request->status) {
            $query->where('status', $request->status);
        }

        if ($request->vacancy_id) {
            $query->where('job_vacancy_id', $request->vacancy_id);
        }

        $applicants = $query->with('jobVacancy')->paginate(20);
        return response()->json($applicants);
    }

    /**
     * PUT /api/recruitment/applicants/{id}/shortlist
     * Shortlist applicant
     */
    public function shortlistApplicant(Applicant $applicant): JsonResponse
    {
        $applicant->update(['status' => 'shortlisted']);
        return response()->json(['message' => 'Applicant shortlisted', 'data' => $applicant]);
    }

    /**
     * POST /api/recruitment/interviews
     * Schedule interview
     */
    public function scheduleInterview(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'applicant_id' => 'required|exists:applicants,id',
            'interview_date' => 'required|date_format:Y-m-d H:i',
        ]);

        $interview = Interview::create([
            'applicant_id' => $validated['applicant_id'],
            'interview_date' => $validated['interview_date'],
            'interviewed_by_user_id' => auth()->id(),
            'status' => 'scheduled',
        ]);

        // Update applicant status
        Applicant::find($validated['applicant_id'])->update(['status' => 'interviewed']);

        return response()->json([
            'message' => 'Interview scheduled',
            'data' => $interview
        ], 201);
    }

    /**
     * POST /api/recruitment/interviews/{id}/complete
     * Complete interview and record feedback
     */
    public function completeInterview(Request $request, Interview $interview): JsonResponse
    {
        $validated = $request->validate([
            'feedback' => 'required|string',
            'rating' => 'required|integer|min:1|max:5',
        ]);

        $interview->update([
            'feedback' => $validated['feedback'],
            'rating' => $validated['rating'],
            'status' => 'completed',
        ]);

        return response()->json([
            'message' => 'Interview completed',
            'data' => $interview
        ]);
    }

    /**
     * PUT /api/recruitment/applicants/{id}/approve
     * Approve applicant for hiring
     */
    public function approveApplicant(Applicant $applicant): JsonResponse
    {
        $applicant->update(['status' => 'accepted']);
        return response()->json(['message' => 'Applicant approved', 'data' => $applicant]);
    }

    /**
     * POST /api/recruitment/new-hires
     * Create new hire profile
     */
    public function createNewHire(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'applicant_id' => 'required|exists:applicants,id',
            'first_name' => 'required|string',
            'last_name' => 'required|string',
            'email' => 'required|email',
            'phone' => 'required|string',
            'position' => 'required|string',
            'department' => 'required|string',
            'salary' => 'required|numeric',
            'start_date' => 'required|date',
            'address' => 'nullable|string',
            'emergency_contact' => 'nullable|string',
        ]);

        $newHire = NewHire::create($validated);

        return response()->json([
            'message' => 'New hire profile created',
            'data' => $newHire
        ], 201);
    }

    /**
     * POST /api/recruitment/new-hires/{id}/onboard
     * Onboard new hire to employee
     */
    public function onboardNewHire(NewHire $newHire): JsonResponse
    {
        // Create employee from new hire
        $employee = Employee::create([
            'first_name' => $newHire->first_name,
            'last_name' => $newHire->last_name,
            'email' => $newHire->email,
            'phone' => $newHire->phone,
            'department' => $newHire->department,
            'job_category' => $newHire->position,
            'salary' => $newHire->salary,
            'start_date' => $newHire->start_date,
            'home_address' => $newHire->address,
            'emergency_contact_name' => $newHire->emergency_contact,
            'status' => 'active',
        ]);

        $newHire->update(['status' => 'onboarded']);

        return response()->json([
            'message' => 'New hire onboarded',
            'employee' => $employee
        ]);
    }
}