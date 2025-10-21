
export interface StatDefinition {
  key: string;
  label: string;
  type: 'number';
}

export interface TrainingPhase {
  title: string;
  description: string[];
  goal: string;
  duration: number; // in seconds
  statsToTrack?: StatDefinition[];
}

export interface TrainingSession {
    date: string;
    notes: string;
    totalTime: number; // in seconds
    stats?: Record<string, number>;
}
