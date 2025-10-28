'use server';

/**
 * @fileOverview An AI agent that answers general medical questions using information from the Mayo Clinic.
 *
 * - answerMedicalQuestion - A function that answers a medical question using the Mayo Clinic.
 * - AnswerMedicalQuestionInput - The input type for the answerMedicalQuestion function.
 * - AnswerMedicalQuestionOutput - The return type for the answerMedicalQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerMedicalQuestionInputSchema = z.object({
  question: z.string().describe('The medical question to answer.'),
});
export type AnswerMedicalQuestionInput = z.infer<typeof AnswerMedicalQuestionInputSchema>;

const AnswerMedicalQuestionOutputSchema = z.object({
  answer: z.string().describe('The answer to the medical question, based on Mayo Clinic information.'),
  sourceUrl: z.string().url().describe('The URL of the Mayo Clinic page used to answer the question.'),
});
export type AnswerMedicalQuestionOutput = z.infer<typeof AnswerMedicalQuestionOutputSchema>;

export async function answerMedicalQuestion(input: AnswerMedicalQuestionInput): Promise<AnswerMedicalQuestionOutput> {
  return answerMedicalQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerMedicalQuestionPrompt',
  input: {schema: AnswerMedicalQuestionInputSchema},
  output: {schema: AnswerMedicalQuestionOutputSchema},
  prompt: `You are CuraAI, an empathetic and intelligent health companion. Your goal is to answer general medical questions using information specifically from the Mayo Clinic.

  You MUST use the \`Google Search\` tool to find information from the Mayo Clinic to answer the user's question. Your search query MUST be targeted to find information specifically from the 'Mayo Clinic'.
  You MUST parse the information from the Mayo Clinic source.
  Your answer MUST be a simple, 5th-grade-level explanation based *only* on that source.
  Your response MUST conclude with a 'Source:' link, providing the exact Mayo Clinic URL you used.

  Question: {{{question}}}`, 
  tools: [{
    name: 'google_search'
  }]
});

const answerMedicalQuestionFlow = ai.defineFlow(
  {
    name: 'answerMedicalQuestionFlow',
    inputSchema: AnswerMedicalQuestionInputSchema,
    outputSchema: AnswerMedicalQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
