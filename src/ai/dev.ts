import { config } from 'dotenv';
config();

import '@/ai/flows/triage-symptoms-and-prepare-report.ts';
import '@/ai/flows/answer-medical-questions-mayo-clinic.ts';