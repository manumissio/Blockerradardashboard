export type BlockerType = 'external' | 'internal' | 'security' | 'access' | 'vendor' | 'government';

export type BlockerStatus = 'active' | 'monitoring' | 'escalated' | 'resolved';

export interface Blocker {
  id: string;
  title: string;
  type: BlockerType;
  impact: number; // 1-10
  urgency: number; // 1-10 (inversely related to time-to-impact)
  owner: string;
  age: number; // days
  impactedMilestones: string[];
  nextAction: string;
  status: BlockerStatus;
  escalationHistory: EscalationEvent[];
  dependencies: string[]; // IDs of related dependencies
  description: string;
  dueDate?: string;
  pmNotes?: string;
}

export interface EscalationEvent {
  date: string;
  escalatedTo: string;
  reason: string;
}

export interface Dependency {
  id: string;
  title: string;
  workstream: string;
  status: 'completed' | 'in-progress' | 'blocked' | 'pending';
  upstream: string[]; // IDs of dependencies this depends on
  downstream: string[]; // IDs of dependencies that depend on this
  relatedBlockers: string[]; // Blocker IDs
}

export interface Milestone {
  id: string;
  name: string;
  targetDate: string;
  status: 'on-track' | 'at-risk' | 'delayed';
}
