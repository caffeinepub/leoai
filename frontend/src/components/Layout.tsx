import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useQueryStats } from '../hooks/useQueryStats';
import ChatInterface from './ChatInterface';
import DescriptionPanel from './DescriptionPanel';
import AccountManager from './AccountManager';
import { Button } from '@/components/ui/button';
import {
  MessageSquare,
  Lightbulb,
  User,
  Menu,
  X,
  ChevronRight,
  Cpu,
  Code2,
  Calculator,
  Search,
} from 'lucide-react';

type ActiveView = 'chat' | 'description' | 'account';

export default function Layout() {
  const { username, logout } = useAuth();
  const { queryCount, incrementQuery, sessionStart, sessionDuration } = useQueryStats();
  const [activeView, setActiveView] = useState<ActiveView>('chat');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems: { id: ActiveView; label: string; icon: React.ElementType; color: string }[] = [
    { id: 'chat', label: 'AI CHAT', icon: MessageSquare, color: 'oklch(0.78 0.18 195)' },
    { id: 'description', label: 'IDEAS', icon: Lightbulb, color: 'oklch(0.72 0.22 145)' },
    { id: 'account', label: 'ACCOUNT', icon: User, color: 'oklch(0.65 0.2 280)' },
  ];

  const capabilities = [
    { icon: Code2, label: 'Code Gen', color: 'oklch(0.78 0.18 195)' },
    { icon: Calculator, label: 'Math', color: 'oklch(0.72 0.22 145)' },
    { icon: Search, label: 'Search', color: 'oklch(0.65 0.2 280)' },
    { icon: Cpu, label: 'AI Logic', color: 'oklch(0.75 0.18 60)' },
  ];

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'oklch(0.08 0 0)' }}>
      {/* Sidebar */}
      <aside
        className={`flex-shrink-0 flex flex-col border-r transition-all duration-300 ${sidebarOpen ? 'w-56' : 'w-14'}`}
        style={{
          background: 'oklch(0.10 0.005 200)',
          borderColor: 'oklch(0.18 0.03 200)',
        }}
      >
        {/* Sidebar Header */}
        <div
          className="flex items-center justify-between px-3 py-4 border-b"
          style={{ borderColor: 'oklch(0.18 0.03 200)' }}
        >
          {sidebarOpen && (
            <div className="flex items-center gap-2 overflow-hidden">
              <img
                src="/assets/generated/leoai-logo.dim_400x120.png"
                alt="LEOAI"
                className="h-7 object-contain"
                onError={e => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              <span
                className="font-orbitron font-black text-lg tracking-widest"
                style={{
                  color: 'oklch(0.78 0.18 195)',
                  textShadow: '0 0 10px oklch(0.78 0.18 195 / 0.6)',
                }}
              >
                LEOAI
              </span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="h-8 w-8 flex-shrink-0"
            style={{ color: 'oklch(0.55 0.05 200)' }}
          >
            {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </Button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 p-2 space-y-1">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${!sidebarOpen ? 'justify-center' : ''}`}
              style={{
                background: activeView === item.id
                  ? `${item.color.replace(')', ' / 0.15)').replace('oklch(', 'oklch(')}`
                  : 'transparent',
                borderLeft: activeView === item.id ? `2px solid ${item.color}` : '2px solid transparent',
                color: activeView === item.id ? item.color : 'oklch(0.50 0.04 200)',
              }}
              title={!sidebarOpen ? item.label : undefined}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {sidebarOpen && (
                <span className="font-orbitron text-xs font-bold tracking-wider">{item.label}</span>
              )}
              {sidebarOpen && activeView === item.id && (
                <ChevronRight className="w-3 h-3 ml-auto" />
              )}
            </button>
          ))}
        </nav>

        {/* Capabilities (only when expanded) */}
        {sidebarOpen && (
          <div className="p-3 border-t" style={{ borderColor: 'oklch(0.18 0.03 200)' }}>
            <p className="font-mono-tech text-xs mb-2 tracking-widest" style={{ color: 'oklch(0.35 0.03 200)' }}>
              CAPABILITIES
            </p>
            <div className="grid grid-cols-2 gap-1">
              {capabilities.map((cap, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1.5 px-2 py-1.5 rounded"
                  style={{ background: 'oklch(0.13 0.01 200)' }}
                >
                  <cap.icon className="w-3 h-3" style={{ color: cap.color }} />
                  <span className="font-mono-tech text-xs" style={{ color: 'oklch(0.45 0.04 200)' }}>
                    {cap.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* User info at bottom */}
        <div
          className="p-3 border-t"
          style={{ borderColor: 'oklch(0.18 0.03 200)' }}
        >
          {sidebarOpen ? (
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'oklch(0.15 0.04 195)',
                  border: '1px solid oklch(0.78 0.18 195 / 0.5)',
                }}
              >
                <User className="w-3.5 h-3.5" style={{ color: 'oklch(0.78 0.18 195)' }} />
              </div>
              <div className="overflow-hidden flex-1">
                <p className="font-mono-tech text-xs truncate" style={{ color: 'oklch(0.70 0.05 200)' }}>
                  {username}
                </p>
                <p className="font-mono-tech" style={{ fontSize: '10px', color: 'oklch(0.40 0.03 200)' }}>
                  {queryCount} queries
                </p>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center"
                style={{
                  background: 'oklch(0.15 0.04 195)',
                  border: '1px solid oklch(0.78 0.18 195 / 0.5)',
                }}
              >
                <User className="w-3.5 h-3.5" style={{ color: 'oklch(0.78 0.18 195)' }} />
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header
          className="flex items-center justify-between px-6 py-3 border-b flex-shrink-0"
          style={{
            background: 'oklch(0.10 0.005 200)',
            borderColor: 'oklch(0.18 0.03 200)',
          }}
        >
          <div className="flex items-center gap-3">
            <span
              className="font-orbitron font-black text-xl tracking-widest"
              style={{
                color: 'oklch(0.78 0.18 195)',
                textShadow: '0 0 15px oklch(0.78 0.18 195 / 0.5)',
              }}
            >
              LEOAI
            </span>
            <span
              className="hidden sm:block font-mono-tech text-xs px-2 py-0.5 rounded border"
              style={{
                color: 'oklch(0.72 0.22 145)',
                borderColor: 'oklch(0.72 0.22 145 / 0.4)',
                background: 'oklch(0.72 0.22 145 / 0.08)',
              }}
            >
              v2.0 SECURE
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: 'oklch(0.72 0.22 145)' }} />
                <span className="font-mono-tech text-xs" style={{ color: 'oklch(0.50 0.05 200)' }}>
                  AI ONLINE
                </span>
              </div>
              <span className="font-mono-tech text-xs" style={{ color: 'oklch(0.40 0.04 200)' }}>
                {queryCount} queries
              </span>
            </div>
            <button
              onClick={logout}
              className="font-mono-tech text-xs px-3 py-1.5 rounded border transition-all duration-200 hover:opacity-80"
              style={{
                borderColor: 'oklch(0.62 0.22 25 / 0.4)',
                color: 'oklch(0.70 0.12 25)',
                background: 'oklch(0.62 0.22 25 / 0.08)',
              }}
            >
              LOGOUT
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-hidden">
          {activeView === 'chat' && (
            <div className="h-full">
              <ChatInterface onQuerySent={incrementQuery} />
            </div>
          )}
          {activeView === 'description' && (
            <div className="h-full">
              <DescriptionPanel />
            </div>
          )}
          {activeView === 'account' && (
            <div className="h-full overflow-y-auto">
              <AccountManager
                queryCount={queryCount}
                sessionStart={sessionStart}
                sessionDuration={sessionDuration}
              />
            </div>
          )}
        </main>

        {/* Footer */}
        <footer
          className="px-6 py-2 border-t flex items-center justify-between flex-shrink-0"
          style={{
            background: 'oklch(0.09 0 0)',
            borderColor: 'oklch(0.15 0.02 200)',
          }}
        >
          <p className="font-mono-tech text-xs" style={{ color: 'oklch(0.28 0.02 200)' }}>
            © {new Date().getFullYear()} LEOAI — All rights reserved
          </p>
          <p className="font-mono-tech text-xs" style={{ color: 'oklch(0.28 0.02 200)' }}>
            Built with{' '}
            <span style={{ color: 'oklch(0.62 0.22 25)' }}>♥</span>
            {' '}using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'leoai')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:opacity-80"
              style={{ color: 'oklch(0.78 0.18 195)' }}
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
