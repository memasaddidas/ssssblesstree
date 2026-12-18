import React, { useState } from 'react';
import { Copy, History, Lock, RotateCcw, Trash2, Unlock } from 'lucide-react';
import { ChangelogRelease } from '../types/modpack';

interface ChangelogTimelineProps {
  releases: ChangelogRelease[];
  authorMode: boolean;
  onToggleAuthorMode: () => void;
  onDeleteRelease: (id: string) => void;
  onResetChangelog: () => void;
  onNotify: (message: string) => void;
}

type ChangeFilter = 'ALL' | 'ADDED' | 'REMOVED' | 'MODIFIED';

export const ChangelogTimeline: React.FC<ChangelogTimelineProps> = ({
  releases,
  authorMode,
  onToggleAuthorMode,
  onDeleteRelease,
  onResetChangelog,
  onNotify,
}) => {
  const [filterType, setFilterType] = useState<ChangeFilter>('ALL');

  const handleCopyForGithub = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(releases, null, 2));
      onNotify('JSON журнала скопирован — можно вставить в src/data/modpackData.ts для GitHub');
    } catch {
      onNotify('Не удалось скопировать автоматически');
    }
  };

  return (
    <section className="space-y-6">
      {/* Header & Filter Bar */}
      <div className="rounded-2xl bg-[#0D1324] border border-blue-950 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-xl sm:text-2xl text-white">
            Журнал обновлений сборки
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            История версий сборки Before Starfall.
            {authorMode && ' Режим автора активен: можно удалять любые записи и экспортировать изменения.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { key: 'ALL', label: 'Все' },
              { key: 'ADDED', label: 'Добавлено (+)' },
              { key: 'REMOVED', label: 'Удалено (-)' },
              { key: 'MODIFIED', label: 'Изменено (~)' },
            ] as { key: ChangeFilter; label: string }[]
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setFilterType(item.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                filterType === item.key
                  ? 'bg-[#1E5BFF] text-white'
                  : 'bg-[#070B16] text-slate-400 hover:text-slate-100 border border-blue-950'
              }`}
            >
              {item.label}
            </button>
          ))}

          <button
            type="button"
            onClick={onToggleAuthorMode}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              authorMode
                ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40'
                : 'bg-[#070B16] text-slate-400 hover:text-slate-200 border-blue-950'
            }`}
          >
            {authorMode ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
            <span>{authorMode ? 'Автор: Вкл' : 'Режим автора'}</span>
          </button>

          {authorMode && (
            <>
              <button
                type="button"
                onClick={handleCopyForGithub}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-blue-300 bg-blue-500/10 border border-blue-500/30 hover:bg-blue-500/20 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Экспорт JSON</span>
              </button>

              <button
                type="button"
                onClick={onResetChangelog}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 bg-[#070B16] border border-blue-950 hover:border-slate-600 cursor-pointer whitespace-nowrap shrink-0"
                title="Восстановить стартовые версии"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Восстановить</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Empty State */}
      {releases.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-blue-900 bg-[#0D1324] p-12 text-center">
          <p className="text-sm text-slate-400 mb-4">
            Все записи журнала обновлений удалены.
          </p>
          {authorMode && (
            <button
              type="button"
              onClick={onResetChangelog}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1E5BFF] hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Восстановить стартовые записи</span>
            </button>
          )}
        </div>
      ) : (
        /* Release Cards */
        <div className="space-y-4">
          {releases.map((release, index) => {
            const showAdded =
              (filterType === 'ALL' || filterType === 'ADDED') &&
              release.added.length > 0;
            const showRemoved =
              (filterType === 'ALL' || filterType === 'REMOVED') &&
              release.removed.length > 0;
            const showModified =
              (filterType === 'ALL' || filterType === 'MODIFIED') &&
              release.modified.length > 0;

            if (!showAdded && !showRemoved && !showModified && filterType !== 'ALL') {
              return null;
            }

            return (
              <article
                key={release.id}
                className="rounded-2xl border border-blue-950 bg-[#0D1324] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                {/* Left Version Meta */}
                <div className="lg:col-span-4 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-r border-blue-950 pb-4 lg:pb-0 lg:pr-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`font-mono text-sm font-bold tabular-nums ${
                          index === 0 ? 'text-cyan-400' : 'text-blue-400'
                        }`}
                      >
                        {release.version}
                      </span>
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {release.date}
                      </span>
                    </div>
                    <h2 className="font-semibold text-base text-white leading-snug">
                      {release.title}
                    </h2>
                  </div>

                  {authorMode && (
                    <div>
                      <button
                        type="button"
                        onClick={() => onDeleteRelease(release.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-xs font-medium text-rose-300 cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Удалить обновление</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Right Change Blocks */}
                <div className="lg:col-span-8 space-y-4">
                  {showAdded && (
                    <div className="space-y-1.5">
                      <div className="font-mono text-xs font-semibold text-emerald-400">
                        [+ ADDED]
                      </div>
                      <ul className="space-y-1.5">
                        {release.added.map((item, idx) => (
                          <li
                            key={idx}
                            className="px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/25 font-mono text-xs text-emerald-200 leading-relaxed"
                          >
                            + {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {showRemoved && (
                    <div className="space-y-1.5">
                      <div className="font-mono text-xs font-semibold text-rose-400">
                        [- REMOVED]
                      </div>
                      <ul className="space-y-1.5">
                        {release.removed.map((item, idx) => (
                          <li
                            key={idx}
                            className="px-3 py-2 rounded-lg bg-rose-500/10 border border-rose-500/25 font-mono text-xs text-rose-200 leading-relaxed"
                          >
                            <div>- {item.name}</div>
                            {item.reason && (
                              <div className="text-rose-300/80 mt-1 text-[11px]">
                                Причина: {item.reason}
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {showModified && (
                    <div className="space-y-1.5">
                      <div className="font-mono text-xs font-semibold text-amber-300">
                        [~ MODIFIED]
                      </div>
                      <ul className="space-y-1.5">
                        {release.modified.map((item, idx) => (
                          <li
                            key={idx}
                            className="px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/25 font-mono text-xs text-amber-100 leading-relaxed"
                          >
                            ~ {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {!showAdded && !showRemoved && !showModified && (
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <History className="w-4 h-4" />
                      <span>Нет изменений выбранного типа в этой версии.</span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
