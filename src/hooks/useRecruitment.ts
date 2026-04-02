// src/hooks/useRecruitment.ts

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export interface JobVacancy {
  id: number;
  job_title: string;
  department: string;
  num_slots: number;
  status: 'open' | 'closed';
  posted_date: string;
}

export interface Applicant {
  id: number;
  job_vacancy_id: number;
  full_name: string;
  email: string;
  phone: string;
  resume_path?: string;
  status: 'applied' | 'shortlisted' | 'interviewed' | 'accepted' | 'rejected';
}

const token = localStorage.getItem('token');

export function useRecruitment(vacancyId?: number) {
  const queryClient = useQueryClient();

  // Get job vacancies
  const { data: vacancies = [] } = useQuery({
    queryKey: ['job-vacancies'],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/recruitment/vacancies`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data.data || [];
    },
  });

  // Get applicants
  const { data: applicants = [] } = useQuery({
    queryKey: ['applicants', vacancyId],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/recruitment/applicants`, {
        params: { vacancy_id: vacancyId },
        headers: { Authorization: `Bearer ${token}` },
      });
      return data.data || [];
    },
  });

  // Create vacancy
  const createVacancyMutation = useMutation({
    mutationFn: async (vacancyData: Omit<JobVacancy, 'id'>) => {
      const { data } = await axios.post(`${API_URL}/recruitment/vacancies`, vacancyData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['job-vacancies'] });
    },
  });

  // Submit applicant
  const submitApplicantMutation = useMutation({
    mutationFn: async (applicantData: Omit<Applicant, 'id' | 'status'>) => {
      const { data } = await axios.post(`${API_URL}/recruitment/applicants`, applicantData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applicants'] });
    },
  });

  // Shortlist applicant
  const shortlistMutation = useMutation({
    mutationFn: async (applicantId: number) => {
      const { data } = await axios.put(
        `${API_URL}/recruitment/applicants/${applicantId}/shortlist`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applicants'] });
    },
  });

  // Approve applicant
  const approveMutation = useMutation({
    mutationFn: async (applicantId: number) => {
      const { data } = await axios.put(
        `${API_URL}/recruitment/applicants/${applicantId}/approve`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applicants'] });
    },
  });

  // Schedule interview
  const scheduleInterviewMutation = useMutation({
    mutationFn: async (interviewData: { applicant_id: number; interview_date: string }) => {
      const { data } = await axios.post(`${API_URL}/recruitment/interviews`, interviewData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applicants'] });
    },
  });

  // Create new hire
  const createNewHireMutation = useMutation({
    mutationFn: async (newHireData: any) => {
      const { data } = await axios.post(`${API_URL}/recruitment/new-hires`, newHireData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applicants'] });
    },
  });

  // Onboard new hire
  const onboardMutation = useMutation({
    mutationFn: async (newHireId: number) => {
      const { data } = await axios.post(
        `${API_URL}/recruitment/new-hires/${newHireId}/onboard`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applicants'] });
    },
  });

  return {
    vacancies,
    applicants,
    createVacancy: createVacancyMutation.mutate,
    submitApplicant: submitApplicantMutation.mutate,
    shortlistApplicant: shortlistMutation.mutate,
    approveApplicant: approveMutation.mutate,
    scheduleInterview: scheduleInterviewMutation.mutate,
    createNewHire: createNewHireMutation.mutate,
    onboardNewHire: onboardMutation.mutate,
    isCreating: createVacancyMutation.isPending,
  };
}