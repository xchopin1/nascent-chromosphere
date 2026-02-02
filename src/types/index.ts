export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  attachments?: Attachment[];
}

export interface Attachment {
  type: 'image' | 'file';
  url: string;
  alt?: string;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  summary?: string;
  metadata?: {
    model?: string;
    totalTokens?: number;
    tags?: string[];
  };
}

export interface AnalysisResult {
  sentiment: 'positive' | 'neutral' | 'negative';
  sentimentScore: number;
  topics: string[];
  keyTakeaways: string[];
  imageInsights?: string[];
  timelineEvents: TimelineEvent[];
}

export interface TimelineEvent {
  timestamp: string;
  label: string;
  description: string;
  importance: 'low' | 'medium' | 'high';
}

export interface ConversationHistory {
  conversations: Conversation[];
  overview: {
    totalConversations: number;
    topTopics: string[];
    sentimentTrend: number[];
  };
}
