import { formatNote } from '../format.ts';
import { readNotes } from '../store.ts';

export function search(path: string, term: string): string {
  const needle = term.toLowerCase();
  const hits = readNotes(path).filter((note) => note.text.includes(needle));
  return hits.length ? hits.map(formatNote).join('\n') : 'No matches';
}
