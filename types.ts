export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
}

export enum Tab {
  DASHBOARD = 'DASHBOARD',
  CHAT = 'CHAT',
  REGISTRATION = 'REGISTRATION',
  FINANCE = 'FINANCE'
}

export interface Metric {
  label: string;
  value: string;
  change?: string;
  trend: 'up' | 'down' | 'neutral';
  iconName: string;
}