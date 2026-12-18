export type ModCategory =
  | '#SPACE'
  | '#TECH'
  | '#WORLD_MOBS'
  | '#FOOD_DECOR'
  | '#PERFORMANCE'
  | '#QOL_UI'
  | '#LIBS';

export type FilterTag = '#ALL' | ModCategory;

export interface ModEntry {
  id: string;
  name: string;
  category: ModCategory;
  summary: string;
}

export interface RemovedModEntry {
  name: string;
  reason?: string;
}

export interface ChangelogRelease {
  id: string;
  version: string;
  date: string;
  title: string;
  added: string[];
  removed: RemovedModEntry[];
  modified: string[];
  isCustom?: boolean;
}

export interface DiffResult {
  added: string[];
  removed: { name: string; version?: string; reason: string }[];
  modified: { name: string; fromVersion: string; toVersion: string }[];
  unchangedCount: number;
}
