import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileArchive,
  GitCompare,
  History,
  LayoutDashboard,
  Package,
  X,
} from 'lucide-react';
import { MODS_CATALOG, SERVER_INFO } from '../data/modpackData';

export type WorkspaceTab = 'overview' | 'catalog' | 'changelog' | 'diff';

interface TopCommandBarProps {
  activeTab: WorkspaceTab;
  onTabChange: (tab: WorkspaceTab) => void;
  changelogCount: number;
  authorMode: boolean;
  onNotify: (message: string) => void;
}

export const TopCommandBar: React.FC<TopCommandBarProps> = ({
  activeTab,
  onTabChange,
  changelogCount,
  authorMode,
  onNotify,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  const handleCopyAddress = async (id: string, address: string, region: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedId(id);
      onNotify(`Адрес (${region}) скопирован: ${address}`);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      onNotify('Не удалось скопировать автоматически — выделите адрес вручную');
    }
  };

  const downloadModpackManifest = () => {
    const manifest = {
      formatVersion: 1,
      project: SERVER_INFO.projectName,
      modpack: SERVER_INFO.packName,
      version: SERVER_INFO.packVersion,
      minecraft: SERVER_INFO.mcVersion,
      modLoader: SERVER_INFO.loader,
      launcher: SERVER_INFO.pineconeUrl,
      endpoints: SERVER_INFO.endpoints.map((e) => ({
        region: e.region,
        address: e.address,
      })),
      mods: MODS_CATALOG.map((m) => ({
        name: m.name,
        category: m.category,
      })),
    };
    const blob = new Blob([JSON.stringify(manifest, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `before-starfall-${SERVER_INFO.packVersion}-modlist.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    onNotify('Список модов Before Starfall скачан');
  };

  const allTabs: {
    id: WorkspaceTab;
    label: string;
    icon: React.ElementType;
    badge?: number;
    authorOnly?: boolean;
  }[] = [
    { id: 'overview', label: 'Старт и вход', icon: LayoutDashboard },
    { id: 'catalog', label: 'Моды', icon: Package, badge: MODS_CATALOG.length },
    { id: 'changelog', label: 'Обновления', icon: History, badge: changelogCount },
    { id: 'diff', label: 'Diff-генератор', icon: GitCompare, authorOnly: true },
  ];

  const tabs = allTabs.filter((tab) => !tab.authorOnly || authorMode);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#060913]/92 backdrop-blur-md border-b border-blue-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between gap-6">
            {/* Zone 1: Bless.tree Brand with Logo */}
            <button
              type="button"
              onClick={() => onTabChange('overview')}
              className="flex items-center gap-3 text-left cursor-pointer whitespace-nowrap shrink-0 group"
            >
              <img
                src={SERVER_INFO.logoPath}
                alt="Логотип Bless.tree"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-lg object-cover border border-blue-500/50 group-hover:border-cyan-400 transition-colors"
              />
              <span className="font-display font-bold text-base sm:text-lg tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                {SERVER_INFO.projectName}
              </span>
            </button>

            {/* Zone 2: Desktop Workspace Tabs */}
            <nav className="hidden md:flex items-center gap-1 bg-[#0D1324] p-1 rounded-xl border border-blue-950">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onTabChange(tab.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#1E5BFF] text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-blue-950/50'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                    {tab.badge !== undefined && (
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          active ? 'text-blue-100' : 'text-slate-500'
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={() => setDownloadModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1E5BFF] hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Скачать сборку</span>
              </button>
            </div>
          </div>

          {/* Mobile Tab Bar */}
          <div className="md:hidden pb-2.5 flex items-center gap-1.5 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1E5BFF] text-white'
                      : 'bg-[#0D1324] text-slate-400 border border-blue-950'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Always-Visible Address & Pack Strip */}
      <div className="border-b border-blue-950/70 bg-[#0A0F1D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
              Онлайн
            </span>
            <span className="text-slate-700" aria-hidden="true">·</span>
            <span className="font-semibold text-cyan-300">{SERVER_INFO.packName}</span>
            <span className="text-slate-700" aria-hidden="true">·</span>
            <span className="font-mono text-slate-300">
              {SERVER_INFO.mcVersion} {SERVER_INFO.loader}
            </span>
          </div>

          {/* Server Endpoints (МОСКВА + ANYCAST + ЕВРОПА) */}
          <div className="flex flex-wrap items-center gap-2">
            {SERVER_INFO.endpoints.map((ep) => {
              const isCopied = copiedId === ep.id;
              const styleClass =
                ep.accent === 'cyan'
                  ? 'bg-cyan-500/10 border-cyan-500/35 hover:border-cyan-400'
                  : ep.accent === 'emerald'
                  ? 'bg-emerald-500/10 border-emerald-500/35 hover:border-emerald-400'
                  : 'bg-blue-500/12 border-blue-500/40 hover:border-blue-400';
              const labelColor =
                ep.accent === 'cyan'
                  ? 'text-cyan-400'
                  : ep.accent === 'emerald'
                  ? 'text-emerald-400'
                  : 'text-blue-400';

              return (
                <button
                  key={ep.id}
                  type="button"
                  onClick={() => handleCopyAddress(ep.id, ep.address, ep.region)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono transition-colors cursor-pointer whitespace-nowrap text-slate-100 ${styleClass}`}
                  title={`Нажмите, чтобы скопировать адрес (${ep.region})`}
                >
                  <span className={`text-[10px] font-bold tracking-wider ${labelColor}`}>
                    {ep.region}
                  </span>
                  <span className="text-slate-100">{ep.address}</span>
                  {isCopied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Download & Launcher Modal */}
      {downloadModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
          onClick={() => setDownloadModalOpen(false)}
        >
          <div
            className="bg-[#0D1324] border border-blue-900/70 rounded-2xl w-full max-w-lg p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5 pb-4 border-b border-blue-950">
              <div>
                <p className="font-mono text-xs text-cyan-400 mb-1">
                  {SERVER_INFO.projectName} · {SERVER_INFO.packName} ({SERVER_INFO.packVersion})
                </p>
                <h2 id="download-modal-title" className="font-display font-bold text-lg text-white">
                  Лаунчер и файлы сборки
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDownloadModalOpen(false)}
                className="p-2 rounded-lg bg-slate-800/70 hover:bg-slate-700 text-slate-300 cursor-pointer"
                aria-label="Закрыть окно"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 mb-5">
              <a
                href={SERVER_INFO.modpackDriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-left p-4 rounded-xl bg-[#1E5BFF]/15 border border-blue-500/60 hover:border-cyan-400 transition-colors flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={SERVER_INFO.packLogoPath}
                    alt="Before Starfall"
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-lg object-cover border border-cyan-400/50 shrink-0"
                  />
                  <div>
                    <div className="font-semibold text-sm text-white">
                      Скачать сборку {SERVER_INFO.packName} целиком
                    </div>
                    <div className="font-mono text-xs text-slate-300">
                      Google Drive · папка со всеми файлами
                    </div>
                  </div>
                </div>
                <span className="text-xs font-semibold text-cyan-400 shrink-0">Открыть</span>
              </a>

              <a
                href={SERVER_INFO.pineconeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-left p-4 rounded-xl bg-[#070B16] border border-blue-950 hover:border-cyan-400 transition-colors flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <ExternalLink className="w-5 h-5 text-blue-400 shrink-0" />
                  <div>
                    <div className="font-semibold text-sm text-white">
                      Скачать Pinecone Launcher
                    </div>
                    <div className="font-mono text-xs text-slate-400">
                      elyprismlauncher.github.io
                    </div>
                  </div>
                </div>
                <span className="text-xs font-medium text-blue-400 shrink-0">Открыть</span>
              </a>

              <button
                type="button"
                onClick={downloadModpackManifest}
                className="w-full text-left p-4 rounded-xl bg-[#070B16] border border-blue-950 hover:border-blue-500 transition-colors cursor-pointer flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <FileArchive className="w-5 h-5 text-slate-400 shrink-0" />
                  <div>
                    <div className="font-semibold text-sm text-white">
                      Экспорт списка модов (.json)
                    </div>
                    <div className="font-mono text-xs text-slate-400">
                      {MODS_CATALOG.length} модов · {SERVER_INFO.mcVersion} {SERVER_INFO.loader}
                    </div>
                  </div>
                </div>
                <Download className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setDownloadModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 cursor-pointer"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
