import { ActivityIndicator, Image, Text, View } from 'react-native';
import { ChatMessage } from '@/types';

type Props = {
  message: ChatMessage;
};

export const ChatMessageBubble = ({ message }: Props) => {
  const isUser = message.role === 'user';
  return (
    <View className={isUser ? 'px-4 mt-4 items-end' : 'px-4 mt-4 items-start'}>
      <View className={isUser ? 'flex-row justify-end' : 'flex-row items-start'}>
        {!isUser ? (
          <View className="w-8 h-8 rounded-full overflow-hidden mr-2 border border-slate-200 bg-white">
            <Image
              source={require('@/assets/images/chat-button.png')}
              className="w-full h-full"
              resizeMode="cover"
            />
          </View>
        ) : null}
        <View className={isUser ? 'items-end' : 'items-start'}>
          {!isUser ? (
            <Text className="text-[11px] font-semibold text-slate-500 ml-1 mb-1">Assistant</Text>
          ) : null}
          <View
            className={[
              'max-w-[84%] px-4 py-3 rounded-2xl',
              isUser
                ? 'bg-emerald-700 rounded-tr-sm'
                : 'bg-white border border-slate-200 shadow-sm rounded-tl-sm',
            ].join(' ')}>
            {message.isTyping ? (
              <View className="flex-row items-center">
                <ActivityIndicator size="small" color={isUser ? '#ffffff' : '#334155'} />
                <Text
                  className={[
                    'text-sm leading-5 ml-2',
                    isUser ? 'text-white' : 'text-slate-700',
                  ].join(' ')}>
                  Thinking...
                </Text>
              </View>
            ) : (
              <Text className={isUser ? 'text-sm leading-5 text-white' : 'text-sm leading-5 text-slate-800'}>
                {message.content}
              </Text>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};
