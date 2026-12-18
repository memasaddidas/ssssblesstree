import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Laptop,
  Package,
  Rocket,
  Server,
} from 'lucide-react';
import { MODS_CATALOG, SERVER_INFO } from '../data/modpackData';
import { ChangelogRelease } from '../types/modpack';
import { WorkspaceTab } from './TopCommandBar';

interface OverviewHubProps {
  latestRelease?: ChangelogRelease;
  onNavigateTab: (tab: WorkspaceTab) => void;
  onNotify: (message: string) => void;
}

export const OverviewHub: React.FC<OverviewHubProps> = ({
  latestRelease,
  onNavigateTab,
  onNotify,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      onNotify(`${label} скопирован: ${text}`);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      onNotify('Не удалось скопировать автоматически');
    }
  };

  const featuredMods = [
    MODS_CATALOG.find((m) => m.name === 'Ad Astra'),
    MODS_CATALOG.find((m) => m.name === 'Mekanism'),
    MODS_CATALOG.find((m) => m.name === 'Refined Storage'),
    MODS_CATALOG.find((m) => m.name === "Alex's Mobs"),
    MODS_CATALOG.find((m) => m.name === 'Terralith'),
    MODS_CATALOG.find((m) => m.name === 'Embeddium'),
  ].filter(Boolean);

  return (
    <div className="space-y-6">
      {/* Hero Banner Framed Around Before Starfall Modpack Logo */}
      <section className="rounded-2xl bg-[#0D1324] border border-blue-900/60 p-5 sm:p-7 flex flex-col lg:flex-row items-center gap-6 lg:gap-8 shadow-xl shadow-blue-950/20">
        {/* Before Starfall Pixel Planet Logo */}
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 shrink-0 rounded-2xl overflow-hidden border-2 border-cyan-400/60 bg-[#03071E] shadow-lg shadow-cyan-500/20">
          <img
            src={SERVER_INFO.packLogoPath}
            alt="Логотип сборки Before Starfall"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Center Info + Quick Actions */}
        <div className="flex-1 min-w-0 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 mb-2">
            <img
              src={SERVER_INFO.logoPath}
              alt="Bless.tree"
              referrerPolicy="no-referrer"
              className="w-4 h-4 rounded object-cover border border-blue-500/50"
            />
            <span>{SERVER_INFO.projectName}</span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span>Minecraft {SERVER_INFO.mcVersion} {SERVER_INFO.loader}</span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span>{MODS_CATALOG.length} модов</span>
          </div>

          <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight text-balance mb-2.5">
            {SERVER_INFO.packName}
          </h1>
          <p className="text-sm sm:text-base text-slate-300/90 max-w-2xl leading-relaxed mb-5 mx-auto lg:mx-0">
            Космическо-приключенческая сборка сервера <strong className="text-white">{SERVER_INFO.projectName}</strong>:
            ракеты и планеты Ad Astra, энергетика Mekanism, обновлённая генерация Terralith &amp; YUNG и кулинария Farmer&apos;s Delight.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            <a
              href={SERVER_INFO.modpackDriveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E5BFF] hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>Скачать сборку (Google Drive)</span>
            </a>

            <a
              href={SERVER_INFO.pineconeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#070B16] hover:bg-slate-800 border border-blue-900/70 text-slate-100 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-4 h-4 text-cyan-400" />
              <span>Pinecone Launcher</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigateTab('catalog')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#070B16] hover:bg-slate-800 border border-blue-900/70 text-slate-100 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <Package className="w-4 h-4 text-blue-400" />
              <span>Моды ({MODS_CATALOG.length})</span>
            </button>
          </div>
        </div>

        {/* Right: Server Connection Addresses (МОСКВА, ANYCAST, ЕВРОПА) */}
        <div className="w-full lg:w-80 shrink-0 rounded-xl bg-[#070B16] border border-blue-950 p-4 space-y-2.5">
          <div className="text-xs font-semibold text-slate-200 mb-1">
            Адрес для подключения
          </div>

          {SERVER_INFO.endpoints.map((ep) => {
            const isCopied = copiedId === ep.id;
            const boxStyle =
              ep.accent === 'cyan'
                ? 'bg-cyan-500/12 border-cyan-500/40 hover:border-cyan-300'
                : ep.accent === 'emerald'
                ? 'bg-emerald-500/12 border-emerald-500/40 hover:border-emerald-300'
                : 'bg-blue-500/12 border-blue-500/40 hover:border-blue-300';
            const regionColor =
              ep.accent === 'cyan'
                ? 'text-cyan-400'
                : ep.accent === 'emerald'
                ? 'text-emerald-400'
                : 'text-blue-400';

            return (
              <button
                key={ep.id}
                type="button"
                onClick={() => handleCopy(ep.id, ep.address, ep.region)}
                className={`w-full text-left px-3.5 py-2 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${boxStyle}`}
              >
                <div className="min-w-0">
                  <div className={`font-mono text-[10px] font-bold tracking-wider mb-0.5 ${regionColor}`}>
                    {ep.region}
                  </div>
                  <div className="font-mono text-xs sm:text-sm text-white truncate">
                    {ep.address}
                  </div>
                </div>
                <span className="shrink-0 text-slate-300">
                  {isCopied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main 2-Column Workspace: Left = Clean Quick Start, Right = Latest Patch + Featured Mods */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 3 Clean Steps (No 6GB RAM, No JVM Flags, No OptiFine clutter) */}
        <section className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-white">
              Как зайти на сервер
            </h2>
            <span className="font-mono text-xs text-slate-500">3 шага</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {/* Step 1: Pinecone */}
            <article className="rounded-xl bg-[#0D1324] border border-blue-950 hover:border-blue-700/60 p-4 flex flex-col justify-between gap-4 transition-colors">
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="w-8 h-8 rounded-lg bg-[#1E5BFF]/20 text-cyan-400 flex items-center justify-center">
                    <Laptop className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">01</span>
                </div>
                <h3 className="font-semibold text-sm text-white mb-1.5">
                  Лаунчер Pinecone
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Скачайте и установите лаунчер Pinecone с официальной страницы проекта.
                </p>
              </div>
              <a
                href={SERVER_INFO.pineconeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg bg-[#070B16] hover:bg-[#1E5BFF] text-slate-200 hover:text-white border border-blue-950 font-mono text-xs font-medium transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Открыть Pinecone</span>
              </a>
            </article>

            {/* Step 2: Modpack */}
            <article className="rounded-xl bg-[#0D1324] border border-blue-950 hover:border-blue-700/60 p-4 flex flex-col justify-between gap-4 transition-colors">
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <img
                    src={SERVER_INFO.packLogoPath}
                    alt="Before Starfall"
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-lg object-cover border border-cyan-400/50"
                  />
                  <span className="font-mono text-xs text-slate-500 tabular-nums">02</span>
                </div>
                <h3 className="font-semibold text-sm text-white mb-1.5">
                  Сборка Before Starfall
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Скачайте архив сборки с Google Drive и импортируйте его в Pinecone.
                </p>
              </div>
              <a
                href={SERVER_INFO.modpackDriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg bg-[#070B16] hover:bg-[#1E5BFF] text-slate-200 hover:text-white border border-blue-950 font-mono text-xs font-medium transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Скачать сборку</span>
              </a>
            </article>

            {/* Step 3: Connect */}
            <article className="rounded-xl bg-[#0D1324] border border-blue-950 hover:border-blue-700/60 p-4 flex flex-col justify-between gap-4 transition-colors">
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="w-8 h-8 rounded-lg bg-[#1E5BFF]/20 text-cyan-400 flex items-center justify-center">
                    <Server className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">03</span>
                </div>
                <h3 className="font-semibold text-sm text-white mb-1.5">
                  Вход на Bless.tree
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Выберите адрес для Москвы, Anycast или Европы (s32.joinserver.xyz:25799) и заходите.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    'step-ip',
                    SERVER_INFO.endpoints[0].address,
                    SERVER_INFO.endpoints[0].region
                  )
                }
                className={`inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg font-mono text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  copiedId === 'step-ip'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-[#070B16] hover:bg-[#1E5BFF] text-slate-200 hover:text-white border border-blue-950'
                }`}
              >
                {copiedId === 'step-ip' ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedId === 'step-ip' ? 'IP скопирован' : 'Копировать IP'}</span>
              </button>
            </article>
          </div>
        </section>

        {/* Right: Latest Release + Key Mods */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="rounded-xl bg-[#0D1324] border border-blue-950 p-5">
            {latestRelease ? (
              <>
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-cyan-400">
                      {latestRelease.version}
                    </span>
                    <span className="text-slate-700" aria-hidden="true">·</span>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {latestRelease.date}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('changelog')}
                    className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-cyan-300 cursor-pointer whitespace-nowrap"
                  >
                    <span>Все изменения</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <h3 className="font-semibold text-sm text-white mb-2.5">
                  {latestRelease.title}
                </h3>
                <div className="space-y-1.5 font-mono text-xs">
                  {latestRelease.added.slice(0, 2).map((item, idx) => (
                    <div key={idx} className="text-emerald-400 truncate">
                      + {item}
                    </div>
                  ))}
                  {latestRelease.modified.slice(0, 1).map((item, idx) => (
                    <div key={idx} className="text-amber-300 truncate">
                      ~ {item}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-sm text-white mb-1">
                    Журнал обновлений пуст
                  </h3>
                  <p className="text-xs text-slate-400">
                    Здесь появится последний патчноут после добавления.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateTab('changelog')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-cyan-300 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Открыть</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="rounded-xl bg-[#0D1324] border border-blue-950 p-5">
            <div className="flex items-center justify-between gap-3 mb-2.5">
              <div className="flex items-center gap-2">
                <Rocket className="w-4 h-4 text-cyan-400" />
                <h3 className="font-semibold text-sm text-white">Основа Before Starfall</h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('catalog')}
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-cyan-300 cursor-pointer whitespace-nowrap"
              >
                <span>Все {MODS_CATALOG.length}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="divide-y divide-blue-950/70">
              {featuredMods.map((mod) =>
                mod ? (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onNavigateTab('catalog')}
                    className="w-full py-2 flex items-center justify-between gap-3 text-left hover:bg-blue-950/30 px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-200 truncate">
                        {mod.name}
                      </div>
                      <div className="text-xs text-slate-500 truncate">{mod.summary}</div>
                    </div>
                    <span className="font-mono text-[11px] text-cyan-400/80 shrink-0">
                      {mod.category.replace('#', '')}
                    </span>
                  </button>
                ) : null
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
