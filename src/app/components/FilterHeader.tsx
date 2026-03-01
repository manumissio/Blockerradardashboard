import { BlockerType } from '../types/blocker';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Button } from './ui/button';
import { X } from 'lucide-react';

interface FilterHeaderProps {
  selectedTypes: BlockerType[];
  onTypeChange: (types: BlockerType[]) => void;
  dateRange: string;
  onDateRangeChange: (range: string) => void;
}

const blockerTypeLabels: Record<BlockerType, string> = {
  external: 'External',
  internal: 'Internal',
  security: 'Security',
  access: 'Access',
  vendor: 'Vendor',
  government: 'Government Action'
};

export function FilterHeader({ selectedTypes, onTypeChange, dateRange, onDateRangeChange }: FilterHeaderProps) {
  const toggleType = (type: BlockerType) => {
    if (selectedTypes.includes(type)) {
      onTypeChange(selectedTypes.filter(t => t !== type));
    } else {
      onTypeChange([...selectedTypes, type]);
    }
  };

  const clearFilters = () => {
    onTypeChange([]);
  };

  return (
    <div className="border-b bg-white px-6 py-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl tracking-tight">Blocker Radar</h1>
        <div className="flex items-center gap-3">
          <span className="text-sm text-neutral-600">Date Range:</span>
          <Select value={dateRange} onValueChange={onDateRangeChange}>
            <SelectTrigger className="w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="14d">Last 14 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-sm text-neutral-600">Blocker Type:</span>
        {(Object.keys(blockerTypeLabels) as BlockerType[]).map((type) => (
          <Button
            key={type}
            variant={selectedTypes.includes(type) ? "default" : "outline"}
            size="sm"
            onClick={() => toggleType(type)}
            className="h-8"
          >
            {blockerTypeLabels[type]}
          </Button>
        ))}
        {selectedTypes.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="h-8 text-neutral-500 hover:text-neutral-700"
          >
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </div>
    </div>
  );
}
