# **App Name**: CuraAI: Your Health Guide

## Core Features:

- Anonymous Authentication: Enable users to start using the app immediately without a login process, using Firebase anonymous authentication for session management.
- Real-time Chat Interface: Provide a chat interface that displays messages in real time, differentiating between user and AI responses with distinct visual styles, and automatically scrolling to the latest message.
- Gemini API Integration: Connect the chat interface with the Gemini API to process user queries, retrieve relevant data, and generate responses.
- AI-Powered Triage Tool: Transform user symptoms into an organized list. Asks follow-up questions to understand the full context and create a detailed list of symptoms, functioning like a triage nurse.
- Medical Info Search Tool: Provide simple, easy-to-understand explanations for medical questions by using the Google Search tool to find information specifically from the Mayo Clinic and provide the source URL.
- Chat History Persistence: Store and retrieve chat history using Firestore, organizing messages into user-specific collections to maintain context and continuity.
- Doctor-Ready Report Generator: Translates conversational user input into concise, structured summaries. Offers to generate 'Doctor-Ready Report' which translates the user's statements into a structured, clinical-style summary (e.g., 'Chief Complaint').

## Style Guidelines:

- Primary color: Light teal (#9CD0D9) to evoke a sense of calm and health, subtly referencing the medical field without being overbearing. (#9CD0D9 is the hex code for HSL color (188, 39%, 74%)).
- Background color: Off-white (#F2F4F3), nearly the same hue as the primary, creating a clean, modern backdrop that complements the light scheme and prevents starkness (the hex code for HSL color (160, 12%, 95%)).
- Accent color: Pale blue (#7EB0C9), approximately 30 degrees to the 'left' of the primary hue, offering visual contrast and a muted yet professional touch (the hex code for HSL color (200, 26%, 64%)).
- Body and headline font: 'Inter' (sans-serif) for a modern, machined look; a neutral typeface to promote clarity in conveying information.
- Use simple, clear icons from a library like Material Icons to represent different symptoms, tools, and features within the app. Ensure icons are consistent in style and weight.
- Design a clean and intuitive chat interface, with clear separation between user and AI messages. Use a fixed bottom input field for easy access and a scrollable chat history for review.
- Implement subtle animations, such as a typing indicator for AI responses or smooth transitions between chat messages, to enhance user engagement without being distracting.