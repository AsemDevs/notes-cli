export interface Args {
  command: string;
  words: string[];
  flags: Record<string, string>;
}

export function parseArgs(argv: string[]): Args {
  const [command = 'list', ...rest] = argv;
  const words: string[] = [];
  const flags: Record<string, string> = {};
  for (const arg of rest) {
    const [name, value] = arg.split('=');
    if (name.startsWith('--')) flags[name.slice(2)] = value ?? 'true';
    else words.push(name);
  }
  return { command, words, flags };
}
