import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff, Lock, User, Shield, AlertTriangle } from 'lucide-react';

export default function LoginScreen() {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.');
      return;
    }

    setIsLoading(true);
    setError('');

    await new Promise(resolve => setTimeout(resolve, 800));

    const success = login(username, password);
    if (!success) {
      setAttempts(prev => prev + 1);
      setError(`⚠️ Invalid credentials. Access denied. (Attempt ${attempts + 1})`);
      setPassword('');
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden">
      {/* Background grid effect */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(oklch(0.78 0.18 195 / 0.3) 1px, transparent 1px),
            linear-gradient(90deg, oklch(0.78 0.18 195 / 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.78 0.18 195 / 0.06) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-md px-6">
        {/* Logo / Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 mb-6 relative"
            style={{
              borderColor: 'oklch(0.78 0.18 195)',
              boxShadow: '0 0 20px oklch(0.78 0.18 195 / 0.5), inset 0 0 20px oklch(0.78 0.18 195 / 0.1)',
            }}>
            <Shield className="w-9 h-9" style={{ color: 'oklch(0.78 0.18 195)' }} />
          </div>
          <h1
            className="text-5xl font-orbitron font-black tracking-widest mb-2"
            style={{
              color: 'oklch(0.78 0.18 195)',
              textShadow: '0 0 20px oklch(0.78 0.18 195 / 0.8), 0 0 40px oklch(0.78 0.18 195 / 0.4)',
            }}
          >
            LEOAI
          </h1>
          <p className="font-mono-tech text-sm" style={{ color: 'oklch(0.55 0.05 200)' }}>
            SECURE ACCESS TERMINAL v2.0
          </p>
          <div className="mt-3 flex items-center justify-center gap-2">
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'oklch(0.72 0.22 145)' }} />
            <span className="font-mono-tech text-xs" style={{ color: 'oklch(0.72 0.22 145)' }}>
              SYSTEM ONLINE
            </span>
          </div>
        </div>

        {/* Login Card */}
        <div
          className="rounded-lg p-8 border"
          style={{
            background: 'oklch(0.11 0.01 200 / 0.9)',
            borderColor: 'oklch(0.25 0.05 195)',
            boxShadow: '0 0 30px oklch(0.78 0.18 195 / 0.1), 0 20px 60px oklch(0 0 0 / 0.5)',
          }}
        >
          <div className="flex items-center gap-2 mb-6">
            <Lock className="w-4 h-4" style={{ color: 'oklch(0.78 0.18 195)' }} />
            <span className="font-mono-tech text-sm" style={{ color: 'oklch(0.55 0.05 200)' }}>
              AUTHENTICATION REQUIRED
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="username" className="font-mono-tech text-xs tracking-widest" style={{ color: 'oklch(0.65 0.06 200)' }}>
                USERNAME
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'oklch(0.45 0.05 200)' }} />
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="Enter username"
                  className="pl-10 font-mono-tech bg-transparent border focus:ring-1"
                  style={{
                    borderColor: 'oklch(0.25 0.05 195)',
                    color: 'oklch(0.85 0.03 200)',
                    outline: 'none',
                  }}
                  autoComplete="username"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="font-mono-tech text-xs tracking-widest" style={{ color: 'oklch(0.65 0.06 200)' }}>
                PASSWORD
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'oklch(0.45 0.05 200)' }} />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="pl-10 pr-10 font-mono-tech bg-transparent border"
                  style={{
                    borderColor: 'oklch(0.25 0.05 195)',
                    color: 'oklch(0.85 0.03 200)',
                  }}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: 'oklch(0.45 0.05 200)' }}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div
                className="flex items-start gap-2 p-3 rounded border text-sm font-mono-tech fade-in-up"
                style={{
                  background: 'oklch(0.62 0.22 25 / 0.1)',
                  borderColor: 'oklch(0.62 0.22 25 / 0.5)',
                  color: 'oklch(0.75 0.15 25)',
                }}
              >
                <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full font-orbitron font-bold tracking-widest text-sm h-11 transition-all duration-200"
              style={{
                background: isLoading
                  ? 'oklch(0.35 0.08 195)'
                  : 'oklch(0.78 0.18 195)',
                color: 'oklch(0.08 0 0)',
                boxShadow: isLoading ? 'none' : '0 0 15px oklch(0.78 0.18 195 / 0.4)',
              }}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  VERIFYING...
                </span>
              ) : (
                'ACCESS SYSTEM'
              )}
            </Button>
          </form>

          <div className="mt-6 pt-4 border-t" style={{ borderColor: 'oklch(0.20 0.03 200)' }}>
            <p className="text-center font-mono-tech text-xs" style={{ color: 'oklch(0.40 0.03 200)' }}>
              🔒 UNAUTHORIZED ACCESS IS PROHIBITED
            </p>
          </div>
        </div>

        <p className="text-center mt-6 font-mono-tech text-xs" style={{ color: 'oklch(0.30 0.02 200)' }}>
          LEOAI SECURE SYSTEM © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
}
