import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { MODS_CATALOG } from '../data/modpackData';
import { FilterTag } from '../types/modpack';

const FILTER_TAGS: { tag: FilterTag; label: string }[] = [
  { tag: '#ALL', label: 'Все' },
  { tag: '#SPACE', label: 'Космос · Ad Astra' },
  { tag: '#TECH', label: 'Техника · Mekanism' },
  { tag: '#WORLD_MOBS', label: 'Мир и данжи' },
  { tag: '#FOOD_DECOR', label: 'Еда и декор' },
  { tag: '#PERFORMANCE', label: 'FPS / Оптимизация' },
  { tag: '#QOL_UI', label: 'Удобство и HUD' },
  { tag: '#LIBS', label: 'Библиотеки' },
];

export const ModCatalog: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterTag>('#ALL');

  const filteredMods = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MODS_CATALOG.filter((mod) => {
      const matchesTag = activeFilter === '#ALL' || mod.category === activeFilter;
      if (!matchesTag) return false;
      if (!q) return true;
      return (
        mod.name.toLowerCase().includes(q) ||
        mod.summary.toLowerCase().includes(q) ||
        mod.category.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, activeFilter]);

  const countByTag = useMemo(() => {
    const map: Record<string, number> = { '#ALL': MODS_CATALOG.length };
    for (const mod of MODS_CATALOG) {
      map[mod.category] = (map[mod.category] || 0) + 1;
    }
    return map;
  }, []);

  return (
    <section className="space-y-6">
      <div className="rounded-2xl bg-[#0D1324] border border-blue-950 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-xl sm:text-2xl text-white">
              Моды сборки Before Starfall
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Полный список модификаций сервера Bless.tree с быстрым поиском по названию и назначению.
            </p>
          </div>
          <div className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
            Показано: <strong className="text-white">{filteredMods.length}</strong> / {MODS_CATALOG.length}
          </div>
        </div>

        <div className="relative flex items-center bg-[#070B16] border border-blue-950 focus-within:border-cyan-400 rounded-xl transition-colors">
          <Search className="w-4 h-4 text-slate-500 ml-3.5 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Поиск мода (Ad Astra, Mekanism, YUNG, Farmer's Delight, Ferrite...)..."
            className="w-full py-2.5 px-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none bg-transparent"
            aria-label="Поиск модов в каталоге"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="p-2 mr-1 text-slate-500 hover:text-slate-200 cursor-pointer"
              aria-label="Очистить поиск"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {FILTER_TAGS.map(({ tag, label }) => {
            const isActive = activeFilter === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveFilter(tag)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                  isActive
                    ? 'bg-[#1E5BFF] text-white'
                    : 'bg-[#070B16] text-slate-400 hover:text-slate-100 border border-blue-950'
                }`}
              >
                {label} <span className="opacity-70 ml-1">{countByTag[tag] || 0}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredMods.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-blue-900 p-12 text-center bg-[#0D1324]">
          <p className="text-sm text-slate-400 mb-4">
            По запросу «{searchQuery}» ничего не найдено.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveFilter('#ALL');
            }}
            className="px-4 py-2 rounded-lg bg-[#1E5BFF] hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer"
          >
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredMods.map((mod) => (
            <article
              key={mod.id}
              className="rounded-xl bg-[#0D1324] border border-blue-950 hover:border-blue-600/60 p-4 flex flex-col justify-between gap-2.5 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="font-semibold text-sm sm:text-base text-white truncate">
                    {mod.name}
                  </h3>
                  <span className="font-mono text-[10px] text-cyan-400 shrink-0">
                    {mod.category.replace('#', '')}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {mod.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
