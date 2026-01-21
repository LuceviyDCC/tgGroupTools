import { useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryChips } from '@/components/CategoryChips';
import { GroupCard } from '@/components/GroupCard';
import { groups } from '@/data/groups';
import { openTelegram } from '@/services/tgLinking';
import { Group } from '@/types';

const normalize = (value: string) => value.toLowerCase();

const matchesQuery = (group: Group, query: string) => {
  const lowerQuery = normalize(query);
  const haystack = [
    group.name,
    group.description,
    group.category,
    group.tags.join(' '),
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(lowerQuery);
};

export default function GroupsScreen() {
  const listRef = useRef<FlatList<Group>>(null);
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(groups.map((group) => group.category)));
    return ['All', ...unique];
  }, []);

  const filteredGroups = useMemo(() => {
    return groups.filter((group) => {
      if (selectedCategory !== 'All' && group.category !== selectedCategory) {
        return false;
      }

      if (!query.trim()) {
        return true;
      }

      return matchesQuery(group, query.trim());
    });
  }, [query, selectedCategory]);

  useEffect(() => {
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [query, selectedCategory]);

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-white">
      <View className="px-4 pt-3 pb-2">
        <Text className="text-xs font-semibold text-slate-500 mb-1.5">Search groups</Text>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Keywords, tags, or description"
          placeholderTextColor="#94a3b8"
          className="bg-white rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900"
          autoCapitalize="none"
          autoCorrect={false}
          clearButtonMode="while-editing"
        />
      </View>
      <View className="h-11 overflow-hidden">
        <CategoryChips categories={categories} selected={selectedCategory} onSelect={setSelectedCategory} />
      </View>
      <FlatList
        ref={listRef}
        key={selectedCategory}
        data={filteredGroups}
        keyExtractor={(item) => item.id}
        contentContainerClassName="px-4 pt-2 pb-8"
        renderItem={({ item }) => <GroupCard group={item} onPress={(group) => openTelegram(group.link)} />}
        ListEmptyComponent={
          <View className="items-center mt-10">
            <Text className="text-base font-semibold text-slate-900">No matches</Text>
            <Text className="text-xs text-slate-500 mt-1.5">
              Try another keyword or category.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
