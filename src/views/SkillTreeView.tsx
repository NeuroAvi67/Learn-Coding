import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Circle, Lock } from 'lucide-react';
import { ALL_WORLDS, getWorldById } from '../data/curriculum';
import { useProgress } from '../store/ProgressContext';
import { LanguageId } from '../types/codeverse';

interface SkillTreeViewProps {
  onOpenLesson: (lessonId: string) => void;
}

export const SkillTreeView: React.FC<SkillTreeViewProps> = ({ onOpenLesson }) => {
  const { progress } = useProgress();
  const [worldId, setWorldId] = useState<LanguageId>(progress.activeWorldId);

  const world = getWorldById(worldId);

  const isNodeMastered = (requiredLessons: string[]) =>
    requiredLessons.every((id) => progress.lessonProgress[id]?.completed);

  const isNodeUnlocked = (prereqIds: string[]) =>
    prereqIds.length === 0 ||
    prereqIds.every((pid) => {
      const pNode = world.skillNodes.find((n) => n.id === pid);
      return pNode ? isNodeMastered(pNode.requiredLessonIds) : true;
    });

  const masteredCount = world.skillNodes.filter((n) =>
    isNodeMastered(n.requiredLessonIds)
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">Skill Tree</h1>
          <p className="mt-1 text-sm text-slate-400">
            Track mastered, unlocked, and locked programming concepts across every world.
          </p>
        </div>

        <div className="text-right">
          <div className="font-mono text-xl font-bold tabular-nums text-white">
            {masteredCount}/{world.skillNodes.length} Mastered
          </div>
          <div className="text-xs text-slate-400">{world.name} Mastery Path</div>
        </div>
      </div>

      {/* World Selector */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0b1120] p-2">
        {ALL_WORLDS.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => setWorldId(w.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              worldId === w.id
                ? 'bg-sky-500 text-slate-950'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            {w.name}
          </button>
        ))}
      </div>

      {/* Connected Progression Tree */}
      <div className="rounded-xl border border-slate-800 bg-[#0b1120] p-6">
        <div className="space-y-4">
          {world.skillNodes.map((node, index) => {
            const mastered = isNodeMastered(node.requiredLessonIds);
            const unlocked = isNodeUnlocked(node.prerequisiteIds);
            const firstLessonId = node.requiredLessonIds[0];

            return (
              <div key={node.id} className="relative">
                {index > 0 && (
                  <div
                    aria-hidden="true"
                    className={`ml-5 h-4 w-px ${
                      mastered || unlocked ? 'bg-sky-500/60' : 'bg-slate-800'
                    }`}
                  />
                )}

                <div
                  className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4 transition-colors ${
                    mastered
                      ? 'border-emerald-500/40 bg-emerald-500/5'
                      : unlocked
                      ? 'border-sky-500/40 bg-[#0d1629]'
                      : 'border-slate-800 bg-[#070b16] opacity-75'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 shrink-0">
                      {mastered ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                      ) : unlocked ? (
                        <Circle className="h-5 w-5 text-sky-400" />
                      ) : (
                        <Lock className="h-5 w-5 text-slate-500" />
                      )}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono font-semibold text-slate-400">
                          Tier {node.tier}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`font-medium ${
                            mastered
                              ? 'text-emerald-400'
                              : unlocked
                              ? 'text-sky-400'
                              : 'text-slate-500'
                          }`}
                        >
                          {mastered ? 'Mastered' : unlocked ? 'Unlocked' : 'Locked'}
                        </span>
                      </div>
                      <h2 className="mt-0.5 text-base font-bold text-white">{node.title}</h2>
                      <p className="text-xs text-slate-400">{node.description}</p>
                    </div>
                  </div>

                  {firstLessonId && (
                    <button
                      type="button"
                      onClick={() => onOpenLesson(firstLessonId)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        unlocked || mastered
                          ? 'bg-sky-500 text-slate-950 hover:bg-sky-400'
                          : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <span>{mastered ? 'Review' : unlocked ? 'Train Skill' : 'Preview'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
