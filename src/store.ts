import { existsSync, readFileSync, writeFileSync } from 'node:fs';

export interface Note {
  id: number;
  text: string;
  tag: string;
}

export function readNotes(path: string): Note[] {
  if (!existsSync(path)) return [];
  return JSON.parse(readFileSync(path, 'utf8')) as Note[];
}

export function writeNotes(path: string, notes: Note[]): void {
  writeFileSync(path, JSON.stringify(notes, null, 2) + '\n');
}

export function nextId(notes: Note[]): number {
  return notes.reduce((max, note) => Math.max(max, note.id), 0) + 1;
}
