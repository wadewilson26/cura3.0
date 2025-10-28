import { cn } from '@/lib/utils';
import type { Message } from '@/lib/types';
import { CuraLogo } from '../icons';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { User } from 'lucide-react';
import { ReportView } from './report-view';

interface MessageBubbleProps {
  message?: Message;
  isLoading?: boolean;
}

export function MessageBubble({ message, isLoading }: MessageBubbleProps) {
  if (isLoading) {
    return (
      <div className="flex items-end space-x-3">
        <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-secondary">
                <CuraLogo className="h-5 w-5 text-muted-foreground" />
            </AvatarFallback>
        </Avatar>
        <div className="p-3 rounded-lg bg-secondary">
          <div className="flex items-center space-x-1">
            <span className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse delay-0"></span>
            <span className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse delay-150"></span>
            <span className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse delay-300"></span>
          </div>
        </div>
      </div>
    );
  }

  if (!message) return null;

  const isUser = message.role === 'user';

  return (
    <div className={cn('flex items-end space-x-3', isUser && 'justify-end')}>
      {!isUser && (
        <Avatar className="h-8 w-8">
             <AvatarFallback className="bg-secondary">
                <CuraLogo className="h-5 w-5 text-muted-foreground" />
            </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          'max-w-md p-3 rounded-lg break-words',
          isUser
            ? 'bg-primary text-primary-foreground'
            : 'bg-secondary text-secondary-foreground'
        )}
      >
        <p className="whitespace-pre-wrap">{message.text}</p>
        {message.report && <ReportView report={message.report} />}
      </div>
      {isUser && (
        <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary/80 text-primary-foreground">
                <User className="h-5 w-5" />
            </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
