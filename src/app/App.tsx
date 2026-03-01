import { useState, useMemo } from 'react';
import { FilterHeader } from './components/FilterHeader';
import { RiskRadar } from './components/RiskRadar';
import { BlockerList } from './components/BlockerList';
import { DependencyChain } from './components/DependencyChain';
import { ActionBar } from './components/ActionBar';
import { mockBlockers, mockDependencies } from './data/mockData';
import { Blocker, BlockerType } from './types/blocker';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [blockers, setBlockers] = useState<Blocker[]>(mockBlockers);
  const [selectedBlockerId, setSelectedBlockerId] = useState<string | null>(null);
  const [selectedTypes, setSelectedTypes] = useState<BlockerType[]>([]);
  const [dateRange, setDateRange] = useState<string>('all');

  // Filter blockers based on selected criteria
  const filteredBlockers = useMemo(() => {
    let filtered = blockers;

    // Filter by type
    if (selectedTypes.length > 0) {
      filtered = filtered.filter(b => selectedTypes.includes(b.type));
    }

    // Filter by date range
    if (dateRange !== 'all') {
      const days = parseInt(dateRange);
      filtered = filtered.filter(b => b.age <= days);
    }

    return filtered;
  }, [blockers, selectedTypes, dateRange]);

  // Get selected blocker
  const selectedBlocker = blockers.find(b => b.id === selectedBlockerId) || null;

  // Get highlighted dependencies for selected blocker
  const highlightedDependencies = useMemo(() => {
    if (!selectedBlocker) return [];
    return selectedBlocker.dependencies;
  }, [selectedBlocker]);

  // Action handlers
  const handleEscalate = (blockerId: string, escalatedTo: string, reason: string) => {
    setBlockers(prev => prev.map(b => {
      if (b.id === blockerId) {
        return {
          ...b,
          status: 'escalated' as const,
          escalationHistory: [
            ...b.escalationHistory,
            {
              date: new Date().toISOString().split('T')[0],
              escalatedTo,
              reason
            }
          ]
        };
      }
      return b;
    }));
  };

  const handleAssignOwner = (blockerId: string, owner: string) => {
    setBlockers(prev => prev.map(b => 
      b.id === blockerId ? { ...b, owner } : b
    ));
  };

  const handleSetDueDate = (blockerId: string, dueDate: string) => {
    setBlockers(prev => prev.map(b => 
      b.id === blockerId ? { ...b, dueDate } : b
    ));
  };

  const handleAddNote = (blockerId: string, note: string) => {
    setBlockers(prev => prev.map(b => {
      if (b.id === blockerId) {
        return {
          ...b,
          pmNotes: b.pmNotes ? `${b.pmNotes}\n\n${note}` : note
        };
      }
      return b;
    }));
  };

  return (
    <div className="h-screen flex flex-col bg-neutral-100 overflow-hidden">
      {/* Row 1: Filter Header */}
      <FilterHeader
        selectedTypes={selectedTypes}
        onTypeChange={setSelectedTypes}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
      />

      {/* Row 2: Two-Column Main Area */}
      <div className="grid grid-cols-2 gap-6 px-6 pt-6 h-[45vh] min-h-[400px]">
        {/* Left: Risk Radar */}
        <div className="h-full min-h-0 overflow-hidden">
          <RiskRadar
            blockers={filteredBlockers}
            selectedBlockerId={selectedBlockerId}
            onBlockerSelect={setSelectedBlockerId}
          />
        </div>

        {/* Right: Blocker List */}
        <div className="h-full min-h-0 overflow-hidden">
          <BlockerList
            blockers={filteredBlockers}
            selectedBlockerId={selectedBlockerId}
            onBlockerSelect={setSelectedBlockerId}
          />
        </div>
      </div>

      {/* Row 3: Dependency Chain - fills remaining space minus action bar */}
      <div className="flex-1 min-h-0 px-6 py-6 pb-20 overflow-hidden">
        <div className="h-full min-h-0">
          <DependencyChain
            dependencies={mockDependencies}
            highlightedDependencies={highlightedDependencies}
          />
        </div>
      </div>

      {/* Fixed Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0">
        <ActionBar
          selectedBlocker={selectedBlocker}
          onEscalate={handleEscalate}
          onAssignOwner={handleAssignOwner}
          onSetDueDate={handleSetDueDate}
          onAddNote={handleAddNote}
        />
      </div>

      <Toaster />
    </div>
  );
}
