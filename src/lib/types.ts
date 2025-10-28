import type { Timestamp } from 'firebase/firestore';
import type { TriageSymptomsAndPrepareReportOutput } from '@/ai/flows/triage-symptoms-and-prepare-report';

export type Message = {
  id: string;
  text: string;
  role: 'user' | 'model';
  timestamp: Timestamp | null;
  report?: TriageSymptomsAndPrepareReportOutput;
};
