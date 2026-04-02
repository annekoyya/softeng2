import { FilterPreset, useAdvancedFilters } from '@/hooks/useAdvancedFilters';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, Download } from 'lucide-react';

interface Props {
  storageKey?: string;
  onLoadPreset?: (preset: FilterPreset) => void;
}

export function SavedFilterPresets({
  storageKey = 'filter-presets',
  onLoadPreset,
}: Props) {
  const { presets, loadPreset, deletePreset, isLoadingPresets } =
    useAdvancedFilters(storageKey);

  if (isLoadingPresets) {
    return <p className="text-gray-500 text-sm">Loading presets...</p>;
  }

  if (presets.length === 0) {
    return null;
  }

  return (
    <Card className="p-4 bg-blue-50">
      <h4 className="font-semibold mb-3 text-sm">Saved Filter Presets</h4>
      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => (
          <div key={preset.id} className="flex gap-1 items-center bg-white rounded border">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                loadPreset(preset);
                onLoadPreset?.(preset);
              }}
              className="text-blue-600 hover:bg-blue-100"
            >
              <Download className="w-3 h-3 mr-1" />
              {preset.name}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => deletePreset(preset.id)}
              className="text-red-600 hover:bg-red-100"
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}