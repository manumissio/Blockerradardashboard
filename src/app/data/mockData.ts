import { Blocker, Dependency, Milestone } from '../types/blocker';

export const mockBlockers: Blocker[] = [
  {
    id: 'B001',
    title: 'ATO security scan delay from authorizing official',
    type: 'government',
    impact: 9,
    urgency: 9,
    owner: 'J. Martinez (Gov)',
    age: 18,
    impactedMilestones: ['M001', 'M002'],
    nextAction: 'Escalate to program CTO',
    status: 'active',
    description: 'Security authorization scan approval pending from government AO for 18 days. Blocks production deployment.',
    escalationHistory: [
      { date: '2026-02-15', escalatedTo: 'Deputy CTO', reason: 'Initial delay notification' }
    ],
    dependencies: ['D001', 'D002', 'D008'],
    dueDate: '2026-03-05'
  },
  {
    id: 'B002',
    title: 'Cloud infrastructure access for DevOps team',
    type: 'access',
    impact: 8,
    urgency: 8,
    owner: 'S. Chen (IT)',
    age: 12,
    impactedMilestones: ['M001'],
    nextAction: 'Submit access request form with govt sponsor signature',
    status: 'escalated',
    description: '3 DevOps engineers awaiting elevated permissions to production AWS environment.',
    escalationHistory: [
      { date: '2026-02-20', escalatedTo: 'IT Security Lead', reason: 'Access delay impacting deployment' }
    ],
    dependencies: ['D003', 'D004'],
    dueDate: '2026-03-03'
  },
  {
    id: 'B003',
    title: 'Third-party API integration contract terms',
    type: 'vendor',
    impact: 6,
    urgency: 5,
    owner: 'M. Rodriguez (Procurement)',
    age: 34,
    impactedMilestones: ['M003'],
    nextAction: 'Legal review of data ownership clauses',
    status: 'monitoring',
    description: 'Contract negotiation with external API vendor stalled on data ownership and liability terms.',
    escalationHistory: [],
    dependencies: ['D005'],
    pmNotes: 'Vendor responsive but legal teams on both sides slow. May need to explore alternative vendor.'
  },
  {
    id: 'B004',
    title: 'Database migration dependencies not documented',
    type: 'internal',
    impact: 7,
    urgency: 7,
    owner: 'A. Patel (Eng Lead)',
    age: 5,
    impactedMilestones: ['M002'],
    nextAction: 'Schedule technical spike for mapping',
    status: 'active',
    description: 'Legacy system migration missing dependency map. Risk of data loss or incomplete migration.',
    escalationHistory: [],
    dependencies: ['D006', 'D007'],
    dueDate: '2026-03-08'
  },
  {
    id: 'B005',
    title: 'STIG compliance requirements changed mid-sprint',
    type: 'security',
    impact: 8,
    urgency: 6,
    owner: 'K. Williams (SecOps)',
    age: 7,
    impactedMilestones: ['M001', 'M002'],
    nextAction: 'Re-baseline sprint scope with updated requirements',
    status: 'active',
    description: 'DISA STIG requirements updated; 14 new controls must be implemented before ATO.',
    escalationHistory: [
      { date: '2026-02-25', escalatedTo: 'Program Security Manager', reason: 'Scope impact assessment' }
    ],
    dependencies: ['D001', 'D008'],
    dueDate: '2026-03-10'
  },
  {
    id: 'B006',
    title: 'Government SME availability for UAT',
    type: 'government',
    impact: 7,
    urgency: 4,
    owner: 'T. Johnson (Gov)',
    age: 21,
    impactedMilestones: ['M003'],
    nextAction: 'Coordinate alternative testing window',
    status: 'monitoring',
    description: 'Key government SMEs unavailable due to competing priorities. UAT sessions postponed twice.',
    escalationHistory: [],
    dependencies: ['D009'],
    pmNotes: 'Proposed 3 alternative time slots. Awaiting confirmation.'
  },
  {
    id: 'B007',
    title: 'CI/CD pipeline intermittent failures',
    type: 'internal',
    impact: 5,
    urgency: 6,
    owner: 'D. Lee (DevOps)',
    age: 9,
    impactedMilestones: ['M002'],
    nextAction: 'Root cause analysis in progress',
    status: 'active',
    description: 'Build pipeline failing ~30% of time due to flaky tests or infrastructure issues.',
    escalationHistory: [],
    dependencies: ['D004', 'D010']
  },
  {
    id: 'B008',
    title: 'Vendor delivery delay on identity management integration',
    type: 'vendor',
    impact: 9,
    urgency: 8,
    owner: 'L. Brown (Vendor PM)',
    age: 15,
    impactedMilestones: ['M001', 'M003'],
    nextAction: 'Escalate to vendor executive sponsor',
    status: 'escalated',
    description: 'Identity provider integration 2 weeks behind schedule. Vendor citing resource constraints.',
    escalationHistory: [
      { date: '2026-02-18', escalatedTo: 'Vendor Director', reason: 'Schedule slip notification' },
      { date: '2026-02-26', escalatedTo: 'Vendor VP Delivery', reason: 'Lack of progress' }
    ],
    dependencies: ['D011', 'D012'],
    dueDate: '2026-03-04'
  },
  {
    id: 'B009',
    title: 'Environment configuration drift between staging and prod',
    type: 'internal',
    impact: 6,
    urgency: 5,
    owner: 'R. Garcia (SRE)',
    age: 14,
    impactedMilestones: ['M002'],
    nextAction: 'Implement infrastructure-as-code parity checks',
    status: 'monitoring',
    description: 'Configuration differences causing "works in staging but not prod" issues.',
    escalationHistory: [],
    dependencies: ['D004', 'D007']
  },
  {
    id: 'B010',
    title: 'External PKI certificate provisioning process unclear',
    type: 'external',
    impact: 8,
    urgency: 7,
    owner: 'N. Anderson (Gov IT)',
    age: 26,
    impactedMilestones: ['M001'],
    nextAction: 'Follow up with CA and document process',
    status: 'active',
    description: 'Government CA certificate request process not documented. Multiple failed attempts.',
    escalationHistory: [
      { date: '2026-02-10', escalatedTo: 'Gov IT Director', reason: 'Process clarification needed' }
    ],
    dependencies: ['D001', 'D008'],
    dueDate: '2026-03-06'
  }
];

export const mockDependencies: Dependency[] = [
  {
    id: 'D001',
    title: 'Production deployment pipeline',
    workstream: 'Platform',
    status: 'blocked',
    upstream: ['D002', 'D008'],
    downstream: [],
    relatedBlockers: ['B001', 'B005', 'B010']
  },
  {
    id: 'D002',
    title: 'Security authorization approval',
    workstream: 'Security',
    status: 'blocked',
    upstream: ['D008'],
    downstream: ['D001'],
    relatedBlockers: ['B001']
  },
  {
    id: 'D003',
    title: 'Infrastructure provisioning',
    workstream: 'Platform',
    status: 'blocked',
    upstream: ['D004'],
    downstream: ['D001'],
    relatedBlockers: ['B002']
  },
  {
    id: 'D004',
    title: 'AWS account access',
    workstream: 'Platform',
    status: 'blocked',
    upstream: [],
    downstream: ['D003', 'D007', 'D010'],
    relatedBlockers: ['B002', 'B007', 'B009']
  },
  {
    id: 'D005',
    title: 'Third-party API contract',
    workstream: 'Integration',
    status: 'in-progress',
    upstream: [],
    downstream: ['D006'],
    relatedBlockers: ['B003']
  },
  {
    id: 'D006',
    title: 'Legacy system data migration',
    workstream: 'Data',
    status: 'in-progress',
    upstream: ['D005', 'D007'],
    downstream: ['D001'],
    relatedBlockers: ['B004']
  },
  {
    id: 'D007',
    title: 'Database schema finalization',
    workstream: 'Data',
    status: 'in-progress',
    upstream: ['D004'],
    downstream: ['D006', 'D009'],
    relatedBlockers: ['B004', 'B009']
  },
  {
    id: 'D008',
    title: 'STIG compliance implementation',
    workstream: 'Security',
    status: 'in-progress',
    upstream: [],
    downstream: ['D001', 'D002'],
    relatedBlockers: ['B001', 'B005', 'B010']
  },
  {
    id: 'D009',
    title: 'User acceptance testing',
    workstream: 'Testing',
    status: 'pending',
    upstream: ['D007', 'D011'],
    downstream: ['D001'],
    relatedBlockers: ['B006']
  },
  {
    id: 'D010',
    title: 'CI/CD pipeline stabilization',
    workstream: 'Platform',
    status: 'in-progress',
    upstream: ['D004'],
    downstream: ['D001'],
    relatedBlockers: ['B007']
  },
  {
    id: 'D011',
    title: 'Identity provider integration',
    workstream: 'Integration',
    status: 'blocked',
    upstream: ['D012'],
    downstream: ['D009', 'D001'],
    relatedBlockers: ['B008']
  },
  {
    id: 'D012',
    title: 'Vendor identity management API',
    workstream: 'Integration',
    status: 'blocked',
    upstream: [],
    downstream: ['D011'],
    relatedBlockers: ['B008']
  }
];

export const mockMilestones: Milestone[] = [
  {
    id: 'M001',
    name: 'Production ATO & Go-Live',
    targetDate: '2026-03-15',
    status: 'at-risk'
  },
  {
    id: 'M002',
    name: 'Sprint 12 Completion',
    targetDate: '2026-03-08',
    status: 'at-risk'
  },
  {
    id: 'M003',
    name: 'Q2 Integration Milestone',
    targetDate: '2026-04-30',
    status: 'on-track'
  }
];
