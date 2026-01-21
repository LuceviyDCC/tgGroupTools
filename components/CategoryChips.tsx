import { ScrollView, Text, Pressable, PressableStateCallbackType, View } from 'react-native';
import { clsx } from 'clsx';

type Props = {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
};

export const CategoryChips = ({ categories, selected, onSelect }: Props) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="h-full"
      contentContainerClassName="px-4 h-full items-center">
      {categories.map((category) => {
        const isActive = category === selected;
        return (
          <Pressable
            key={category}
            onPress={() => onSelect(category)}
            className={clsx(
              'border border-indigo-200 rounded-full px-4 py-1.5 bg-white mr-2 min-h-[30px] justify-center',
              isActive && 'bg-blue-100 border-blue-200'
            )}
            style={({ pressed }: PressableStateCallbackType) => (pressed ? { opacity: 0.85 } : null)}>
            <Text
              className={clsx(
                'text-xs font-semibold',
                isActive ? 'text-blue-700' : 'text-slate-800'
              )}>
              {category}
            </Text>
          </Pressable>
        );
      })}
      <View className="w-2" />
    </ScrollView>
  );
};
