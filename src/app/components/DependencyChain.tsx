import { Dependency } from '../types/blocker';
import { Badge } from './ui/badge';
import { ArrowRight, Circle } from 'lucide-react';

interface DependencyChainProps {
  dependencies: Dependency[];
  highlightedDependencies: string[];
}

const STATUS_CONFIG = {
  completed: { color: 'bg-green-500', label: 'Completed', textColor: 'text-green-700' },
  'in-progress': { color: 'bg-blue-500', label: 'In Progress', textColor: 'text-blue-700' },
  blocked: { color: 'bg-red-500', label: 'Blocked', textColor: 'text-red-700' },
  pending: { color: 'bg-neutral-400', label: 'Pending', textColor: 'text-neutral-700' }
};

export function DependencyChain({ dependencies, highlightedDependencies }: DependencyChainProps) {
  const isHighlighted = (depId: string) => highlightedDependencies.includes(depId);

  // Group dependencies by workstream
  const workstreams = Array.from(new Set(dependencies.map(d => d.workstream)));

  return (
    <div className="bg-white border rounded p-4 h-full min-h-0 flex flex-col overflow-hidden">
      <div className="mb-4">
        <h2 className="text-sm font-medium mb-1">Dependency Chain</h2>
        <p className="text-xs text-neutral-500">
          {highlightedDependencies.length > 0 
            ? `${highlightedDependencies.length} dependencies highlighted for selected blocker`
            : 'Select a blocker to view affected dependencies'}
        </p>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="space-y-4">
          {workstreams.map(workstream => {
            const workstreamDeps = dependencies.filter(d => d.workstream === workstream);
            
            return (
              <div key={workstream} className="border rounded-lg p-3 bg-neutral-50">
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="text-sm font-medium">{workstream}</h3>
                  <Badge variant="secondary" className="text-[10px]">
                    {workstreamDeps.length} items
                  </Badge>
                </div>

                <div className="flex items-start gap-2 overflow-x-auto pb-2">
                  {workstreamDeps.map((dep, index) => {
                    const highlighted = isHighlighted(dep.id);
                    const statusConfig = STATUS_CONFIG[dep.status];

                    return (
                      <div key={dep.id} className="flex items-center gap-2 shrink-0">
                        <div
                          className={`border-2 rounded-lg p-3 min-w-[200px] transition-all ${
                            highlighted
                              ? 'border-neutral-900 bg-white shadow-md'
                              : 'border-neutral-200 bg-white'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div className="flex items-center gap-1.5">
                              <Circle 
                                className={`h-2.5 w-2.5 fill-current ${statusConfig.color}`}
                              />
                              <span className="text-xs font-mono text-neutral-500">{dep.id}</span>
                            </div>
                            <Badge 
                              variant="outline" 
                              className={`text-[10px] px-1.5 py-0 ${statusConfig.textColor} whitespace-nowrap`}
                            >
                              {statusConfig.label}
                            </Badge>
                          </div>

                          <p className="text-xs font-medium leading-tight mb-2">{dep.title}</p>

                          <div className="flex items-center justify-between text-[10px] text-neutral-500">
                            <div>
                              {dep.upstream.length > 0 && (
                                <span>⬆ {dep.upstream.length} upstream</span>
                              )}
                            </div>
                            <div>
                              {dep.downstream.length > 0 && (
                                <span>⬇ {dep.downstream.length} downstream</span>
                              )}
                            </div>
                          </div>

                          {dep.relatedBlockers.length > 0 && (
                            <div className="mt-2 pt-2 border-t border-neutral-100">
                              <div className="flex flex-wrap gap-1">
                                {dep.relatedBlockers.map(blockerId => (
                                  <Badge key={blockerId} variant="destructive" className="text-[9px] px-1 py-0">
                                    {blockerId}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {index < workstreamDeps.length - 1 && (
                          <ArrowRight className="h-4 w-4 text-neutral-300 shrink-0" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t flex items-center gap-4 text-xs">
        <span className="text-neutral-500">Legend:</span>
        {Object.entries(STATUS_CONFIG).map(([status, config]) => (
          <div key={status} className="flex items-center gap-1.5">
            <Circle className={`h-2 w-2 fill-current ${config.color}`} />
            <span className="text-neutral-600">{config.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
