/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState } from 'react';
import { Award, Compass, FolderKanban, Home, Layers, Terminal, User, X } from 'lucide-react';
import { ProfileModal } from './components/ProfileModal';
import { ProgressProvider, useProgress } from './store/ProgressContext';
import { LanguageId } from './types/codeverse';
import { BossBattleView } from './views/BossBattleView';
import { DashboardView } from './views/DashboardView';
import { LessonEngineView } from './views/LessonEngineView';
import { PlaygroundView } from './views/PlaygroundView';
import { ProjectLabView } from './views/ProjectLabView';
import { SkillTreeView } from './views/SkillTreeView';
import { WorldsView } from './views/WorldsView';

type NavTab = 'dashboard' | 'worlds' | 'playground' | 'projects' | 'skill-tree';

type RouteState =
  | { view: 'dashboard' }
  | { view: 'worlds'; worldId: LanguageId | null }
  | { view: 'lesson'; lessonId: string }
  | { view: 'boss'; bossId: string }
  | { view: 'playground'; daily: boolean }
  | { view: 'projects' }
  | { view: 'skill-tree' };

const CodeverseShell: React.FC = () => {
  const { progress, rankInfo, toasts, dismissToast, setActiveWorld } = useProgress();
  const [route, setRoute] = useState<RouteState>({ view: 'dashboard' });
  const [profileOpen, setProfileOpen] = useState(false);

  const activeNavTab: NavTab =
    route.view === 'lesson' || route.view === 'boss' || route.view === 'worlds'
      ? 'worlds'
      : route.view === 'playground'
      ? 'playground'
      : route.view === 'projects'
      ? 'projects'
      : route.view === 'skill-tree'
      ? 'skill-tree'
      : 'dashboard';

  const navigateTab = (tab: NavTab) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (tab === 'dashboard') setRoute({ view: 'dashboard' });
    else if (tab === 'worlds') setRoute({ view: 'worlds', worldId: null });
    else if (tab === 'playground') setRoute({ view: 'playground', daily: false });
    else if (tab === 'projects') setRoute({ view: 'projects' });
    else if (tab === 'skill-tree') setRoute({ view: 'skill-tree' });
  };

  const openWorld = (worldId: LanguageId) => {
    setActiveWorld(worldId);
    setRoute({ view: 'worlds', worldId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLesson = (lessonId: string) => {
    setRoute({ view: 'lesson', lessonId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBoss = (bossId: string) => {
    setRoute({ view: 'boss', bossId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home className="h-4 w-4" /> },
    { id: 'worlds', label: 'Worlds', icon: <Compass className="h-4 w-4" /> },
    { id: 'playground', label: 'Playground', icon: <Terminal className="h-4 w-4" /> },
    { id: 'projects', label: 'Projects', icon: <FolderKanban className="h-4 w-4" /> },
    { id: 'skill-tree', label: 'Skill Tree', icon: <Layers className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100 flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#060913]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => navigateTab('dashboard')}
            className="font-display text-lg font-extrabold tracking-tight text-white hover:text-sky-300 transition-colors whitespace-nowrap shrink-0"
          >
            CODEVERSE
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {navItems.map((item) => {
              const active = activeNavTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTab(item.id)}
                  className={`border-b-2 py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-sky-400 text-white'
                      : 'border-transparent text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setProfileOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-sky-500/60 hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <User className="h-3.5 w-3.5 text-sky-400" />
              <span className="tabular-nums">
                Lv.{rankInfo.current.level} · {progress.xp} XP
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Viewport */}
      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 pb-24 sm:px-6 md:py-8 md:pb-12">
        {route.view === 'dashboard' && (
          <DashboardView
            onOpenWorld={openWorld}
            onOpenLesson={openLesson}
            onOpenDailyChallenge={() => {
              setRoute({ view: 'playground', daily: true });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigate={navigateTab}
          />
        )}

        {route.view === 'worlds' && (
          <WorldsView
            selectedWorldId={route.worldId}
            onSelectWorld={(id) => setRoute({ view: 'worlds', worldId: id })}
            onOpenLesson={openLesson}
            onOpenBoss={openBoss}
          />
        )}

        {route.view === 'lesson' && (
          <LessonEngineView
            lessonId={route.lessonId}
            onBackToWorld={openWorld}
            onOpenLesson={openLesson}
            onOpenBoss={openBoss}
          />
        )}

        {route.view === 'boss' && (
          <BossBattleView bossId={route.bossId} onBackToWorld={openWorld} />
        )}

        {route.view === 'playground' && (
          <PlaygroundView initialDailyMode={route.daily} />
        )}

        {route.view === 'projects' && <ProjectLabView />}

        {route.view === 'skill-tree' && <SkillTreeView onOpenLesson={openLesson} />}
      </main>

      {/* Quiet Footer */}
      <footer className="hidden md:block border-t border-slate-800/80 bg-[#060913] py-6">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 text-xs text-slate-500">
          <span>CODEVERSE · Interactive Programming Learning Universe</span>
          <span>Local Browser Storage · Exportable JSON Progress</span>
        </div>
      </footer>

      {/* Mobile Bottom Navigation (compact <= 60px) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t border-slate-800 bg-[#060913]/95 backdrop-blur-md md:hidden"
      >
        {navItems.map((item) => {
          const active = activeNavTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigateTab(item.id)}
              className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
                active ? 'text-sky-400' : 'text-slate-400'
              }`}
            >
              {item.icon}
              <span className="truncate max-w-full px-1">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Toast Notifications */}
      {toasts.length > 0 && (
        <div className="fixed bottom-16 right-4 z-50 flex flex-col gap-2 md:bottom-5">
          {toasts.map((t) => (
            <div
              key={t.id}
              className="flex items-start gap-3 rounded-xl border border-sky-500/40 bg-[#0b1224] px-4 py-3 shadow-xl max-w-xs"
            >
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <div className="min-w-0 flex-1 text-xs">
                <div className="font-semibold text-white">{t.title}</div>
                <div className="mt-0.5 text-slate-300">{t.detail}</div>
              </div>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => dismissToast(t.id)}
                className="text-slate-400 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      <ProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} />
    </div>
  );
};

export default function App() {
  return (
    <ProgressProvider>
      <CodeverseShell />
    </ProgressProvider>
  );
}
