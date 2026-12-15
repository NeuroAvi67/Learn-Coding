import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Download,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/gamification';
import { useProgress } from '../store/ProgressContext';

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ open, onClose }) => {
  const {
    progress,
    rankInfo,
    updateSettings,
    exportProgressJson,
    importProgressJson,
    resetAllProgress,
  } = useProgress();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [nameInput, setNameInput] = useState(progress.settings.playerName);
  const [importText, setImportText] = useState('');
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (cleaned) {
      updateSettings({ playerName: cleaned });
      setStatusMsg({ ok: true, text: 'Profile settings saved automatically.' });
    }
  };

  const handleDownloadJson = () => {
    const json = exportProgressJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `codeverse-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({ ok: true, text: 'Exported JSON progress backup.' });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? '');
      const res = importProgressJson(content);
      setStatusMsg({
        ok: res.ok,
        text: res.ok ? 'Imported progress successfully.' : res.error || 'Import failed.',
      });
    };
    reader.readAsText(file);
  };

  const handleImportPaste = () => {
    if (!importText.trim()) return;
    const res = importProgressJson(importText);
    setStatusMsg({
      ok: res.ok,
      text: res.ok ? 'Imported progress from pasted JSON.' : res.error || 'Invalid JSON.',
    });
    if (res.ok) setImportText('');
  };

  const handleReset = () => {
    resetAllProgress();
    setConfirmReset(false);
    setNameInput('Navigator');
    setStatusMsg({ ok: true, text: 'All progress has been reset.' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Player Profile and Data Management"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-800 bg-[#0b1120] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-bold text-white">Profile, Settings & Save Data</h2>
            <p className="text-xs text-slate-400">
              Level {rankInfo.current.level} · {rankInfo.current.title} · {progress.xp.toLocaleString()} XP ·{' '}
              {progress.coins.toLocaleString()} Credits
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-6">
          {statusMsg && (
            <div
              className={`flex items-center gap-2 rounded-lg border p-3 text-xs ${
                statusMsg.ok
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                  : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{statusMsg.text}</span>
            </div>
          )}

          {/* Profile & Editor Preferences */}
          <form onSubmit={handleSaveName} className="space-y-4">
            <h3 className="text-sm font-bold text-white">Player & Editor Settings</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cv-player-name" className="block text-xs text-slate-400 mb-1.5">
                  Display Name
                </label>
                <div className="flex gap-2">
                  <input
                    id="cv-player-name"
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    maxLength={28}
                    className="w-full rounded-lg border border-slate-700 bg-[#050811] px-3 py-2 text-sm text-white outline-none focus:border-sky-500"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 whitespace-nowrap shrink-0"
                  >
                    Save
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Editor Font Size</label>
                <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#050811] p-1">
                  {(['sm', 'md', 'lg'] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => updateSettings({ editorFontSize: sz })}
                      className={`flex-1 rounded-md py-1.5 text-xs font-medium uppercase ${
                        progress.settings.editorFontSize === sz
                          ? 'bg-sky-500 text-slate-950'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={progress.settings.showHintsAutomatically}
                onChange={(e) =>
                  updateSettings({ showHintsAutomatically: e.target.checked })
                }
                className="h-4 w-4 rounded border-slate-700 bg-slate-900 accent-sky-500"
              />
              <span>Show lesson hints expanded automatically</span>
            </label>
          </form>

          {/* All Achievements */}
          <div className="space-y-3 border-t border-slate-800 pt-5">
            <h3 className="text-sm font-bold text-white">
              Achievements ({Object.keys(progress.unlockedAchievements).length}/{ACHIEVEMENTS.length})
            </h3>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {ACHIEVEMENTS.map((ach) => {
                const earned = Boolean(progress.unlockedAchievements[ach.id]);
                return (
                  <div
                    key={ach.id}
                    className={`flex items-start gap-2.5 rounded-lg border p-3 text-xs ${
                      earned
                        ? 'border-amber-500/35 bg-amber-500/5 text-slate-100'
                        : 'border-slate-800 bg-[#070b16] text-slate-500'
                    }`}
                  >
                    <Award
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        earned ? 'text-amber-400' : 'text-slate-600'
                      }`}
                    />
                    <div>
                      <div className="font-semibold">{ach.title}</div>
                      <div className="mt-0.5 text-[11px] opacity-85">{ach.description}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Export / Import JSON */}
          <div className="space-y-3 border-t border-slate-800 pt-5">
            <h3 className="text-sm font-bold text-white">Export & Import Progress (JSON)</h3>
            <p className="text-xs text-slate-400">
              Your progress is saved automatically in browser localStorage. Export a JSON backup to transfer across devices.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:border-sky-500"
              >
                <Download className="h-3.5 w-3.5 text-sky-400" />
                <span>Export JSON File</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:border-sky-500"
              >
                <Upload className="h-3.5 w-3.5 text-violet-400" />
                <span>Import JSON File</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            <div className="space-y-2">
              <textarea
                rows={3}
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                placeholder="Or paste exported JSON backup here..."
                className="w-full rounded-lg border border-slate-800 bg-[#050811] p-2.5 font-mono text-xs text-slate-200 outline-none focus:border-sky-500"
              />
              {importText.trim() && (
                <button
                  type="button"
                  onClick={handleImportPaste}
                  className="rounded-lg bg-violet-500 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-400"
                >
                  Restore Pasted Backup
                </button>
              )}
            </div>
          </div>

          {/* Danger Zone: Reset Progress */}
          <div className="space-y-3 border-t border-slate-800 pt-5">
            <h3 className="text-sm font-bold text-rose-300">Reset Progress</h3>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Reset All Progress</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-rose-500/50 bg-rose-500/10 p-3 text-xs text-rose-100">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" />
                  <span>This clears all XP, lessons, bosses, and projects permanently. Confirm?</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
                  >
                    Confirm Reset
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
