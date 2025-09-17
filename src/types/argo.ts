// Core ARGO data types (no longer tied to database schema)
export interface ArgoFloat {
  id: string;
  wmo: string;
  status: 'active' | 'inactive' | 'maintenance';
  lastUpdate: Date;
  cycleNumber: number;
  platform: string;
  institution: string;
  hasBGC: boolean;
  latitude: number;
  longitude: number;
}

export interface ArgoProfile {
  id: string;
  floatId: string;
  cycle: number;
  date: Date;
  latitude: number;
  longitude: number;
  qcFlags: number[];
  pressures: number[];
  temperatures: number[];
  salinities: number[];
  oxygens?: number[];
  chlorophylls?: number[];
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  data?: any;
}
