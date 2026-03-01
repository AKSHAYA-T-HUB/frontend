import { create } from 'zustand';
import { 
  AppState, 
  CommsLogEntry, 
  Mission, 
  MemoryEntry, 
  MissionCategory, 
  UIMode, 
  UITheme,
  Language, 
  Currency, 
  RiskFactor,
  SimulationScenario,
  Vendor,
  SectorModule
} from '../types';
import { GoogleGenAI } from "@google/genai";

interface AppActions {
  setActiveMission: (id: string) => void;
  createMission: (goal: string, category?: MissionCategory) => void;
  addLog: (from: string, to: string, message: string, type?: CommsLogEntry['type']) => void;
  addMemory: (agent: string, content: any, type: MemoryEntry['type']) => void;
  approveTask: (id: string) => void;
  rejectTask: (id: string) => void;
  updateMissionIntelligence: (id: string, updates: any) => void;
  toggleCurrencyShorthand: () => void;
  classifyMission: (goal: string) => Promise<MissionCategory>;
  setUIMode: (mode: UIMode) => void;
  setUITheme: (theme: UITheme) => void;
  setLanguage: (lang: Language) => void;
  setCurrency: (curr: Currency) => void;
  setOfflineMode: (enabled: boolean) => void;
  addRiskFactor: (missionId: string, risk: RiskFactor) => void;
  runSimulation: (missionId: string) => void;
  askCopilot: (query: string) => Promise<string>;
  toggleModule: (moduleId: string) => void;
  generateDocument: (missionId: string, type: 'proposal' | 'letter' | 'deck' | 'report') => void;
}

export const useStore = create<AppState & AppActions>((set) => ({
  activeMissionId: null,
  missions: [],
  logs: [],
  memory: [],
  pendingApprovals: [],
  settings: {
    uiMode: 'Professional',
    uiTheme: 'Dark',
    language: 'en',
    currency: 'INR',
    useShorthandCurrency: false,
    offlineMode: false,
  },
  currentUser: {
    id: 'u1',
    name: 'Admin Operator',
    role: 'Admin',
    avatar: 'JD'
  },
  activeModules: [],

  setActiveMission: (id) => set({ activeMissionId: id }),

  setUIMode: (mode) => set((state) => ({ settings: { ...state.settings, uiMode: mode } })),
  setUITheme: (theme) => set((state) => ({ settings: { ...state.settings, uiTheme: theme } })),
  setLanguage: (lang) => set((state) => ({ settings: { ...state.settings, language: lang } })),
  setCurrency: (curr) => set((state) => ({ settings: { ...state.settings, currency: curr } })),
  setOfflineMode: (enabled) => set((state) => ({ settings: { ...state.settings, offlineMode: enabled } })),

  toggleModule: (moduleId) => set((state) => ({
    activeModules: state.activeModules.includes(moduleId) 
      ? state.activeModules.filter(id => id !== moduleId)
      : [...state.activeModules, moduleId]
  })),

  toggleCurrencyShorthand: () => set((state) => ({
    settings: { ...state.settings, useShorthandCurrency: !state.settings.useShorthandCurrency }
  })),

  classifyMission: async (goal) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Classify the following mission goal into exactly one of these categories:
        Personal & Family, Education & Academic, Corporate & Business, Government & Public Sector, Defense & Security, Healthcare & Medical, Agriculture & Rural Development, Religious & Spiritual, Arts, Culture & Entertainment, Sports & Recreation, Science & Technology, NGO & Social Impact, Emergency & Crisis Management, Industrial & Infrastructure, Legal & Judicial, Financial & Economic, Real Estate & Urban Development, International & Diplomatic, Digital & Virtual Events, Scientific & Space Missions, Social Welfare Programs, Custom / Unknown Missions.
        
        Goal: "${goal}"
        
        Return only the category name.`,
      });
      const text = response.text?.trim() || '';
      const validCategories: MissionCategory[] = [
        'Personal & Family', 'Education & Academic', 'Corporate & Business', 'Government & Public Sector',
        'Defense & Security', 'Healthcare & Medical', 'Agriculture & Rural Development', 'Religious & Spiritual',
        'Arts, Culture & Entertainment', 'Sports & Recreation', 'Science & Technology', 'NGO & Social Impact',
        'Emergency & Crisis Management', 'Industrial & Infrastructure', 'Legal & Judicial', 'Financial & Economic',
        'Real Estate & Urban Development', 'International & Diplomatic', 'Digital & Virtual Events',
        'Scientific & Space Missions', 'Social Welfare Programs', 'Custom / Unknown Missions'
      ];
      
      const category = validCategories.find(c => text.includes(c)) || 'Custom / Unknown Missions';
      return category;
    } catch (error) {
      console.error("Classification error:", error);
      return 'Custom / Unknown Missions';
    }
  },

  createMission: (goal: string, category: MissionCategory = 'Custom / Unknown Missions') => {
    const newMission: Mission = {
      id: Math.random().toString(36).substr(2, 9),
      name: `Mission ${new Date().toLocaleDateString()}`,
      goal,
      category,
      status: 'active',
      createdAt: new Date().toISOString(),
      budget: { total: 500000, used: 0, currency: 'INR' },
      intelligence: {
        progress: 0,
        confidence: 0,
        risk: 'low',
        riskFactors: [],
        reasoning: {
          classification: `Goal analyzed as ${category} based on semantic intent.`,
          riskAssessment: "Baseline risk established for new mission.",
          influencingFactors: ["New Mission", "Initial Phase", "Standard Budget"]
        },
        impact: { environmental: 10, social: 20, economic: 30, carbonFootprint: 0.5 },
        kpis: {}
      },
      simulations: [],
      vendors: [],
      documents: []
    };
    set((state) => ({
      missions: [newMission, ...state.missions],
      activeMissionId: newMission.id,
      logs: [],
      memory: [],
      pendingApprovals: [],
    }));
  },

  addLog: (from, to, message, type = 'data') => set((state) => ({
    logs: [
      {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toLocaleTimeString(),
        from,
        to,
        message,
        type: type as CommsLogEntry['type']
      },
      ...state.logs
    ].slice(0, 50)
  })),

  addMemory: (agent, content, type) => set((state) => ({
    memory: [
      {
        id: Math.random().toString(36).substr(2, 9),
        agent,
        content,
        timestamp: new Date().toISOString(),
        type
      },
      ...state.memory
    ]
  })),

  approveTask: (id) => set((state) => ({
    pendingApprovals: state.pendingApprovals.filter(a => a.id !== id)
  })),

  rejectTask: (id) => set((state) => ({
    pendingApprovals: state.pendingApprovals.filter(a => a.id !== id)
  })),

  updateMissionIntelligence: (id, updates) => set((state) => ({
    missions: state.missions.map(m => 
      m.id === id ? { ...m, intelligence: { ...m.intelligence, ...updates } } : m
    )
  })),

  addRiskFactor: (missionId, risk) => set((state) => ({
    missions: state.missions.map(m => 
      m.id === missionId ? { 
        ...m, 
        intelligence: { 
          ...m.intelligence, 
          riskFactors: [...m.intelligence.riskFactors, risk] 
        } 
      } : m
    )
  })),

  runSimulation: (missionId) => set((state) => ({
    missions: state.missions.map(m => 
      m.id === missionId ? { 
        ...m, 
        status: 'simulating',
        simulations: [
          { 
            id: 's1', 
            name: 'Premium', 
            budget: m.budget.total * 1.5, 
            expectedOutcome: 'Maximum Impact', 
            riskLevel: 'low',
            metrics: { crowdDensity: 0.4, resourceUtilization: 0.9, bottleneckProbability: 0.1 }
          },
          { 
            id: 's2', 
            name: 'Balanced', 
            budget: m.budget.total, 
            expectedOutcome: 'Optimal ROI', 
            riskLevel: 'medium',
            metrics: { crowdDensity: 0.6, resourceUtilization: 0.7, bottleneckProbability: 0.3 }
          },
          { 
            id: 's3', 
            name: 'Low-Cost', 
            budget: m.budget.total * 0.6, 
            expectedOutcome: 'Lean Execution', 
            riskLevel: 'high',
            metrics: { crowdDensity: 0.8, resourceUtilization: 0.5, bottleneckProbability: 0.6 }
          }
        ] 
      } : m
    )
  })),

  generateDocument: (missionId, type) => set((state) => ({
    missions: state.missions.map(m => 
      m.id === missionId ? { 
        ...m, 
        documents: [
          ...m.documents, 
          { 
            id: Math.random().toString(36).substr(2, 9), 
            name: `${type.toUpperCase()} - ${new Date().toLocaleDateString()}`, 
            type, 
            url: '#' 
          }
        ] 
      } : m
    )
  })),

  askCopilot: async (query) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are the AI Mission Copilot for a Universal Orchestration OS. 
        Help the user with their query: "${query}"
        Provide concise, strategic advice or clarification. 
        You have access to the full mission state.`,
      });
      return response.text || "I'm processing your request.";
    } catch (error) {
      return "I'm currently offline, but I can still help with basic planning.";
    }
  },
} as any));
