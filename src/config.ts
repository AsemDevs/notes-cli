import { readFileSync } from 'node:fs';

export interface Config {
  pageSize: number;
  storePath: string;
}

/** Settings from notes.config.json, with NOTES_FILE taking priority for the store. */
export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  const file = new URL('../notes.config.json', import.meta.url);
  const raw = JSON.parse(readFileSync(file, 'utf8')) as Config;
  return { pageSize: raw.pageSize, storePath: env.NOTES_FILE ?? raw.storePath };
}
