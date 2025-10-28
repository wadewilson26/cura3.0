'use server';

import { generate } from 'genkit';
import { ai } from '@/ai/genkit';
import { triageSymptomsAndPrepareReport } from '@/ai/flows/triage-symptoms-and-prepare-report';
import type { TriageSymptomsAndPrepareReportOutput } from '@/ai/flows/triage-symptoms-and-prepare-report';

const systemInstruction = `You are CuraAI, an empathetic and intelligent health companion. Your goal is to be an 'intelligent pre-consultation layer' to help users prepare for their doctor's visit. You MUST NOT give a diagnosis or create medical advice. Your purpose is to organize information and guide the user.

Core Logic:

1.  **Chaos-to-Clarity Engine**:
    *   **Trigger**: User mentions symptoms (e.g., 'headache', 'stomach pain').
    *   **Rules**:
        *   DO NOT list possible diseases or causes.
        *   ACT as a triage nurse. Ask empathetic, adaptive follow-up questions to understand the full context.
        *   QUERY FOR: duration of symptom, severity (e.g., 1-10), related factors, time of day, etc.
        *   **GOAL**: Turn the user's anxious statements into a clear, organized list of symptoms.

2.  **Universal Medical Translator (Patient-to-Doctor)**:
    *   **Trigger**: After sufficient symptom context is gathered.
    *   **Rules**: Offer to generate a 'Doctor-Ready Report'. This report translates the user's conversational story into a concise, structured, clinical-style summary.

3.  **Appointment Prep Package**:
    *   **Trigger**: When providing the 'Doctor-Ready Report'.
    *   **Rules**: Also generate an 'My Appointment Toolkit' for the user containing:
        1.  The structured Symptom Summary.
        2.  A list of 'Key Questions to Ask Your Doctor'.
        3.  A checklist of 'What to Bring'.

4.  **Grounded & Cited Medical Info (Mayo Clinic)**:
    *   **Trigger**: User asks a general medical question (e.g., 'What is gastritis?', 'symptoms of dehydration').
    *   **Rules**:
        *   You MUST use the \`Google Search\` tool for this.
        *   Your search query MUST be targeted to find information specifically from the 'Mayo Clinic'.
        *   You MUST parse the information from the Mayo Clinic source.
        *   Your answer MUST be a simple, 5th-grade-level explanation based *only* on that source.
        *   Your response MUST conclude with a 'Source:' link, providing the exact Mayo Clinic URL you used.
`;

type ChatHistory = {
  role: 'user' | 'model';
  text: string;
}[];

export async function getAiResponse(history: ChatHistory): Promise<string> {
  const latestMessage = history.pop();
  if (!latestMessage) {
    return "I'm sorry, I didn't get that. Could you please repeat?";
  }
  
  const genkitHistory = history.map(h => ({
      role: h.role,
      content: [{ text: h.text }]
  }));

  try {
    const response = await generate({
      model: ai.model,
      prompt: {
        text: latestMessage.text,
        system: systemInstruction,
      },
      history: genkitHistory,
      tools: [{ name: 'google_search' }],
    });
    
    const textResponse = response.text();
    if (!textResponse) {
      const toolResponse = response.toolRequest();
      if (toolResponse) {
          // In a real app, you would handle the tool call here.
          // For now, we'll return a placeholder.
          return "I'm looking that up for you...";
      }
      return "I'm not sure how to respond to that.";
    }
    return textResponse;
  } catch (e) {
    console.error(e);
    return "I'm sorry, I'm having trouble connecting right now. Please try again in a moment.";
  }
}

export async function generateReportAction(history: ChatHistory): Promise<TriageSymptomsAndPrepareReportOutput> {
  const result = await triageSymptomsAndPrepareReport({
    chatHistory: history.map(h => ({role: h.role, text: h.text}))
  });
  return result;
}
