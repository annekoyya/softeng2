<?php

namespace App\Http\Controllers;

use App\Models\EvaluationForm;
use App\Models\EvaluationResponse;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class EvaluationController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum');
    }

    /**
     * POST /api/evaluations/forms
     * Create evaluation form
     */
    public function createForm(Request $request): JsonResponse
    {
        $this->middleware('role:Admin');

        $validated = $request->validate([
            'form_name' => 'required|string',
            'questions' => 'required|array',
            'rating_scale' => 'nullable|string',
        ]);

        $form = EvaluationForm::create([
            'form_name' => $validated['form_name'],
            'questions' => $validated['questions'],
            'rating_scale' => $validated['rating_scale'] ?? '1-5',
            'created_by_user_id' => auth()->id(),
        ]);

        return response()->json([
            'message' => 'Evaluation form created',
            'data' => $form
        ], 201);
    }

    /**
     * GET /api/evaluations/forms
     * List all evaluation forms
     */
    public function listForms(): JsonResponse
    {
        $forms = EvaluationForm::with('createdBy')->paginate(20);
        return response()->json($forms);
    }

    /**
     * POST /api/evaluations/submit
     * Submit evaluation response
     */
    public function submitResponse(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'evaluation_form_id' => 'required|exists:evaluation_forms,id',
            'evaluated_employee_id' => 'required|exists:employees,id',
            'responses' => 'required|array',
        ]);

        $response = EvaluationResponse::create([
            'evaluation_form_id' => $validated['evaluation_form_id'],
            'evaluated_by_user_id' => auth()->id(),
            'evaluated_employee_id' => $validated['evaluated_employee_id'],
            'responses' => $validated['responses'],
        ]);

        return response()->json([
            'message' => 'Evaluation submitted',
            'data' => $response
        ], 201);
    }

    /**
     * GET /api/evaluations/{form}/results
     * Get evaluation results
     */
    public function getResults(EvaluationForm $form): JsonResponse
    {
        $responses = EvaluationResponse::where('evaluation_form_id', $form->id)
            ->with('evaluatedBy', 'evaluatedEmployee')
            ->get();

        return response()->json([
            'form' => $form,
            'response_count' => $responses->count(),
            'responses' => $responses
        ]);
    }

    /**
     * GET /api/evaluations/employee/{employee}
     * Get evaluations for employee
     */
    public function getEmployeeEvaluations($employeeId): JsonResponse
    {
        $evaluations = EvaluationResponse::where('evaluated_employee_id', $employeeId)
            ->with('form', 'evaluatedBy')
            ->get();

        return response()->json([
            'employee_id' => $employeeId,
            'evaluation_count' => $evaluations->count(),
            'evaluations' => $evaluations
        ]);
    }
}