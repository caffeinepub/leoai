import React, { useState, useEffect } from 'react';
import { useGetDescription, useSaveDescription } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Save, Lightbulb, RefreshCw, CheckCircle } from 'lucide-react';

export default function DescriptionPanel() {
  const { data: savedDescription, isLoading } = useGetDescription();
  const { mutate: saveDescription, isPending: isSaving } = useSaveDescription();
  const [text, setText] = useState('');
  const [saved, setSaved] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (savedDescription !== undefined && savedDescription !== '') {
      setText(savedDescription);
    }
  }, [savedDescription]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    setHasChanges(true);
    setSaved(false);
  };

  const handleSave = () => {
    saveDescription(text, {
      onSuccess: () => {
        setSaved(true);
        setHasChanges(false);
        setTimeout(() => setSaved(false), 3000);
      },
    });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Panel Header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b"
        style={{ borderColor: 'oklch(0.20 0.03 200)', background: 'oklch(0.10 0.01 200)' }}
      >
        <div className="flex items-center gap-2">
          <Lightbulb className="w-4 h-4" style={{ color: 'oklch(0.72 0.22 145)' }} />
          <span className="font-orbitron text-sm font-bold" style={{ color: 'oklch(0.72 0.22 145)' }}>
            DESCRIPTION / IDEAS
          </span>
        </div>
        <div className="flex items-center gap-2">
          {hasChanges && (
            <span className="font-mono-tech text-xs" style={{ color: 'oklch(0.65 0.15 60)' }}>
              unsaved
            </span>
          )}
          {saved && (
            <span className="flex items-center gap-1 font-mono-tech text-xs fade-in-up" style={{ color: 'oklch(0.72 0.22 145)' }}>
              <CheckCircle className="w-3 h-3" />
              saved
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-4 gap-3" style={{ background: 'oklch(0.09 0 0)' }}>
        {isLoading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="flex items-center gap-2" style={{ color: 'oklch(0.45 0.05 200)' }}>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span className="font-mono-tech text-sm">Loading...</span>
            </div>
          </div>
        ) : (
          <>
            <textarea
              value={text}
              onChange={handleChange}
              placeholder="Write your ideas, descriptions, notes, or project plans here...

Examples:
• App idea: A task manager with AI prioritization
• Project description: Building a blockchain voting system
• Notes: Research on quantum computing algorithms
• Code snippet to remember..."
              className="flex-1 resize-none rounded-lg p-3 text-sm font-mono-tech border outline-none transition-all duration-200 leading-relaxed"
              style={{
                background: 'oklch(0.11 0.01 200)',
                borderColor: hasChanges ? 'oklch(0.72 0.22 145 / 0.5)' : 'oklch(0.20 0.03 200)',
                color: 'oklch(0.82 0.03 200)',
                minHeight: '200px',
                boxShadow: hasChanges ? '0 0 8px oklch(0.72 0.22 145 / 0.15)' : 'none',
              }}
            />

            <Button
              onClick={handleSave}
              disabled={isSaving || !hasChanges}
              className="w-full h-10 font-orbitron text-xs font-bold tracking-widest transition-all duration-200"
              style={{
                background: hasChanges && !isSaving
                  ? 'oklch(0.72 0.22 145)'
                  : 'oklch(0.18 0.02 200)',
                color: hasChanges && !isSaving
                  ? 'oklch(0.08 0 0)'
                  : 'oklch(0.40 0.04 200)',
                boxShadow: hasChanges && !isSaving
                  ? '0 0 12px oklch(0.72 0.22 145 / 0.4)'
                  : 'none',
              }}
            >
              {isSaving ? (
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  SAVING...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Save className="w-3 h-3" />
                  SAVE TO BLOCKCHAIN
                </span>
              )}
            </Button>

            <p className="text-center font-mono-tech" style={{ fontSize: '10px', color: 'oklch(0.30 0.02 200)' }}>
              Stored on Internet Computer blockchain
            </p>
          </>
        )}
      </div>
    </div>
  );
}
