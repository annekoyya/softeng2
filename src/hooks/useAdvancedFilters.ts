import { useState, useCallback, useEffect } from 'react';

export interface FilterPreset {
  id: string;
  name: string;
  filters: Record<string, any>;
  createdAt: string;
}

export function useAdvancedFilters(storageKey: string = 'filter-presets') {
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [presets, setPresets] = useState<FilterPreset[]>([]);
  const [isLoadingPresets, setIsLoadingPresets] = useState(true);

  // Load presets from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        setPresets(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load presets:', e);
    } finally {
      setIsLoadingPresets(false);
    }
  }, [storageKey]);

  const addFilter = useCallback((key: string, value: any) => {
    setFilters((prev) => {
      if (value === null || value === undefined || value === '') {
        const newFilters = { ...prev };
        delete newFilters[key];
        return newFilters;
      }
      return { ...prev, [key]: value };
    });
  }, []);

  const removeFilter = useCallback((key: string) => {
    setFilters((prev) => {
      const newFilters = { ...prev };
      delete newFilters[key];
      return newFilters;
    });
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({});
  }, []);

  const hasFilters = useCallback(() => {
    return Object.keys(filters).length > 0;
  }, [filters]);

  const savePreset = useCallback(
    (name: string) => {
      if (!name.trim()) return;

      const preset: FilterPreset = {
        id: Date.now().toString(),
        name: name.trim(),
        filters: { ...filters },
        createdAt: new Date().toISOString(),
      };

      setPresets((prev) => {
        const updated = [...prev, preset];
        localStorage.setItem(storageKey, JSON.stringify(updated));
        return updated;
      });

      return preset;
    },
    [filters, storageKey]
  );

  const loadPreset = useCallback((preset: FilterPreset) => {
    setFilters(preset.filters);
  }, []);

  const deletePreset = useCallback(
    (id: string) => {
      setPresets((prev) => {
        const updated = prev.filter((p) => p.id !== id);
        localStorage.setItem(storageKey, JSON.stringify(updated));
        return updated;
      });
    },
    [storageKey]
  );

  const updatePreset = useCallback(
    (id: string, newFilters: Record<string, any>) => {
      setPresets((prev) => {
        const updated = prev.map((p) =>
          p.id === id ? { ...p, filters: newFilters } : p
        );
        localStorage.setItem(storageKey, JSON.stringify(updated));
        return updated;
      });
    },
    [storageKey]
  );

  return {
    filters,
    addFilter,
    removeFilter,
    clearFilters,
    hasFilters: hasFilters(),
    presets,
    savePreset,
    loadPreset,
    deletePreset,
    updatePreset,
    isLoadingPresets,
  };
}