import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../hooks/useChat';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Trash2, Bot, User, Copy, Check } from 'lucide-react';

interface ChatInterfaceProps {
  onQuerySent: () => void;
}

function MessageContent({ content }: { content: string }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Parse markdown-like content
  const renderContent = (text: string) => {
    const parts = text.split(/(```[\s\S]*?```)/g);
    return parts.map((part, i) => {
      if (part.startsWith('```')) {
        const lines = part.split('\n');
        const lang = lines[0].replace('```', '').trim();
        const code = lines.slice(1, -1).join('\n');
        return (
          <div key={i} className="relative my-3 rounded-md overflow-hidden" style={{ background: 'oklch(0.07 0 0)' }}>
            <div className="flex items-center justify-between px-3 py-1.5" style={{ background: 'oklch(0.13 0.02 200)', borderBottom: '1px solid oklch(0.20 0.03 200)' }}>
              <span className="font-mono-tech text-xs" style={{ color: 'oklch(0.72 0.22 145)' }}>{lang || 'code'}</span>
              <button
                onClick={() => copyToClipboard(code)}
                className="flex items-center gap-1 text-xs transition-colors font-mono-tech"
                style={{ color: copied ? 'oklch(0.72 0.22 145)' : 'oklch(0.45 0.04 200)' }}
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <pre className="p-3 overflow-x-auto text-xs font-mono-tech leading-relaxed" style={{ color: 'oklch(0.85 0.05 195)' }}>
              <code>{code}</code>
            </pre>
          </div>
        );
      }

      // Process inline formatting
      const lines = part.split('\n');
      return (
        <div key={i}>
          {lines.map((line, j) => {
            if (!line) return <br key={j} />;

            // Bold text **text**
            const boldProcessed = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            // Inline code `code`
            const codeProcessed = boldProcessed.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');

            return (
              <p
                key={j}
                className="leading-relaxed"
                dangerouslySetInnerHTML={{ __html: codeProcessed }}
              />
            );
          })}
        </div>
      );
    });
  };

  return <div className="text-sm space-y-1">{renderContent(content)}</div>;
}

export default function ChatInterface({ onQuerySent }: ChatInterfaceProps) {
  const { messages, isTyping, sendMessage, clearChat } = useChat(onQuerySent);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (input.trim() && !isTyping) {
      sendMessage(input);
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b"
        style={{ borderColor: 'oklch(0.20 0.03 200)', background: 'oklch(0.10 0.01 200)' }}
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'oklch(0.72 0.22 145)' }} />
          <span className="font-orbitron text-sm font-bold" style={{ color: 'oklch(0.78 0.18 195)' }}>
            LEOAI CHAT
          </span>
          <span className="font-mono-tech text-xs" style={{ color: 'oklch(0.40 0.04 200)' }}>
            — AI Assistant
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={clearChat}
          className="h-7 w-7 transition-colors"
          style={{ color: 'oklch(0.45 0.04 200)' }}
          title="Clear chat"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4"
        style={{ background: 'oklch(0.09 0 0)' }}
      >
        {messages.map(message => (
          <div
            key={message.id}
            className={`flex gap-3 fade-in-up ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            {/* Avatar */}
            <div
              className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border"
              style={message.role === 'ai' ? {
                background: 'oklch(0.13 0.03 195)',
                borderColor: 'oklch(0.78 0.18 195)',
                boxShadow: '0 0 8px oklch(0.78 0.18 195 / 0.3)',
              } : {
                background: 'oklch(0.13 0.03 145)',
                borderColor: 'oklch(0.72 0.22 145)',
                boxShadow: '0 0 8px oklch(0.72 0.22 145 / 0.3)',
              }}
            >
              {message.role === 'ai'
                ? <Bot className="w-4 h-4" style={{ color: 'oklch(0.78 0.18 195)' }} />
                : <User className="w-4 h-4" style={{ color: 'oklch(0.72 0.22 145)' }} />
              }
            </div>

            {/* Bubble */}
            <div
              className={`max-w-[80%] rounded-lg px-4 py-3 border ${message.role === 'user' ? 'rounded-tr-sm' : 'rounded-tl-sm'}`}
              style={message.role === 'ai' ? {
                background: 'oklch(0.12 0.01 200)',
                borderColor: 'oklch(0.22 0.04 195)',
                color: 'oklch(0.85 0.03 200)',
              } : {
                background: 'oklch(0.13 0.03 145 / 0.5)',
                borderColor: 'oklch(0.72 0.22 145 / 0.4)',
                color: 'oklch(0.90 0.03 200)',
              }}
            >
              <MessageContent content={message.content} />
              <p className="text-right mt-1 font-mono-tech" style={{ fontSize: '10px', color: 'oklch(0.35 0.03 200)' }}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex gap-3 fade-in-up">
            <div
              className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border"
              style={{
                background: 'oklch(0.13 0.03 195)',
                borderColor: 'oklch(0.78 0.18 195)',
                boxShadow: '0 0 8px oklch(0.78 0.18 195 / 0.3)',
              }}
            >
              <Bot className="w-4 h-4" style={{ color: 'oklch(0.78 0.18 195)' }} />
            </div>
            <div
              className="rounded-lg rounded-tl-sm px-4 py-3 border flex items-center gap-1"
              style={{
                background: 'oklch(0.12 0.01 200)',
                borderColor: 'oklch(0.22 0.04 195)',
              }}
            >
              {[0, 1, 2].map(i => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full animate-bounce"
                  style={{
                    backgroundColor: 'oklch(0.78 0.18 195)',
                    animationDelay: `${i * 0.15}s`,
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div
        className="p-4 border-t"
        style={{ borderColor: 'oklch(0.20 0.03 200)', background: 'oklch(0.10 0.01 200)' }}
      >
        <div className="flex gap-2 items-end">
          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask LEOAI anything... (Enter to send, Shift+Enter for new line)"
              rows={1}
              className="w-full resize-none rounded-lg px-4 py-3 text-sm font-mono-tech border outline-none transition-all duration-200"
              style={{
                background: 'oklch(0.13 0.01 200)',
                borderColor: input ? 'oklch(0.78 0.18 195 / 0.6)' : 'oklch(0.22 0.03 200)',
                color: 'oklch(0.88 0.03 200)',
                minHeight: '44px',
                maxHeight: '120px',
                boxShadow: input ? '0 0 8px oklch(0.78 0.18 195 / 0.2)' : 'none',
              }}
              onInput={e => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                target.style.height = Math.min(target.scrollHeight, 120) + 'px';
              }}
            />
          </div>
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="h-11 w-11 flex-shrink-0 rounded-lg transition-all duration-200"
            style={{
              background: input.trim() && !isTyping ? 'oklch(0.78 0.18 195)' : 'oklch(0.20 0.03 200)',
              color: input.trim() && !isTyping ? 'oklch(0.08 0 0)' : 'oklch(0.40 0.04 200)',
              boxShadow: input.trim() && !isTyping ? '0 0 12px oklch(0.78 0.18 195 / 0.4)' : 'none',
            }}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <p className="mt-2 text-center font-mono-tech" style={{ fontSize: '10px', color: 'oklch(0.30 0.02 200)' }}>
          LEOAI uses local AI simulation • No external API calls
        </p>
      </div>

      <style>{`
        .inline-code {
          background: oklch(0.15 0.03 195 / 0.5);
          color: oklch(0.78 0.18 195);
          padding: 1px 5px;
          border-radius: 3px;
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.85em;
        }
      `}</style>
    </div>
  );
}
