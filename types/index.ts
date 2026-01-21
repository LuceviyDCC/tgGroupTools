export type Group = {
  id: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  link: string;
  memberCount?: number;
  language?: string;
};

export type RecommendedGroup = {
  id: string;
  name: string;
  link: string;
  category: string;
  tags: string[];
  reason: string;
};

export type RecommendationResult = {
  recommendedGroups: RecommendedGroup[];
};

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: number;
  recommendedGroups?: RecommendedGroup[];
  isTyping?: boolean;
};
