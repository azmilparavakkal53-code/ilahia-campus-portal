const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

function readReleaseNotes() {
  try {
    const output = execFileSync('git', ['log', '-30', '--format=%H%x1f%aI%x1f%s%x1e', '--no-merges'], {
      cwd: __dirname, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 5000
    });
    const entries = output.split('\x1e').map(record => {
      const [id, date, title] = record.trim().split('\x1f');
      return id && date && title ? { id, date, title } : null;
    }).filter(Boolean);
    if (entries.length) return entries;
  } catch {}
  let entries = [];
  try {
    const saved = JSON.parse(fs.readFileSync(path.join(__dirname, 'release-notes.json'), 'utf8'));
    if (Array.isArray(saved)) entries = saved;
  } catch {}
  const id = process.env.RENDER_GIT_COMMIT || '';
  if (id && entries[0]?.id !== id) {
    entries = [{ id, date: '', title: process.env.RENDER_GIT_COMMIT_MESSAGE || 'Latest portal update' }, ...entries];
  }
  return entries;
}
let cachedNotes;
function getReleaseNotes() {
  if (!cachedNotes) cachedNotes = readReleaseNotes();
  return cachedNotes;
}
if (require.main === module) {
  fs.writeFileSync(path.join(__dirname, 'release-notes.json'), JSON.stringify(getReleaseNotes(), null, 2));
}
module.exports = { getReleaseNotes };
