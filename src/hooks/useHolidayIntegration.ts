import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export interface Holiday {
  id: number;
  name: string;
  date: string;
  type: 'regular' | 'special';
  is_working_day: boolean;
  description?: string;
  multiplier?: number;
}

export function useHolidayIntegration() {
  const queryClient = useQueryClient();
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  // Get holidays for month
  const { data: monthHolidays = [] } = useQuery({
    queryKey: ['holidays-month', selectedMonth, selectedYear],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/holidays/month/${selectedMonth}/${selectedYear}`);
      return data.holidays || [];
    },
  });

  // Get all holidays
  const { data: allHolidays = [] } = useQuery({
    queryKey: ['holidays'],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/holidays`);
      return data.data || [];
    },
  });

  // Create holiday
  const createMutation = useMutation({
    mutationFn: async (holidayData: Partial<Holiday>) => {
      const { data } = await axios.post(`${API_URL}/holidays`, holidayData);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['holidays', 'holidays-month'] });
    },
  });

  // Delete holiday
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const { data } = await axios.delete(`${API_URL}/holidays/${id}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['holidays', 'holidays-month'] });
    },
  });

  return {
    monthHolidays,
    allHolidays,
    selectedMonth,
    setSelectedMonth,
    selectedYear,
    setSelectedYear,
    createHoliday: createMutation.mutate,
    deleteHoliday: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}