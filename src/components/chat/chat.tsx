'use client';

import { useAuth } from '@/contexts/auth-context';
import { useChat } from '@/hooks/use-chat';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChatMessages } from './chat-messages';
import { ChatInput } from './chat-input';
import { CuraLogo } from '../icons';

export function Chat() {
  const { user } = useAuth();
  const { messages, loading, sendMessage, generateReport } = useChat(user?.uid);

  return (
    <Card className="w-full max-w-3xl h-full max-h-[90vh] flex flex-col shadow-2xl">
      <CardHeader className="flex flex-row items-center gap-3">
        <CuraLogo className="h-8 w-8 text-primary" />
        <div>
          <CardTitle className="text-2xl font-bold text-foreground">CuraAI</CardTitle>
          <p className="text-sm text-muted-foreground">Your Intelligent Health Guide</p>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4 overflow-hidden p-0">
        <ChatMessages messages={messages} isLoading={loading} />
        <div className="px-4 pb-4">
            <ChatInput 
                onSend={sendMessage} 
                onGenerateReport={generateReport}
                isLoading={loading}
                messageCount={messages.length}
            />
        </div>
      </CardContent>
    </Card>
  );
}
