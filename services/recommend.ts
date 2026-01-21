import { groups } from '@/data/groups';
import { Group, RecommendationResult, RecommendedGroup } from '@/types';

const DEFAULT_TOP_N = 6;
const NAME_WEIGHT = 5;
const TAG_WEIGHT = 3;
const DESCRIPTION_WEIGHT = 2;
const CATEGORY_WEIGHT = 4;

const tokenize = (input: string): string[] => {
  const trimmed = input.trim().toLowerCase();
  if (!trimmed) {
    return [];
  }

  const tokens = trimmed
    .split(/[\s,.;:!?/\\(){}[\]|@#$%^&*+=~`"'-]+/g)
    .map((token) => token.trim())
    .filter(Boolean);

  const hasWhitespace = /\s/.test(trimmed);
  const hasCjk = /[\u4e00-\u9fff]/.test(trimmed);

  if (!hasWhitespace && hasCjk) {
    return Array.from(new Set([...tokens, ...trimmed.split('')].filter(Boolean)));
  }

  return Array.from(new Set(tokens));
};

const scoreGroup = (group: Group, tokens: string[], rawInput: string) => {
  const name = group.name.toLowerCase();
  const description = group.description.toLowerCase();
  const category = group.category.toLowerCase();
  const tags = group.tags.map((tag) => tag.toLowerCase());

  let score = 0;
  const matchedTokens = new Set<string>();
  const matchedTags = new Set<string>();
  let categoryMatch = false;

  tokens.forEach((token) => {
    if (!token) {
      return;
    }

    if (name.includes(token)) {
      score += NAME_WEIGHT;
      matchedTokens.add(token);
    }

    if (description.includes(token)) {
      score += DESCRIPTION_WEIGHT;
      matchedTokens.add(token);
    }

    tags.forEach((tag) => {
      if (tag.includes(token)) {
        score += TAG_WEIGHT;
        matchedTags.add(tag);
        matchedTokens.add(token);
      }
    });
  });

  if (rawInput && category && rawInput.includes(category)) {
    score += CATEGORY_WEIGHT;
    categoryMatch = true;
  }

  return { score, matchedTokens, matchedTags, categoryMatch };
};

const buildReason = (
  group: Group,
  matchedTokens: Set<string>,
  matchedTags: Set<string>,
  categoryMatch: boolean
) => {
  const parts: string[] = [];
  const tokenList = Array.from(matchedTokens).slice(0, 3);
  const tagList = Array.from(matchedTags).slice(0, 3);

  if (tokenList.length) {
    parts.push(`Matched keywords: ${tokenList.join(', ')}`);
  }

  if (tagList.length) {
    parts.push(`Tags hit: ${tagList.join(', ')}`);
  }

  if (categoryMatch) {
    parts.push(`Category: ${group.category}`);
  }

  if (!parts.length) {
    parts.push('Popular pick from the directory');
  }

  return parts.join(' · ');
};

export const recommendGroups = (input: string, topN: number = DEFAULT_TOP_N): RecommendationResult => {
  const rawInput = input.toLowerCase();
  const tokens = tokenize(rawInput);

  const scored = groups
    .map((group) => {
      const { score, matchedTokens, matchedTags, categoryMatch } = scoreGroup(group, tokens, rawInput);
      return {
        group,
        score,
        reason: buildReason(group, matchedTokens, matchedTags, categoryMatch),
      };
    })
    .filter(({ score }) => (tokens.length ? score > 0 : true))
    .sort((a, b) => b.score - a.score)
    .slice(0, topN);

  const recommendedGroups: RecommendedGroup[] = scored.map(({ group, reason }) => ({
    id: group.id,
    name: group.name,
    link: group.link,
    category: group.category,
    tags: group.tags,
    reason,
  }));

  return { recommendedGroups };
};
