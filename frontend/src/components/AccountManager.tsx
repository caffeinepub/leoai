import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { User, LogOut, Activity, Clock, MessageSquare, Shield, Calendar } from 'lucide-react';

interface AccountManagerProps {
  queryCount: number;
  sessionStart: Date;
  sessionDuration: () => string;
}

export default function AccountManager({ queryCount, sessionStart, sessionDuration }: AccountManagerProps) {
  const { username, logout } = useAuth();

  const stats = [
    { icon: MessageSquare, label: 'Queries Sent', value: queryCount.toString(), color: 'oklch(0.78 0.18 195)' },
    { icon: Clock, label: 'Session Duration', value: sessionDuration(), color: 'oklch(0.72 0.22 145)' },
    { icon: Calendar, label: 'Session Started', value: sessionStart.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), color: 'oklch(0.65 0.2 280)' },
    { icon: Activity, label: 'System Status', value: 'ONLINE', color: 'oklch(0.72 0.22 145)' },
  ];

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Header */}
      <div
        className="px-4 py-3 border-b"
        style={{ borderColor: 'oklch(0.20 0.03 200)', background: 'oklch(0.10 0.01 200)' }}
      >
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4" style={{ color: 'oklch(0.78 0.18 195)' }} />
          <span className="font-orbitron text-sm font-bold" style={{ color: 'oklch(0.78 0.18 195)' }}>
            ACCOUNT MANAGER
          </span>
        </div>
      </div>

      <div className="flex-1 p-4 space-y-4" style={{ background: 'oklch(0.09 0 0)' }}>
        {/* Profile Card */}
        <div
          className="rounded-lg p-4 border"
          style={{
            background: 'oklch(0.12 0.02 195 / 0.5)',
            borderColor: 'oklch(0.78 0.18 195 / 0.4)',
            boxShadow: '0 0 15px oklch(0.78 0.18 195 / 0.1)',
          }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center border-2"
              style={{
                background: 'oklch(0.15 0.04 195)',
                borderColor: 'oklch(0.78 0.18 195)',
                boxShadow: '0 0 12px oklch(0.78 0.18 195 / 0.4)',
              }}
            >
              <User className="w-6 h-6" style={{ color: 'oklch(0.78 0.18 195)' }} />
            </div>
            <div>
              <p className="font-orbitron font-bold text-sm" style={{ color: 'oklch(0.78 0.18 195)' }}>
                {username}
              </p>
              <p className="font-mono-tech text-xs" style={{ color: 'oklch(0.55 0.05 200)' }}>
                SYSTEM ADMINISTRATOR
              </p>
            </div>
          </div>

          <div
            className="flex items-center gap-2 px-3 py-2 rounded border"
            style={{
              background: 'oklch(0.72 0.22 145 / 0.1)',
              borderColor: 'oklch(0.72 0.22 145 / 0.3)',
            }}
          >
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'oklch(0.72 0.22 145)' }} />
            <span className="font-mono-tech text-xs" style={{ color: 'oklch(0.72 0.22 145)' }}>
              AUTHENTICATED SESSION ACTIVE
            </span>
          </div>
        </div>

        {/* Stats Grid */}
        <div>
          <p className="font-mono-tech text-xs mb-3 tracking-widest" style={{ color: 'oklch(0.45 0.04 200)' }}>
            SESSION STATISTICS
          </p>
          <div className="grid grid-cols-2 gap-2">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="rounded-lg p-3 border"
                style={{
                  background: 'oklch(0.11 0.01 200)',
                  borderColor: 'oklch(0.20 0.03 200)',
                }}
              >
                <stat.icon className="w-4 h-4 mb-2" style={{ color: stat.color }} />
                <p className="font-orbitron font-bold text-sm" style={{ color: stat.color }}>
                  {stat.value}
                </p>
                <p className="font-mono-tech text-xs mt-0.5" style={{ color: 'oklch(0.40 0.03 200)' }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Security Info */}
        <div
          className="rounded-lg p-4 border"
          style={{
            background: 'oklch(0.11 0.01 200)',
            borderColor: 'oklch(0.20 0.03 200)',
          }}
        >
          <p className="font-mono-tech text-xs mb-3 tracking-widest" style={{ color: 'oklch(0.45 0.04 200)' }}>
            SECURITY STATUS
          </p>
          <div className="space-y-2">
            {[
              { label: 'Authentication', status: 'VERIFIED', ok: true },
              { label: 'Session Encryption', status: 'ACTIVE', ok: true },
              { label: 'Access Level', status: 'ADMIN', ok: true },
              { label: 'Unauthorized Access', status: 'BLOCKED', ok: true },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="font-mono-tech text-xs" style={{ color: 'oklch(0.55 0.04 200)' }}>
                  {item.label}
                </span>
                <span
                  className="font-mono-tech text-xs font-bold"
                  style={{ color: item.ok ? 'oklch(0.72 0.22 145)' : 'oklch(0.62 0.22 25)' }}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Logout */}
        <Button
          onClick={logout}
          variant="outline"
          className="w-full h-10 font-orbitron text-xs font-bold tracking-widest transition-all duration-200"
          style={{
            background: 'transparent',
            borderColor: 'oklch(0.62 0.22 25 / 0.5)',
            color: 'oklch(0.75 0.15 25)',
          }}
        >
          <LogOut className="w-4 h-4 mr-2" />
          LOGOUT
        </Button>
      </div>
    </div>
  );
}
