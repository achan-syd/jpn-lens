import type {JlptLevel} from '@/services/dictionary-search';

const JLPT_LEVEL_CLASSES: Record<JlptLevel, string> = {
  5: 'border-blue-300 bg-blue-100 text-blue-800',
  4: 'border-green-300 bg-green-100 text-green-800',
  3: 'border-yellow-300 bg-yellow-100 text-yellow-800',
  2: 'border-orange-300 bg-orange-100 text-orange-800',
  1: 'border-red-300 bg-red-100 text-red-800',
};

export function toJlptLevelClass(level: JlptLevel): string {
  return JLPT_LEVEL_CLASSES[level];
}
