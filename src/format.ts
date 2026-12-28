import type { Note } from './store.ts';

export function formatNote(note: Note): string {
  const tag = note.tag ? ` [${note.tag}]` : '';
  return `${note.id}. ${note.text}${tag}`;
}

export function toCsv(notes: Note[]): string {
  const rows = notes.map((note) => [note.id, note.text, note.tag].join(','));
  return ['id,text,tag', ...rows].join('\n');
}
