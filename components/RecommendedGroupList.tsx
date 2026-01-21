import { Pressable, PressableStateCallbackType, Text, View } from 'react-native';
import { clsx } from 'clsx';
import { RecommendedGroup } from '@/types';

type Props = {
  groups: RecommendedGroup[];
  onPress: (link: string) => void;
};

export const RecommendedGroupList = ({ groups, onPress }: Props) => {
  return (
    <View className="px-4 mt-3">
      {groups.map((group) => (
        <Pressable
          key={group.id}
          onPress={() => onPress(group.link)}
          className={clsx('bg-white rounded-xl p-3 border border-slate-200 mb-2.5')}
          style={({ pressed }: PressableStateCallbackType) => (pressed ? { opacity: 0.9 } : null)}>
          <View className="flex-row justify-between">
            <Text className="text-sm font-semibold text-slate-900 flex-1">{group.name}</Text>
            <Text className="text-[11px] font-semibold text-blue-700 ml-2">{group.category}</Text>
          </View>
          <Text className="mt-1.5 text-slate-600 text-xs leading-4">{group.reason}</Text>
          <View className="flex-row flex-wrap mt-2">
            {group.tags.slice(0, 4).map((tag) => (
              <View key={`${group.id}-${tag}`} className="bg-slate-100 px-1.5 py-0.5 rounded-full mr-1.5 mb-1.5">
                <Text className="text-[10px] text-slate-600">{tag}</Text>
              </View>
            ))}
          </View>
        </Pressable>
      ))}
    </View>
  );
};
