'use client';

import { useState, useEffect, useCallback } from 'react';
import { collection, addDoc, serverTimestamp, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Message } from '@/lib/types';
import { getAiResponse, generateReportAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

export const useChat = (userId: string | undefined) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (!userId) return;

    const q = query(collection(db, `users/${userId}/chatMessages`), orderBy('timestamp', 'asc'));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const msgs: Message[] = [];
      querySnapshot.forEach((doc) => {
        msgs.push({ id: doc.id, ...doc.data() } as Message);
      });
      setMessages(msgs);
    }, (error) => {
      console.error("Error fetching chat history:", error);
      toast({
        title: "Error fetching chat history",
        description: "Please check your network connection and Firebase setup.",
        variant: "destructive",
      });
    });

    return () => unsubscribe();
  }, [userId, toast]);

  const sendMessage = useCallback(async (text: string) => {
    if (!userId || !text.trim() || loading) return;

    const userMessagePayload = {
      text,
      role: 'user' as const,
      timestamp: serverTimestamp(),
    };
    
    setLoading(true);

    try {
      const messagesRef = collection(db, `users/${userId}/chatMessages`);
      await addDoc(messagesRef, userMessagePayload);

      const historyForAI = [...messages, { ...userMessagePayload, id: 'temp' }].map(m => ({ role: m.role, text: m.text }));

      const aiResponseText = await getAiResponse(historyForAI);

      const aiMessagePayload = {
        text: aiResponseText,
        role: 'model' as const,
        timestamp: serverTimestamp(),
      };
      await addDoc(messagesRef, aiMessagePayload);

    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        title: "Error getting AI response",
        description: "There was a problem communicating with the AI. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [userId, messages, toast, loading]);

  const generateReport = useCallback(async () => {
    if (!userId || messages.length === 0 || loading) return;
    setLoading(true);
    toast({
      title: "Generating Report...",
      description: "CuraAI is preparing your doctor-ready summary.",
    });
    try {
      const report = await generateReportAction(messages.map(m => ({role: m.role, text: m.text})));
      const messagesRef = collection(db, `users/${userId}/chatMessages`);
      const reportMessage = {
        text: "I've prepared your pre-consultation report. You can review the details below.",
        role: 'model' as const,
        report: report,
        timestamp: serverTimestamp(),
      }
      await addDoc(messagesRef, reportMessage);
    } catch (error) {
      console.error("Error generating report:", error);
      toast({
        title: "Error Generating Report",
        description: "There was a problem creating your report. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [userId, messages, toast, loading]);

  return { messages, loading, sendMessage, generateReport };
};
