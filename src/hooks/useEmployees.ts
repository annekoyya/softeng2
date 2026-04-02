// src/hooks/useEvaluations.ts

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export interface EvaluationForm {
  id: number;
  form_name: string;
  questions: any[];
  rating_scale: string;
  created_at: string;
}

export interface EvaluationResponse {
  id: number;
  evaluation_form_id: number;
  evaluated_by_user_id: number;
  evaluated_employee_id: number;
  responses: Record<string, any>;
  created_at: string;
}

const token = localStorage.getItem('token');

export function useEvaluations(employeeId?: number) {
  const queryClient = useQueryClient();

  // Get all evaluation forms
  const { data: forms = [] } = useQuery({
    queryKey: ['evaluation-forms'],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/evaluations/forms`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data.data || [];
    },
  });

  // Get evaluations for employee
  const { data: employeeEvaluations = [] } = useQuery({
    queryKey: ['employee-evaluations', employeeId],
    queryFn: async () => {
      if (!employeeId) return [];
      const { data } = await axios.get(`${API_URL}/evaluations/employee/${employeeId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data.evaluations || [];
    },
    enabled: !!employeeId,
  });

  // Create form
  const createFormMutation = useMutation({
    mutationFn: async (formData: Omit<EvaluationForm, 'id' | 'created_at'>) => {
      const { data } = await axios.post(`${API_URL}/evaluations/forms`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['evaluation-forms'] });
    },
  });

  // Submit evaluation
  const submitMutation = useMutation({
    mutationFn: async (responseData: Omit<EvaluationResponse, 'id' | 'created_at'>) => {
      const { data } = await axios.post(`${API_URL}/evaluations/submit`, responseData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employee-evaluations'] });
    },
  });

  // Get results
  const { data: results = null } = useQuery({
    queryKey: ['evaluation-results'],
    queryFn: async () => null,
  });

  const getResults = async (formId: number) => {
    const { data } = await axios.get(`${API_URL}/evaluations/${formId}/results`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  };

  return {
    forms,
    employeeEvaluations,
    results,
    createForm: createFormMutation.mutate,
    submitEvaluation: submitMutation.mutate,
    getResults,
    isCreatingForm: createFormMutation.isPending,
    isSubmitting: submitMutation.isPending,
  };
}