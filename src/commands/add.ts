import { nextId, readNotes, writeNotes } from '../store.ts';

export function add(path: string, words: string[], tag: string): string {
  const text = words.join(' ').trim();
  if (!text) throw new Error('add needs the note text');
  const notes = readNotes(path);
  const id = nextId(notes);
  writeNotes(path, [...notes, { id, text, tag }]);
  return `Saved note ${id}`;
}
