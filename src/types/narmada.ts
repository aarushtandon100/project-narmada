export type Language = 'en' | 'hi' | 'mr' | 'gu';
export type FontScale = 'normal' | 'large' | 'xlarge';
export type ViewMode = 'simple' | 'analyst';
export type SimulationScenario = 'baseline' | 'diversion' | 'monsoon';
export type SafetyStatus = 'safe' | 'moderate' | 'critical';

export interface LocalizedText {
  en: string;
  hi: string;
  mr: string;
  gu: string;
}

export interface GhatMetrics {
  wqi: number;
  doMgL: number;
  ph: number;
  turbidityNtu: number;
  fecalColiformMpn: number;
  status: SafetyStatus;
  bathingVerdict: LocalizedText;
  aquaticVerdict: LocalizedText;
  sevenDayWqi: number[];
  twelveMonthWqi: number[];
}

export interface GhatInfo {
  id: 'bhedaghat' | 'gwarighat' | 'tilwaraghat' | 'lamhetaghat' | 'jamtara';
  name: LocalizedText;
  sector: LocalizedText;
  coordinates: string;
  summary: LocalizedText;
  scenarios: Record<SimulationScenario, GhatMetrics>;
}

export type DrainStatus = 'connected' | 'partial' | 'untreated';

export interface JabalpurDrain {
  id: string;
  name: LocalizedText;
  nearestGhatId: GhatInfo['id'];
  nearestGhatName: LocalizedText;
  flowMld: number;
  stpTarget: LocalizedText;
  status: DrainStatus;
  divertedInSimulation: boolean;
  ngtNote: LocalizedText;
}

export type PollutionIssueType =
  | 'sewage_drain'
  | 'plastic_religious'
  | 'industrial_foam'
  | 'dead_fish_algae';

export type ReportSeverity = 'low' | 'medium' | 'urgent';

export type ReportWorkflowStatus = 'reported' | 'verified' | 'cleanup_assigned';

export interface CitizenReport {
  id: string;
  issueType: PollutionIssueType;
  locationId: string;
  locationLabel: LocalizedText;
  demoPinUsed: boolean;
  coordinates: string;
  severity: ReportSeverity;
  note: string;
  photoDataUrl?: string;
  status: ReportWorkflowStatus;
  timestamp: string;
  pointsAwarded: number;
  reporterName: string;
}

export interface AssistantMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  highlights?: string[];
  recommendedAction?: string;
}

export interface QuizQuestion {
  id: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}
