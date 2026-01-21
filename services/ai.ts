import { RecommendationResult } from '@/types';
import { recommendGroups } from '@/services/recommend';

const AI_ENDPOINT = process.env.EXPO_PUBLIC_AI_ENDPOINT;
const AI_API_KEY = process.env.EXPO_PUBLIC_AI_API_KEY;

export const getAIRecommendations = async (message: string): Promise<RecommendationResult> => {
  if (!AI_ENDPOINT) {
    return recommendGroups(message);
  }

  const response = await fetch(AI_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(AI_API_KEY ? { Authorization: `Bearer ${AI_API_KEY}` } : {}),
    },
    body: JSON.stringify({ message }),
  });

  if (!response.ok) {
    throw new Error(`AI request failed: ${response.status}`);
  }

  const data = (await response.json()) as RecommendationResult;
  return data;
};
