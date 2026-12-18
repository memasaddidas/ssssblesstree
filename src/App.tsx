import React, { useEffect, useState } from 'react';
import { CheckCircle2, Lock, Unlock } from 'lucide-react';
import { ChangelogTimeline } from './components/ChangelogTimeline';
import { ModCatalog } from './components/ModCatalog';
import { ModDiffGenerator } from './components/ModDiffGenerator';
import { OverviewHub } from './components/OverviewHub';
import { TopCommandBar, WorkspaceTab } from './components/TopCommandBar';
import { INITIAL_CHANGELOG, SERVER_INFO } from './data/modpackData';
import { ChangelogRelease } from './types/modpack';

const STORAGE_KEY = 'bless_tree_starfall_changelog_v1';
const AUTHOR_STORAGE_KEY = 'bless_tree_starfall_author_mode';

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('overview');
  const [authorMode, setAuthorMode] = useState<boolean>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('author') === '1') {
        return true;
      }
      return localStorage.getItem(AUTHOR_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [releases, setReleases] = useState<ChangelogRelease[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Fallback to initial changelog
    }
    return INITIAL_CHANGELOG;
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(releases));
    } catch {
      // Ignore storage quota errors
    }
  }, [releases]);

  useEffect(() => {
    try {
      localStorage.setItem(AUTHOR_STORAGE_KEY, String(authorMode));
    } catch {
      // Ignore storage errors
    }
    if (!authorMode && activeTab === 'diff') {
      setActiveTab('overview');
    }
  }, [authorMode, activeTab]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleToggleAuthorMode = () => {
    setAuthorMode((prev) => {
      const next = !prev;
      setToastMessage(
        next ? 'Режим автора включён' : 'Режим автора выключен (просмотр для игроков)'
      );
      return next;
    });
  };

  const handleSaveRelease = (newRelease: ChangelogRelease) => {
    setReleases((prev) => [newRelease, ...prev]);
    setActiveTab('changelog');
  };

  const handleDeleteRelease = (id: string) => {
    setReleases((prev) => prev.filter((item) => item.id !== id));
    setToastMessage('Обновление удалено из журнала');
  };

  const handleResetChangelog = () => {
    setReleases(INITIAL_CHANGELOG);
    setToastMessage('Стартовые обновления восстановлены');
  };

  return (
    <div className="min-h-screen bg-[#060913] bg-starfall-sky text-slate-100 flex flex-col">
      <TopCommandBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        changelogCount={releases.length}
        authorMode={authorMode}
        onNotify={setToastMessage}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'overview' && (
          <OverviewHub
            latestRelease={releases[0]}
            onNavigateTab={setActiveTab}
            onNotify={setToastMessage}
          />
        )}
        {activeTab === 'catalog' && <ModCatalog />}
        {activeTab === 'changelog' && (
          <ChangelogTimeline
            releases={releases}
            authorMode={authorMode}
            onToggleAuthorMode={handleToggleAuthorMode}
            onDeleteRelease={handleDeleteRelease}
            onResetChangelog={handleResetChangelog}
            onNotify={setToastMessage}
          />
        )}
        {activeTab === 'diff' && authorMode && (
          <ModDiffGenerator
            onSaveRelease={handleSaveRelease}
            onNotify={setToastMessage}
          />
        )}
      </main>

      <footer className="border-t border-blue-950/80 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <span className="font-mono">
            {SERVER_INFO.projectName} · {SERVER_INFO.packName} ({SERVER_INFO.mcVersion} {SERVER_INFO.loader})
          </span>
          <div className="flex items-center gap-4">
            <a
              href={SERVER_INFO.pineconeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-blue-400 hover:text-cyan-300 transition-colors"
            >
              Pinecone Launcher
            </a>
            <button
              type="button"
              onClick={handleToggleAuthorMode}
              className={`inline-flex items-center gap-1.5 font-mono transition-colors cursor-pointer ${
                authorMode
                  ? 'text-cyan-400 hover:text-cyan-300'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {authorMode ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
              <span>{authorMode ? 'Режим автора: Вкл' : 'Режим автора'}</span>
            </button>
          </div>
        </div>
      </footer>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#0D1324] text-slate-100 border border-cyan-500/60 rounded-xl px-4 py-3 shadow-2xl flex items-center gap-2.5 max-w-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
          <span className="text-xs font-medium leading-snug">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
