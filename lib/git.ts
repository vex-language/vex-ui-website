import { execFileSync } from 'node:child_process';

let cache: Map<string, string> | undefined;

/// The date of the last commit that touched each file under content/, read
/// from git in one pass. Empty when git or the history is unavailable.
function commitDates() {
  if (cache) return cache;
  cache = new Map();
  try {
    const log = execFileSync('git', ['log', '--format=%x00%cI', '--name-only', '--', 'content'], {
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
    });
    for (const entry of log.split('\0').slice(1)) {
      const [date, ...files] = entry.trim().split('\n');
      for (const file of files) if (file && !cache.has(file)) cache.set(file, date);
    }
  } catch {}
  return cache;
}

/// `path` is relative to the repository root, such as `content/docs/index.mdx`.
export const lastModified = (path: string) => commitDates().get(path);
