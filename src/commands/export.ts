import { toCsv } from '../format.ts';
import { readNotes } from '../store.ts';

export function exportNotes(path: string): string {
  return toCsv(readNotes(path));
}
