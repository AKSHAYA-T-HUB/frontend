export type AgentStatus = 'idle' | 'working' | 'completed' | 'waiting_approval' | 'thinking';

export interface Lead {
  id: string;
  name: string;
  status: 'scraping' | 'verified' | 'failed';
  socialLink: string;
  score: number;
  capacity: 'Low' | 'Medium' | 'High';
}

export interface CommsLogEntry {
  id: string;
  timestamp: string;
  from: string;
  to: string;
  message: string;
  type: 'data' | 'handoff' | 'system' | 'error';
}

export interface AgentState {
  status: AgentStatus;
  output: any;
  progress: number;
}

export type MissionCategory = 
  | 'Personal & Family'
  | 'Education & Academic'
  | 'Corporate & Business'
  | 'Government & Public Sector'
  | 'Defense & Security'
  | 'Healthcare & Medical'
  | 'Agriculture & Rural Development'
  | 'Religious & Spiritual'
  | 'Arts, Culture & Entertainment'
  | 'Sports & Recreation'
  | 'Science & Technology'
  | 'NGO & Social Impact'
  | 'Emergency & Crisis Management'
  | 'Industrial & Infrastructure'
  | 'Legal & Judicial'
  | 'Financial & Economic'
  | 'Real Estate & Urban Development'
  | 'International & Diplomatic'
  | 'Digital & Virtual Events'
  | 'Scientific & Space Missions'
  | 'Social Welfare Programs'
  | 'Custom / Unknown Missions';

export type UIMode = 'Casual' | 'Professional' | 'Executive' | 'Emergency';
export type UITheme = 'Dark' | 'Light' | 'Cyber' | 'High-Contrast';
export type Language = 'en' | 'hi' | 'es' | 'fr' | 'ja';
export type Currency = 'INR' | 'USD' | 'EUR' | 'GBP' | 'JPY';
export type UserRole = 'Admin' | 'Strategist' | 'Finance' | 'Operator' | 'Viewer';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface SimulationScenario {
  id: string;
  name: 'Premium' | 'Balanced' | 'Low-Cost';
  budget: number;
  expectedOutcome: string;
  riskLevel: 'low' | 'medium' | 'high';
  metrics: {
    crowdDensity: number;
    resourceUtilization: number;
    bottleneckProbability: number;
  };
}

export interface RiskFactor {
  id: string;
  type: 'Budget' | 'Timeline' | 'Operational' | 'Legal' | 'Weather' | 'Security';
  severity: 'low' | 'medium' | 'high' | 'critical';
  probability: number; // 0-100
  impact: number; // 0-100
  mitigation: string;
  status: 'identified' | 'mitigated' | 'active';
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  rating: number;
  riskScore: number;
  compatibility: number;
  availability: boolean;
  negotiationInsight: string;
}

export interface SectorModule {
  id: string;
  name: string;
  icon: string;
  templates: string[];
  legalConstraints: string[];
  kpis: string[];
  riskModels: string[];
}

export interface Mission {
  id: string;
  name: string;
  goal: string;
  category: MissionCategory;
  status: 'active' | 'completed' | 'review' | 'simulating';
  createdAt: string;
  location?: {
    city: string;
    country: string;
    lat: number;
    lng: number;
  };
  budget: {
    total: number;
    used: number;
    currency: Currency;
  };
  intelligence: {
    progress: number;
    confidence: number;
    risk: 'low' | 'medium' | 'high' | 'critical';
    riskFactors: RiskFactor[];
    reasoning: {
      classification: string;
      riskAssessment: string;
      influencingFactors: string[];
    };
    impact: {
      environmental: number; // 0-100
      social: number; // 0-100
      economic: number; // 0-100
      carbonFootprint: number; // in tons
    };
    kpis: Record<string, number>;
  };
  simulations: SimulationScenario[];
  vendors: Vendor[];
  documents: {
    id: string;
    name: string;
    type: 'proposal' | 'letter' | 'deck' | 'report';
    url: string;
  }[];
}

export interface MemoryEntry {
  id: string;
  agent: string;
  content: any;
  timestamp: string;
  type: 'decision' | 'retrieval' | 'observation';
}

export interface AppState {
  activeMissionId: string | null;
  missions: Mission[];
  logs: CommsLogEntry[];
  memory: MemoryEntry[];
  pendingApprovals: { id: string; agent: string; data: any; timestamp: string }[];
  settings: {
    uiMode: UIMode;
    uiTheme: UITheme;
    language: Language;
    currency: Currency;
    useShorthandCurrency: boolean;
    offlineMode: boolean;
  };
  currentUser: User;
  activeModules: string[];
}
