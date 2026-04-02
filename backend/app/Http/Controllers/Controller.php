<?php

namespace App\Http\Controllers;

use Illuminate\Routing\Controller as BaseController;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;

abstract class Controller extends BaseController
{
    // ─── Shared Response Helpers ──────────────────────────────────────────────

    protected function success(mixed $data = null, string $message = 'Success', int $status = 200): JsonResponse
    {
        $payload = ['success' => true, 'message' => $message];
        if ($data !== null) {
            $payload['data'] = $data;
        }

        return response()->json($payload, $status);
    }

    protected function created(mixed $data, string $message = 'Created successfully'): JsonResponse
    {
        return $this->success($data, $message, 201);
    }

    protected function error(string $message, int $status = 422, mixed $errors = null): JsonResponse
    {
        $payload = ['success' => false, 'message' => $message];
        if ($errors !== null) {
            $payload['errors'] = $errors;
        }

        return response()->json($payload, $status);
    }

    protected function notFound(string $message = 'Resource not found'): JsonResponse
    {
        return $this->error($message, 404);
    }

    protected function forbidden(string $message = 'Unauthorized action'): JsonResponse
    {
        return $this->error($message, 403);
    }

    protected function guardEmsAccess(): ?JsonResponse
    {
        $user = Auth::user();
        if (!$user || ! ($user instanceof \App\Models\User)) {
            return $this->forbidden('Unauthorized. Authentication required.');
        }
        if (!$user->isEmsUser()) {
            return $this->forbidden('EMS access is restricted to Admin, HR, and Accounting users only.');
        }
        return null;
    }

    protected function guardPayrollAccess(): ?JsonResponse
    {
        $user = Auth::user();
        if (!$user || ! ($user instanceof \App\Models\User)) {
            return $this->forbidden('Unauthorized. Authentication required.');
        }
        if (!$user->isPayrollUser()) {
            return $this->forbidden('Payroll access is restricted to Admin/Accounting.');
        }
        return null;
    }
}