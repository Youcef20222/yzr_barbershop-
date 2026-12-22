import { DatabaseSync } from 'node:sqlite';
import { readFileSync, readdirSync } from 'node:fs';

const migrations = new URL('../drizzle/', import.meta.url);

export function openDatabase(path) {
  const db = new DatabaseSync(path);
  db.exec('PRAGMA busy_timeout = 4000');
  db.exec('PRAGMA journal_mode = WAL');
  db.exec('CREATE TABLE IF NOT EXISTS local_migrations (name TEXT PRIMARY KEY)');
  for (const name of readdirSync(migrations).filter((file) => file.endsWith('.sql')).sort()) {
    if (db.prepare('SELECT 1 FROM local_migrations WHERE name = ?').get(name)) continue;
    db.exec('BEGIN IMMEDIATE');
    try {
      if (!db.prepare('SELECT 1 FROM local_migrations WHERE name = ?').get(name)) {
        db.exec(readFileSync(new URL(name, migrations), 'utf8'));
        db.prepare('INSERT INTO local_migrations VALUES (?)').run(name);
      }
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      db.close();
      throw error;
    }
  }
  return {
    close: () => db.close(),
    prepare(sql) {
      const stmt = db.prepare(sql);
      function bound(args = []) {
        const indexed = /\?\d+/.test(sql);
        const params = indexed ? [Object.fromEntries(args.map((value, i) => [String(i + 1), value]))] : args;
        if (indexed) stmt.setAllowBareNamedParameters(true);
        return {
          first: async () => stmt.get(...params) ?? null,
          all: async () => ({ results: stmt.all(...params) }),
          run: async () => ({ meta: stmt.run(...params) })
        };
      }
      return { ...bound(), bind: (...args) => bound(args) };
    }
  };
}
