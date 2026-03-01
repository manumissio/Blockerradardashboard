import { Blocker } from '../types/blocker';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend } from 'recharts';

interface RiskRadarProps {
  blockers: Blocker[];
  selectedBlockerId: string | null;
  onBlockerSelect: (id: string) => void;
}

const STATUS_COLORS: Record<string, string> = {
  active: '#f59e0b',
  monitoring: '#3b82f6',
  escalated: '#ef4444',
  resolved: '#10b981'
};

export function RiskRadar({ blockers, selectedBlockerId, onBlockerSelect }: RiskRadarProps) {
  const data = blockers.map(b => ({
    id: b.id,
    x: b.urgency,
    y: b.impact,
    status: b.status,
    title: b.title,
    type: b.type
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white border border-neutral-200 p-3 shadow-lg rounded">
          <p className="font-medium text-sm mb-1">{data.id}</p>
          <p className="text-xs text-neutral-600 mb-2">{data.title}</p>
          <div className="text-xs space-y-1">
            <p>Impact: <span className="font-medium">{data.y}/10</span></p>
            <p>Urgency: <span className="font-medium">{data.x}/10</span></p>
            <p>Status: <span className="font-medium capitalize">{data.status}</span></p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white border rounded p-4 h-full min-h-0 flex flex-col overflow-hidden">
      <div className="mb-3">
        <h2 className="text-sm font-medium mb-1">Risk Radar</h2>
        <p className="text-xs text-neutral-500">Impact vs. Time-to-Impact (Urgency)</p>
      </div>
      
      <div className="flex-1 min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 10, bottom: 40, left: 40 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
            <XAxis 
              type="number" 
              dataKey="x" 
              name="Urgency" 
              domain={[0, 10]}
              label={{ value: 'Urgency (Time-to-Impact)', position: 'bottom', offset: 20, fontSize: 12 }}
              tick={{ fontSize: 11 }}
            />
            <YAxis 
              type="number" 
              dataKey="y" 
              name="Impact" 
              domain={[0, 10]}
              label={{ value: 'Impact', angle: -90, position: 'left', offset: 10, fontSize: 12 }}
              tick={{ fontSize: 11 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              verticalAlign="top" 
              height={36}
              iconType="circle"
              formatter={(value) => <span className="text-xs capitalize">{value}</span>}
            />
            <Scatter 
              name="Active" 
              data={data.filter(d => d.status === 'active')} 
              onClick={(e) => onBlockerSelect(e.id)}
              className="cursor-pointer"
            >
              {data.filter(d => d.status === 'active').map((entry, index) => (
                <Cell 
                  key={`cell-active-${index}`} 
                  fill={STATUS_COLORS.active}
                  stroke={entry.id === selectedBlockerId ? '#000' : 'none'}
                  strokeWidth={entry.id === selectedBlockerId ? 2 : 0}
                  r={entry.id === selectedBlockerId ? 8 : 6}
                />
              ))}
            </Scatter>
            <Scatter 
              name="Escalated" 
              data={data.filter(d => d.status === 'escalated')} 
              onClick={(e) => onBlockerSelect(e.id)}
              className="cursor-pointer"
            >
              {data.filter(d => d.status === 'escalated').map((entry, index) => (
                <Cell 
                  key={`cell-escalated-${index}`} 
                  fill={STATUS_COLORS.escalated}
                  stroke={entry.id === selectedBlockerId ? '#000' : 'none'}
                  strokeWidth={entry.id === selectedBlockerId ? 2 : 0}
                  r={entry.id === selectedBlockerId ? 8 : 6}
                />
              ))}
            </Scatter>
            <Scatter 
              name="Monitoring" 
              data={data.filter(d => d.status === 'monitoring')} 
              onClick={(e) => onBlockerSelect(e.id)}
              className="cursor-pointer"
            >
              {data.filter(d => d.status === 'monitoring').map((entry, index) => (
                <Cell 
                  key={`cell-monitoring-${index}`} 
                  fill={STATUS_COLORS.monitoring}
                  stroke={entry.id === selectedBlockerId ? '#000' : 'none'}
                  strokeWidth={entry.id === selectedBlockerId ? 2 : 0}
                  r={entry.id === selectedBlockerId ? 8 : 6}
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
