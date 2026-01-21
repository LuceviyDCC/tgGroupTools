import { clsx } from 'clsx';
import { useCallback, useRef, useState } from 'react';
import {
  FlatList,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ChatMessageBubble } from '@/components/ChatMessageBubble';
import { RecommendedGroupList } from '@/components/RecommendedGroupList';
import { getAIRecommendations } from '@/services/ai';
import { openTelegram } from '@/services/tgLinking';
import { ChatMessage } from '@/types';

const createId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;

export default function ChatScreen() {
  const listRef = useRef<FlatList<ChatMessage>>(null);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: createId(),
      role: 'assistant',
      content: 'Tell me what kind of Telegram groups you want (topic, language, location, people).',
      createdAt: Date.now(),
    },
  ]);

  const scrollToBottom = useCallback(() => {
    listRef.current?.scrollToEnd({ animated: true });
  }, []);

  const handleSend = useCallback(async () => {
    const trimmed = input.trim();
    if (!trimmed || isSending) {
      return;
    }

    const userMessage: ChatMessage = {
      id: createId(),
      role: 'user',
      content: trimmed,
      createdAt: Date.now(),
    };

    const typingMessage: ChatMessage = {
      id: createId(),
      role: 'assistant',
      content: '',
      createdAt: Date.now(),
      isTyping: true,
    };

    setMessages((prev) => [...prev, userMessage, typingMessage]);
    setInput('');
    setIsSending(true);

    try {
      const result = await getAIRecommendations(trimmed);
      const reply: ChatMessage = {
        id: typingMessage.id,
        role: 'assistant',
        content: result.recommendedGroups.length
          ? 'Here are some groups that match your request. Tap to open.'
          : 'I could not find a strong match yet. Try another topic or add more details.',
        createdAt: Date.now(),
        recommendedGroups: result.recommendedGroups,
      };

      setMessages((prev) => prev.map((msg) => (msg.id === typingMessage.id ? reply : msg)));
    } catch (error) {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === typingMessage.id
            ? {
                ...msg,
                isTyping: false,
                content: 'Something went wrong. Please try again.',
              }
            : msg
        )
      );
    } finally {
      setIsSending(false);
    }
  }, [input, isSending]);

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-white">
      <ImageBackground
        source={require('@/assets/images/chat-bg.png')}
        resizeMode="cover"
        className="flex-1">
        <View className="absolute inset-0" style={{ backgroundColor: 'rgba(255,255,255,0.92)' }} />
        <KeyboardAvoidingView
          className="flex-1"
          behavior={Platform.select({ ios: 'padding', android: undefined })}>
          <FlatList
            ref={listRef}
            data={messages}
            keyExtractor={(item) => item.id}
            contentContainerClassName="pt-4 pb-28"
            ListHeaderComponent={
              <View className="px-4 pb-2">
                <View className="bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm">
                  <View className="flex-row items-center">
                    <View className="w-9 h-9 rounded-full overflow-hidden border border-slate-200 mr-3">
                      <Image
                        source={require('@/assets/images/chat-button.png')}
                        className="w-full h-full"
                        resizeMode="cover"
                      />
                    </View>
                    <View className="flex-1">
                      <Text className="text-xs font-semibold text-slate-500">
                        Telegram Group Assistant
                      </Text>
                      <Text className="text-base font-semibold text-slate-900 mt-1">
                        Ask for groups by topic or city.
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            }
            onContentSizeChange={scrollToBottom}
            onLayout={scrollToBottom}
            renderItem={({ item }) => (
              <View>
                <ChatMessageBubble message={item} />
                {item.recommendedGroups?.length ? (
                  <RecommendedGroupList groups={item.recommendedGroups} onPress={openTelegram} />
                ) : null}
              </View>
            )}
          />
          <View className="px-4 py-3 border-t border-slate-200 bg-white/90">
            <View className="flex-row items-center bg-white border border-slate-200 rounded-2xl px-3 py-2 shadow-sm">
              <View className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 mr-2">
                <Image
                  source={require('@/assets/images/chat-button.png')}
                  className="w-full h-full"
                  resizeMode="cover"
                />
              </View>
              <TextInput
                value={input}
                onChangeText={setInput}
                placeholder="Ask for a topic, language, or city"
                placeholderTextColor="#94a3b8"
                className="flex-1 min-h-[40px] max-h-[120px] text-sm text-slate-900"
                multiline
              />
              <TouchableOpacity
                onPress={handleSend}
                disabled={!input.trim() || isSending}
                className={clsx(
                  'rounded-xl ml-2 overflow-hidden',
                  (!input.trim() || isSending) && 'opacity-50'
                )}
              >
                <Text className="text-black font-semibold text-sm">{isSending ? '...' : 'Send'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </ImageBackground>
    </SafeAreaView>
  );
}
