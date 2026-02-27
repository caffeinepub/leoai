import { useState, useCallback } from 'react';
import { generateAIResponse } from '../utils/aiSimulator';

export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

export function useChat(onQuerySent?: () => void) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'ai',
      content: `👋 **Welcome to LEOAI!**\n\nI'm your advanced AI assistant. I can help you with:\n- 💻 Code generation (Python, JS, React, HTML, CSS...)\n- 🔢 Mathematics & calculations\n- 💡 App ideas & architecture\n- 🔍 General knowledge & search\n\nType your question below and press **Enter** or click **Send** to get started!`,
      timestamp: new Date(),
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);
    onQuerySent?.();

    // Simulate AI thinking delay
    await new Promise(resolve => setTimeout(resolve, 600 + Math.random() * 800));

    const aiResponse = generateAIResponse(content);
    const aiMessage: ChatMessage = {
      id: `ai-${Date.now()}`,
      role: 'ai',
      content: aiResponse,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, aiMessage]);
    setIsTyping(false);
  }, [onQuerySent]);

  const clearChat = useCallback(() => {
    setMessages([{
      id: 'welcome-reset',
      role: 'ai',
      content: `🔄 **Chat cleared.** Ready for new queries!\n\nHow can I assist you today?`,
      timestamp: new Date(),
    }]);
  }, []);

  return { messages, isTyping, sendMessage, clearChat };
}
