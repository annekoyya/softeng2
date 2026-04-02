import React, { useState } from 'react';
import { useAdvancedFilters } from '@/hooks/useAdvancedFilters';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X, Save } from 'lucide-react';

interface FilterOption {
  value: string;
  label: string;
}

interface Props {
  departments?: FilterOption[];
  statuses?: FilterOption[];
  onFilterChange?: (filters: Record<string, any>) => void;
  storageKey?: string;
}

export function AdvancedFilterBar({
  departments = [],
  statuses = [],
  onFilterChange,
  storageKey = 'filter-presets',
}: Props) {
  const {
    filters,
    addFilter,
    removeFilter,
    clearFilters,
    hasFilters,
    savePreset,
  } = useAdvancedFilters(storageKey);

  const [presetName, setPresetName] = useState('');
  const [showPresetInput, setShowPresetInput] = useState(false);

  // Notify parent when filters change
  React.useEffect(() => {
    onFilterChange?.(filters);
  }, [filters, onFilterChange]);

  const handleSavePreset = () => {
    if (presetName.trim()) {
      savePreset(presetName);
      setPresetName('');
      setShowPresetInput(false);
    }
  };

  return (
    <Card className="p-4 space-y-4">
      <div className="space-y-3">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium mb-1">Search</label>
          <Input
            placeholder="Search by name, email..."
            value={filters.search || ''}
            onChange={(e) => addFilter('search', e.target.value)}
            className="mt-1"
          />
        </div>

        {/* Filters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          {departments.length > 0 && (
            <div>
              <label className="block text-sm font-medium mb-1">Department</label>
              <select
                value={filters.department || ''}
                onChange={(e) => addFilter('department', e.target.value || null)}
                className="w-full border rounded px-2 py-2 text-sm"
              >
                <option value="">All Departments</option>
                {departments.map((dept) => (
                  <option key={dept.value} value={dept.value}>
                    {dept.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          {statuses.length > 0 && (
            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select
                value={filters.status || ''}
                onChange={(e) => addFilter('status', e.target.value || null)}
                className="w-full border rounded px-2 py-2 text-sm"
              >
                <option value="">All Status</option>
                {statuses.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1">Date From</label>
            <input
              type="date"
              value={filters.date_from || ''}
              onChange={(e) => addFilter('date_from', e.target.value || null)}
              className="w-full border rounded px-2 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Date To</label>
            <input
              type="date"
              value={filters.date_to || ''}
              onChange={(e) => addFilter('date_to', e.target.value || null)}
              className="w-full border rounded px-2 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Sort By</label>
            <select
              value={filters.sort_by || ''}
              onChange={(e) => addFilter('sort_by', e.target.value || null)}
              className="w-full border rounded px-2 py-2 text-sm"
            >
              <option value="">Default</option>
              <option value="name">Name</option>
              <option value="created_at">Created Date</option>
              <option value="updated_at">Updated Date</option>
            </select>
          </div>
        </div>

        {/* Filter Chips */}
        {hasFilters && (
          <div className="flex flex-wrap gap-2 items-center pt-2 border-t">
            {Object.entries(filters).map(([key, value]) =>
              value ? (
                <div
                  key={key}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                >
                  <span className="font-medium">{key}:</span>
                  <span>{String(value).substring(0, 20)}</span>
                  <button
                    onClick={() => removeFilter(key)}
                    className="hover:text-blue-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ) : null
            )}
            <Button
              size="sm"
              variant="outline"
              onClick={clearFilters}
              className="text-red-600 hover:bg-red-50"
            >
              Clear All
            </Button>
          </div>
        )}

        {/* Save Preset Section */}
        <div className="border-t pt-3">
          {!showPresetInput ? (
            <Button
              size="sm"
              onClick={() => setShowPresetInput(true)}
              className="bg-green-600"
              disabled={!hasFilters}
            >
              <Save className="w-4 h-4 mr-1" />
              Save Current Filters
            </Button>
          ) : (
            <div className="flex gap-2">
              <Input
                placeholder="Filter preset name..."
                value={presetName}
                onChange={(e) => setPresetName(e.target.value)}
                className="text-sm flex-1"
              />
              <Button
                size="sm"
                onClick={handleSavePreset}
                className="bg-green-600"
              >
                Save
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setShowPresetInput(false);
                  setPresetName('');
                }}
              >
                Cancel
              </Button>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}