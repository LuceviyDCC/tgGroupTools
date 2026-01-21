import { Pressable, PressableStateCallbackType, Text, View } from 'react-native';
import { clsx } from 'clsx';
import { Group } from '@/types';

type Props = {
  group: Group;
  onPress: (group: Group) => void;
};

export const GroupCard = ({ group, onPress }: Props) => {
  return (
    <Pressable
      onPress={() => onPress(group)}
      className={clsx('bg-white rounded-xl p-4 mb-3 shadow-sm')}
      style={({ pressed }: PressableStateCallbackType) => (pressed ? { opacity: 0.85 } : null)}>
      <View className="flex-row items-center justify-between">
        <Text className="text-base font-semibold text-slate-900 flex-1">
          {group.name}
        </Text>
        <Text className="text-xs font-semibold text-blue-700 ml-2">{group.category}</Text>
      </View>
      <Text className="mt-1.5 text-slate-600 text-[13px] leading-5">{group.description}</Text>
      <View className="flex-row flex-wrap mt-2">
        {group.tags.map((tag) => (
          <View
            key={`${group.id}-${tag}`}
            className="bg-slate-200 px-2 py-1 rounded-full mr-1.5 mb-1.5">
            <Text className="text-[11px] text-slate-700 font-medium">{tag}</Text>
          </View>
        ))}
      </View>
      {group.memberCount ? (
        <Text className="mt-2 text-[11px] text-slate-500">{group.memberCount.toLocaleString()} members</Text>
      ) : null}
    </Pressable>
  );
};
