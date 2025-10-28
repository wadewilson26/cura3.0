'use server';
/**
 * @fileOverview An AI agent that triages user symptoms and prepares a doctor-ready report.
 *
 * - triageSymptomsAndPrepareReport - A function that handles the symptom triage and report generation process.
 * - TriageSymptomsAndPrepareReportInput - The input type for the triageSymptomsAndPrepareReport function.
 * - TriageSymptomsAndPrepareReportOutput - The return type for the triageSymptomsAndPrepareReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TriageSymptomsAndPrepareReportInputSchema = z.object({
  chatHistory: z.array(
    z.object({
      role: z.enum(['user', 'model']),
      text: z.string(),
    })
  ).describe('The complete chat history between the user and the AI.'),
});
export type TriageSymptomsAndPrepareReportInput = z.infer<typeof TriageSymptomsAndPrepareReportInputSchema>;

const TriageSymptomsAndPrepareReportOutputSchema = z.object({
  symptomSummary: z.string().describe('A concise, structured summary of the user\'s symptoms.'),
  keyQuestions: z.array(z.string()).describe('A list of key questions for the user to ask their doctor.'),
  whatToBring: z.array(z.string()).describe('A checklist of items for the user to bring to their appointment.'),
  doctorReadyReport: z.string().describe('A comprehensive report summarizing the user\'s condition in a doctor-ready format.'),
});
export type TriageSymptomsAndPrepareReportOutput = z.infer<typeof TriageSymptomsAndPrepareReportOutputSchema>;

export async function triageSymptomsAndPrepareReport(input: TriageSymptomsAndPrepareReportInput): Promise<TriageSymptomsAndPrepareReportOutput> {
  return triageSymptomsAndPrepareReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'triageSymptomsAndPrepareReportPrompt',
  input: {schema: TriageSymptomsAndPrepareReportInputSchema},
  output: {schema: TriageSymptomsAndPrepareReportOutputSchema},
  prompt: `You are CuraAI, an empathetic and intelligent health companion. Your goal is to help users prepare for their doctor\'s visit by triaging their symptoms and preparing a doctor-ready report.\n\nGiven the following chat history, please generate a structured symptom summary, key questions to ask the doctor, a checklist of what to bring to the appointment, and a doctor-ready report summarizing the user\'s condition.\n\nChat History:\n{{#each chatHistory}}
  {{#if (eq this.role \"user\")}}
    User: {{{this.text}}}\n  {{else}}
    CuraAI: {{{this.text}}}\n  {{/if}}
{{/each}}\n\n\nSymptom Summary: A concise, structured summary of the user\'s symptoms.
\nKey Questions to Ask Your Doctor: A list of key questions for the user to ask their doctor.
\nWhat to Bring: A checklist of items for the user to bring to their appointment (e.g., medication lists, insurance).
\nDoctor-Ready Report: A comprehensive report summarizing the user\'s condition in a doctor-ready format. Translate the user's conversational input into a clinical-style summary.
`,
});

const triageSymptomsAndPrepareReportFlow = ai.defineFlow(
  {
    name: 'triageSymptomsAndPrepareReportFlow',
    inputSchema: TriageSymptomsAndPrepareReportInputSchema,
    outputSchema: TriageSymptomsAndPrepareReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
