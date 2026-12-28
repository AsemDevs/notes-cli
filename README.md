# notes-cli

Keep short notes from the terminal. Needs Node 24. No dependencies.

```
node src/cli.ts add "Buy oat milk" --tag=home
node src/cli.ts list --page=2
node src/cli.ts search milk
node src/cli.ts export
```

- `add` saves the text exactly as typed.
- `list` shows the newest notes last, `pageSize` per page.
- `search` ignores letter case.
- `export` writes CSV.

Settings are in `notes.config.json`. `NOTES_FILE` overrides where notes are stored.
