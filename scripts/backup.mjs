import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const backupsDir = path.join(root, 'backups');
const args = process.argv.slice(2);
const mode = args[0] || 'backup';

function sha256File(filePath) {
  const hash = crypto.createHash('sha256');
  hash.update(fs.readFileSync(filePath));
  return hash.digest('hex');
}

function timestamp() {
  return new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
}

if (mode === 'backup') {
  fs.mkdirSync(backupsDir, { recursive: true });
  const stamp = timestamp();
  const ref = execSync('git rev-parse --short HEAD', { cwd: root, encoding: 'utf8' }).trim();
  const outZip = path.join(backupsDir, `management-tools-${stamp}-${ref}.tar.gz`);
  execSync(`git archive --format=tar.gz -o "${outZip}" HEAD`, { cwd: root });
  const checksum = sha256File(outZip);
  const meta = {
    createdAt: new Date().toISOString(),
    gitCommit: ref,
    archive: path.basename(outZip),
    sizeBytes: fs.statSync(outZip).size,
    sha256: checksum
  };
  fs.writeFileSync(`${outZip}.json`, JSON.stringify(meta, null, 2) + '\n', 'utf8');
  console.log('Backup created:', JSON.stringify(meta, null, 2));
} else if (mode === 'verify') {
  const target = args[1];
  if (!target) {
    console.error('Usage: node scripts/backup.mjs verify <path-to-archive.tar.gz>');
    process.exit(1);
  }
  const archivePath = path.resolve(target);
  const metaPath = `${archivePath}.json`;
  if (!fs.existsSync(archivePath) || !fs.existsSync(metaPath)) {
    console.error('Archive or metadata file missing.');
    process.exit(1);
  }
  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
  const actual = sha256File(archivePath);
  if (actual !== meta.sha256) {
    console.error(`Checksum mismatch! Expected ${meta.sha256}, got ${actual}`);
    process.exit(1);
  }
  console.log('Backup verified OK:', meta.archive, meta.sha256);
} else {
  console.error('Usage: node scripts/backup.mjs [backup|verify <archive>]');
  process.exit(1);
}
