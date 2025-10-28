'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FileText, Loader2, SendHorizontal } from 'lucide-react';

interface ChatInputProps {
  onSend: (message: string) => void;
  onGenerateReport: () => void;
  isLoading: boolean;
  messageCount: number;
}

export function ChatInput({ onSend, onGenerateReport, isLoading, messageCount }: ChatInputProps) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSend(inputValue);
      setInputValue('');
    }
  };

  const canGenerateReport = messageCount >= 4;

  return (
    <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2">
      <Button 
        type="button" 
        variant="outline" 
        size="icon" 
        onClick={onGenerateReport}
        disabled={!canGenerateReport || isLoading}
        aria-label="Generate Report"
        title="Generate Doctor-Ready Report"
      >
        <FileText className="h-4 w-4" />
      </Button>
      <Input
        type="text"
        placeholder="Describe your symptoms or ask a question..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        disabled={isLoading}
        className="flex-1"
        autoComplete="off"
      />
      <Button type="submit" size="icon" disabled={isLoading || !inputValue.trim()}>
        {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <SendHorizontal className="h-4 w-4" />}
        <span className="sr-only">Send</span>
      </Button>
    </form>
  );
}
