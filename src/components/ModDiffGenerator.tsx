import React, { useState } from 'react';
import { Copy, GitCompare, Plus, RotateCcw, Save, Sparkles } from 'lucide-react';
import { SAMPLE_DIFF_NEXT, SAMPLE_DIFF_PREV } from '../data/modpackData';
import { ChangelogRelease, DiffResult } from '../types/modpack';

interface ModDiffGeneratorProps {
  onSaveRelease: (release: ChangelogRelease) => void;
  onNotify: (message: string) => void;
}

interface ParsedModLine {
  raw: string;
  key: string;
  displayName: string;
  version: string;
}

function parseModLine(line: string): ParsedModLine {
  const cleaned = line
    .trim()
    .replace(/^[-*•+]\s*/, '')
    .trim();
  const withoutExt = cleaned.replace(/\.jar$/i, '');

  const match = withoutExt.match(
    /^([a-zA-Z0-9_'\s]+?)(?:[-_+]+(?:mc|forge|neoforge)?[-_+]*(?:1\.20(?:\.\d+)?[-_+]*)*(v?\d[\d.+_-]*.*))$/i
  );

  if (match && match[1]) {
    const base = match[1].replace(/[-_]+$/, '').trim();
    const ver = match[2] ? match[2].replace(/^[-_+]+/, '') : '';
    return {
      raw: cleaned,
      key: base.toLowerCase().replace(/[^a-z0-9]/g, ''),
      displayName: base,
      version: ver || 'base',
    };
  }

  return {
    raw: cleaned,
    key: withoutExt.toLowerCase().replace(/[^a-z0-9]/g, ''),
    displayName: withoutExt,
    version: '',
  };
}

function computeModDiff(prevText: string, nextText: string): DiffResult {
  const prevLines = prevText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map(parseModLine);

  const nextLines = nextText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map(parseModLine);

  const prevMap = new Map<string, ParsedModLine>();
  for (const item of prevLines) {
    if (item.key) prevMap.set(item.key, item);
  }

  const nextMap = new Map<string, ParsedModLine>();
  for (const item of nextLines) {
    if (item.key) nextMap.set(item.key, item);
  }

  const added: string[] = [];
  const removed: { name: string; version?: string; reason: string }[] = [];
  const modified: { name: string; fromVersion: string; toVersion: string }[] = [];
  let unchangedCount = 0;

  for (const [key, nextItem] of nextMap.entries()) {
    const prevItem = prevMap.get(key);
    if (!prevItem) {
      added.push(nextItem.raw);
    } else if (prevItem.raw !== nextItem.raw) {
      modified.push({
        name: nextItem.displayName,
        fromVersion: prevItem.version || prevItem.raw,
        toVersion: nextItem.version || nextItem.raw,
      });
    } else {
      unchangedCount += 1;
    }
  }

  for (const [key, prevItem] of prevMap.entries()) {
    if (!nextMap.has(key)) {
      removed.push({
        name: prevItem.raw,
        version: prevItem.version,
        reason: 'Удалено при обновлении сборки',
      });
    }
  }

  return { added, removed, modified, unchangedCount };
}

export const ModDiffGenerator: React.FC<ModDiffGeneratorProps> = ({
  onSaveRelease,
  onNotify,
}) => {
  const [prevList, setPrevList] = useState(SAMPLE_DIFF_PREV);
  const [nextList, setNextList] = useState(SAMPLE_DIFF_NEXT);
  const [diffResult, setDiffResult] = useState<DiffResult | null>(() =>
    computeModDiff(SAMPLE_DIFF_PREV, SAMPLE_DIFF_NEXT)
  );
  const [removalReasons, setRemovalReasons] = useState<Record<string, string>>({
    'OptiFine_1.20.1_HD_U_I6.jar': 'Заменено на Embeddium + Oculus из-за конфликта с Ad Astra',
    'IronChests-1.20.1-14.4.4.jar': 'Заменено на Storage Drawers',
  });
  const [manualFixInput, setManualFixInput] = useState('');
  const [manualFixes, setManualFixes] = useState<string[]>([
    'Обновлены конфиги генерации руд Mekanism на Марсе',
  ]);
  const [releaseVersion, setReleaseVersion] = useState('v1.3.0');
  const [releaseTitle, setReleaseTitle] = useState('Плановое обновление модулей и производительности');

  const handleRunDiff = () => {
    if (!prevList.trim() && !nextList.trim()) {
      onNotify('Вставьте хотя бы один список модов для сравнения');
      return;
    }
    const result = computeModDiff(prevList, nextList);
    setDiffResult(result);
    onNotify(
      `Готово: +${result.added.length} добавлено, -${result.removed.length} удалено, ~${result.modified.length} обновлено`
    );
  };

  const handleLoadSample = () => {
    setPrevList(SAMPLE_DIFF_PREV);
    setNextList(SAMPLE_DIFF_NEXT);
    setDiffResult(computeModDiff(SAMPLE_DIFF_PREV, SAMPLE_DIFF_NEXT));
    onNotify('Загружен пример списков модов');
  };

  const handleClear = () => {
    setPrevList('');
    setNextList('');
    setDiffResult(null);
    setManualFixes([]);
  };

  const handleAddManualFix = () => {
    const trimmed = manualFixInput.trim();
    if (!trimmed) return;
    setManualFixes((prev) => [...prev, trimmed]);
    setManualFixInput('');
  };

  const buildPatchnoteText = () => {
    if (!diffResult) return '';
    const lines: string[] = [
      `## ${releaseVersion || 'vNext'} — ${releaseTitle || 'Обновление сборки'}`,
      '',
    ];
    if (diffResult.added.length > 0) {
      lines.push('### [+ ADDED]');
      diffResult.added.forEach((m) => lines.push(`+ ${m}`));
      lines.push('');
    }
    if (diffResult.removed.length > 0) {
      lines.push('### [- REMOVED]');
      diffResult.removed.forEach((m) => {
        const reason = removalReasons[m.name] ?? m.reason;
        lines.push(`- ${m.name}${reason ? ` (Причина: ${reason})` : ''}`);
      });
      lines.push('');
    }
    const allModified = [
      ...diffResult.modified.map(
        (m) => `${m.name}: ${m.fromVersion} -> ${m.toVersion}`
      ),
      ...manualFixes,
    ];
    if (allModified.length > 0) {
      lines.push('### [~ MODIFIED]');
      allModified.forEach((m) => lines.push(`~ ${m}`));
    }
    return lines.join('\n');
  };

  const handleCopyPatchnote = async () => {
    const text = buildPatchnoteText();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      onNotify('Патчноут скопирован в буфер обмена');
    } catch {
      onNotify('Не удалось скопировать текст');
    }
  };

  const handleSaveToChangelog = () => {
    if (!diffResult) {
      onNotify('Сначала запустите сравнение');
      return;
    }
    const version = releaseVersion.trim() || 'v1.3.0';
    const title = releaseTitle.trim() || 'Обновление модификаций';
    const today = new Date().toISOString().slice(0, 10);

    const modifiedList = [
      ...diffResult.modified.map(
        (m) => `${m.name}: обновлено с ${m.fromVersion} до ${m.toVersion}`
      ),
      ...manualFixes,
    ];

    const newRelease: ChangelogRelease = {
      id: `custom-${Date.now()}`,
      version,
      date: today,
      title,
      added: diffResult.added,
      removed: diffResult.removed.map((r) => ({
        name: r.name,
        reason: removalReasons[r.name] ?? r.reason,
      })),
      modified: modifiedList,
      isCustom: true,
    };

    onSaveRelease(newRelease);
    onNotify(`Релиз ${version} сохранён в журнал обновлений`);
  };

  return (
    <section className="space-y-6">
      <div className="rounded-2xl bg-[#101520] border border-slate-800 p-5 sm:p-6 space-y-6">
        {/* Header & Utility Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h1 className="font-display font-bold text-xl sm:text-2xl text-white">
              Генератор патчноута (Mod Diff)
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Вставьте списки файлов из папки <code className="font-mono text-xs text-cyan-400">/mods</code> до и после обновления, чтобы автоматически собрать чейнджлог.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#080B11] hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Пример</span>
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#080B11] hover:bg-rose-500/15 border border-slate-700 hover:border-rose-500/40 text-xs font-medium text-slate-300 hover:text-rose-300 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Очистить</span>
            </button>
          </div>
        </div>

        {/* Side-by-side Textareas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="prev-mods-input" className="text-xs font-semibold text-slate-200">
                Предыдущий список модов
              </label>
              <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                {prevList.split(/\r?\n/).filter((l) => l.trim()).length} строк
              </span>
            </div>
            <textarea
              id="prev-mods-input"
              rows={7}
              value={prevList}
              onChange={(e) => setPrevList(e.target.value)}
              placeholder="Mekanism-1.20.1-10.4.6.20.jar&#10;OptiFine_1.20.1_HD_U_I6.jar"
              className="w-full p-3.5 rounded-xl bg-[#080B11] text-slate-100 font-mono text-xs leading-relaxed border border-slate-800 focus:border-blue-500 focus:outline-none resize-y"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="next-mods-input" className="text-xs font-semibold text-slate-200">
                Новый список модов
              </label>
              <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                {nextList.split(/\r?\n/).filter((l) => l.trim()).length} строк
              </span>
            </div>
            <textarea
              id="next-mods-input"
              rows={7}
              value={nextList}
              onChange={(e) => setNextList(e.target.value)}
              placeholder="Mekanism-1.20.1-10.4.8.43.jar&#10;embeddium-0.3.31+mc1.20.1.jar"
              className="w-full p-3.5 rounded-xl bg-[#080B11] text-slate-100 font-mono text-xs leading-relaxed border border-slate-800 focus:border-blue-500 focus:outline-none resize-y"
            />
          </div>
        </div>

        {/* Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleRunDiff}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <GitCompare className="w-4 h-4" />
            <span>[ RUN_DIFF_CHECK ]</span>
          </button>

          {diffResult && (
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs tabular-nums">
              <span className="text-emerald-400">+{diffResult.added.length} добавлено</span>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <span className="text-rose-400">-{diffResult.removed.length} удалено</span>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <span className="text-blue-400">~{diffResult.modified.length} обновлено</span>
            </div>
          )}
        </div>

        {/* Result Editor & Preview */}
        {diffResult && (
          <div className="pt-6 border-t border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-mono text-slate-400 mb-1">
                    Версия
                  </label>
                  <input
                    type="text"
                    value={releaseVersion}
                    onChange={(e) => setReleaseVersion(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#080B11] font-mono text-xs font-bold text-white border border-slate-800 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-mono text-slate-400 mb-1">
                    Заголовок релиза
                  </label>
                  <input
                    type="text"
                    value={releaseTitle}
                    onChange={(e) => setReleaseTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#080B11] text-xs text-white border border-slate-800 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {diffResult.added.length > 0 && (
                <div className="space-y-1.5">
                  <div className="font-mono text-xs font-semibold text-emerald-400">[+ ADDED]</div>
                  {diffResult.added.map((mod) => (
                    <div
                      key={mod}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 font-mono text-xs text-emerald-200"
                    >
                      + {mod}
                    </div>
                  ))}
                </div>
              )}

              {diffResult.removed.length > 0 && (
                <div className="space-y-2">
                  <div className="font-mono text-xs font-semibold text-rose-400">
                    [- REMOVED] · причина удаления
                  </div>
                  {diffResult.removed.map((mod) => (
                    <div
                      key={mod.name}
                      className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/25 space-y-1.5"
                    >
                      <div className="font-mono text-xs text-rose-200">- {mod.name}</div>
                      <input
                        type="text"
                        value={removalReasons[mod.name] ?? mod.reason}
                        onChange={(e) =>
                          setRemovalReasons((prev) => ({
                            ...prev,
                            [mod.name]: e.target.value,
                          }))
                        }
                        placeholder="Укажите причину удаления..."
                        className="w-full px-2.5 py-1.5 rounded-md bg-[#080B11] border border-slate-800 text-xs text-slate-200 focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-2">
                <div className="font-mono text-xs font-semibold text-amber-300">
                  [~ MODIFIED] · обновления и фиксы
                </div>
                {diffResult.modified.map((m) => (
                  <div
                    key={m.name}
                    className="px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/25 font-mono text-xs text-slate-200"
                  >
                    ~ {m.name}: <span className="text-slate-400">{m.fromVersion}</span> &rarr;{' '}
                    <strong className="text-cyan-400">{m.toVersion}</strong>
                  </div>
                ))}
                {manualFixes.map((fix, idx) => (
                  <div
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/25 font-mono text-xs text-amber-100 flex items-center justify-between gap-2"
                  >
                    <span>~ {fix}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setManualFixes((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="text-amber-300 hover:text-rose-400 font-bold cursor-pointer"
                      aria-label="Удалить заметку"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <div className="flex gap-2 pt-1">
                  <input
                    type="text"
                    value={manualFixInput}
                    onChange={(e) => setManualFixInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddManualFix();
                      }
                    }}
                    placeholder="Добавить свой пункт фикса..."
                    className="flex-1 px-3 py-1.5 rounded-lg bg-[#080B11] border border-slate-800 focus:border-blue-500 focus:outline-none text-xs text-slate-200"
                  />
                  <button
                    type="button"
                    onClick={handleAddManualFix}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Добавить</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Markdown Output & Save */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-xl bg-[#080B11] border border-slate-800 p-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-semibold text-slate-300">
                    Готовый патчноут
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyPatchnote}
                    className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Копировать</span>
                  </button>
                </div>
                <pre className="p-3 rounded-lg bg-[#101520] text-slate-300 font-mono text-[11px] leading-relaxed overflow-x-auto max-h-64 whitespace-pre-wrap border border-slate-800/80">
                  {buildPatchnoteText() || '// Изменений не обнаружено'}
                </pre>
              </div>

              <button
                type="button"
                onClick={handleSaveToChangelog}
                className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Сохранить в журнал обновлений</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
