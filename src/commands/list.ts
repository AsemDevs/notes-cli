import { formatNote } from '../format.ts';
import { pageCount, paginate } from '../paginate.ts';
import { readNotes } from '../store.ts';

export function list(path: string, page: number, size: number): string {
  const notes = readNotes(path);
  const lines = paginate(notes, page, size).map(formatNote);
  return [...lines, `page ${page} of ${pageCount(notes.length, size)}`].join('\n');
}
