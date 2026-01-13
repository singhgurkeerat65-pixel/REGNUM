export interface AnalysisResult {
  markdown: string;
}

export interface CreditFormData {
  textInput: string;
  files: File[];
}

export enum AppStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
