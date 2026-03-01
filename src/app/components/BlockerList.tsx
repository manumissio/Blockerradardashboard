import { Blocker } from '../types/blocker';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { AlertCircle, Clock, TrendingUp } from 'lucide-react';

interface BlockerListProps {
  blockers: Blocker[];
  selectedBlockerId: string | null;
  onBlockerSelect: (id: string) => void;
}

const TYPE_COLORS: Record<string, string> = {
  external: 'bg-purple-100 text-purple-700',
  internal: 'bg-blue-100 text-blue-700',
  security: 'bg-red-100 text-red-700',
  access: 'bg-orange-100 text-orange-700',
  vendor: 'bg-green-100 text-green-700',
  government: 'bg-indigo-100 text-indigo-700'
};

const STATUS_COLORS: Record<string, string> = {
  active: 'bg-amber-100 text-amber-700',
  monitoring: 'bg-blue-100 text-blue-700',
  escalated: 'bg-red-100 text-red-700',
  resolved: 'bg-green-100 text-green-700'
};

export function BlockerList({ blockers, selectedBlockerId, onBlockerSelect }: BlockerListProps) {
  // Sort by risk score (impact * urgency) descending
  const sortedBlockers = [...blockers].sort((a, b) => (b.impact * b.urgency) - (a.impact * a.urgency));

  return (
    <div className="bg-white border rounded p-4 h-full min-h-0 flex flex-col overflow-hidden">
      <div className="mb-3">
        <h2 className="text-sm font-medium mb-1">Ranked Blockers</h2>
        <p className="text-xs text-neutral-500">{blockers.length} active items by risk score</p>
      </div>

      <ScrollArea className="flex-1 min-h-0">
        <div className="space-y-2 pr-3">
          {sortedBlockers.map((blocker) => {
            const riskScore = blocker.impact * blocker.urgency;
            const isSelected = blocker.id === selectedBlockerId;
            
            return (
              <div
                key={blocker.id}
                onClick={() => onBlockerSelect(blocker.id)}
                className={`border rounded p-3 cursor-pointer transition-all ${
                  isSelected 
                    ? 'border-neutral-900 bg-neutral-50 shadow-sm' 
                    : 'border-neutral-200 hover:border-neutral-400 hover:bg-neutral-50'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-neutral-500">{blocker.id}</span>
                      <Badge variant="outline" className={`text-[10px] px-1.5 py-0 ${TYPE_COLORS[blocker.type]}`}>
                        {blocker.type}
                      </Badge>
                      <Badge variant="outline" className={`text-[10px] px-1.5 py-0 ${STATUS_COLORS[blocker.status]}`}>
                        {blocker.status}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium leading-tight mb-1">{blocker.title}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium shrink-0">
                    <TrendingUp className="h-3 w-3 text-red-500" />
                    <span className="text-red-600">{riskScore}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-2 text-xs">
                  <div>
                    <span className="text-neutral-500">Owner:</span>
                    <span className="ml-1 font-medium">{blocker.owner}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3 text-neutral-400" />
                    <span className="text-neutral-500">{blocker.age} days old</span>
                  </div>
                </div>

                <div className="mb-2">
                  <div className="flex items-center gap-1 text-xs text-neutral-500 mb-1">
                    <AlertCircle className="h-3 w-3" />
                    <span>Impacted Milestones:</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {blocker.impactedMilestones.map(m => (
                      <Badge key={m} variant="secondary" className="text-[10px] px-1.5 py-0">
                        {m}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-neutral-100">
                  <div className="text-xs">
                    <span className="text-neutral-500">Next Action:</span>
                    <p className="mt-0.5 font-medium text-neutral-900">{blocker.nextAction}</p>
                  </div>
                </div>

                {blocker.escalationHistory.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-neutral-100">
                    <div className="text-xs text-neutral-500">
                      Last escalated: {new Date(blocker.escalationHistory[blocker.escalationHistory.length - 1].date).toLocaleDateString()} to {blocker.escalationHistory[blocker.escalationHistory.length - 1].escalatedTo}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
