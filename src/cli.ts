import { parseArgs } from './args.ts';
import { add } from './commands/add.ts';
import { exportNotes } from './commands/export.ts';
import { list } from './commands/list.ts';
import { search } from './commands/search.ts';
import { loadConfig } from './config.ts';

const { command, words, flags } = parseArgs(process.argv.slice(2));
const { pageSize, storePath } = loadConfig();

const commands: Record<string, () => string> = {
  add: () => add(storePath, words, flags.tag ?? ''),
  list: () => list(storePath, Number(flags.page ?? 1), pageSize),
  search: () => search(storePath, words.join(' ')),
  export: () => exportNotes(storePath),
};

const run = commands[command];
if (!run) {
  console.error(`Unknown command: ${command}`);
  process.exit(1);
}
console.log(run());
