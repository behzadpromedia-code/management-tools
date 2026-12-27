import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

test('.gitignore exists and excludes secret files', () => {
  const gi = fs.readFileSync(path.join(root, '.gitignore'), 'utf8');
  assert.match(gi, /^\.env$/m);
  assert.match(gi, /node_modules/);
  assert.match(gi, /app-config\.local\.js/);
});

test('manifest.json is valid JSON and references existing icon', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
  assert.ok(manifest.name);
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0);
  for (const icon of manifest.icons) {
    assert.ok(fs.existsSync(path.join(root, icon.src)), `Missing icon: ${icon.src}`);
  }
});

test('index.html references only existing local assets', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const refs = [...html.matchAll(/(?:src|href)="(assets\/[^"?#]+|manifest\.json)"/g)].map(m => m[1]);
  assert.ok(refs.length > 10, 'Expected local asset references in index.html');
  for (const rel of new Set(refs)) {
    assert.ok(fs.existsSync(path.join(root, rel)), `Missing asset referenced by index.html: ${rel}`);
  }
});

test('index.html has SEO metadata, theme support, and optimized WebP hero image', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /<meta name="description"/);
  assert.match(html, /<meta property="og:title"/);
  assert.match(html, /<meta property="og:image" content="assets\/executive-dashboard\.jpg"/);
  assert.match(html, /<link rel="icon"/);
  assert.match(html, /<link rel="manifest" href="manifest\.json"/);
  assert.match(html, /assets\/executive-dashboard\.webp/);
  assert.match(html, /data-theme="visual"/);
  assert.doesNotMatch(html, /executive-dashboard\.png/);
});

test('index.html dynamic renderers escape user input and avoid full re-render on number input', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /function escHtml\(/);
  assert.doesNotMatch(html, /oninput="BSC_STATE\[[^\]]+\]\.(plan|fact)=[^"]*renderBsc\(\)/);
  assert.doesNotMatch(html, /oninput="KPI_STATE\[[^\]]+\]\.(plan|fact)=[^"]*renderKpi\(\)/);
  assert.doesNotMatch(html, /oninput="OKR_STATE\[[^\]]+\]\.progress=[^"]*renderOkr\(\)/);
  assert.doesNotMatch(html, /oninput="BUDGET_STATE\[[^\]]+\]\.(plan|fact)=[^"]*renderBudget\(\)/);
  assert.doesNotMatch(html, /oninput="TIMELOG_STATE\[[^\]]+\]\.minutes=[^"]*renderTimelog\(\)/);
});

test('profile-wizard.js registers reliability adapter', () => {
  const code = fs.readFileSync(path.join(root, 'assets/profile-wizard.js'), 'utf8');
  assert.match(code, /MGMT_RELIABILITY_ADAPTERS\.profileWizard/);
});

test('cloud-sync.js keeps cloud disabled by default and implements inFlight + checksum + conflict', () => {
  const cfg = fs.readFileSync(path.join(root, 'assets/app-config.js'), 'utf8');
  const sync = fs.readFileSync(path.join(root, 'assets/cloud-sync.js'), 'utf8');
  assert.match(cfg, /enabled\s*:\s*false/);
  assert.match(sync, /inFlight/);
  assert.match(sync, /snapshotChecksum/);
  assert.match(sync, /management:cloud-conflict/);
  assert.match(sync, /resolveConflict/);
});

test('database migrations exist and contain no secret keys', () => {
  const m1 = fs.readFileSync(path.join(root, 'database/001_initial_schema.sql'), 'utf8');
  const m2 = fs.readFileSync(path.join(root, 'database/002_hardening.sql'), 'utf8');
  assert.match(m1, /enable row level security/i);
  assert.match(m2, /is_editor\(\)/);
  assert.match(m2, /log_admin_audit\(\)/);
  assert.match(m2, /prune_workspace_versions/);
  assert.match(m2, /save_workspace_versioned/);
  assert.doesNotMatch(m1 + m2, /service_role_secret|eyJhbGciOi/);
});

test('legacy executive-dashboard.png has been replaced by lightweight formats', () => {
  assert.ok(fs.existsSync(path.join(root, 'assets/executive-dashboard.webp')));
  assert.ok(fs.existsSync(path.join(root, 'assets/executive-dashboard.jpg')));
  const webpSize = fs.statSync(path.join(root, 'assets/executive-dashboard.webp')).size;
  assert.ok(webpSize < 250 * 1024, `Expected WebP < 250 KB, got ${webpSize} bytes`);
});

test('no HTML duplicate bloat in legacy redirect files', () => {
  for (const name of ['instrumenty-menedzhmenta_visual.html', 'instrumenty-menedzhmenta_15.html']) {
    const size = fs.statSync(path.join(root, name)).size;
    assert.ok(size < 2048, `Expected ${name} to be a tiny redirect stub, got ${size} bytes`);
  }
});

test('sw.js precache URLs all exist on disk', () => {
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  const block = sw.match(/PRECACHE_URLS\s*=\s*\[([\s\S]*?)\];/);
  assert.ok(block, 'PRECACHE_URLS not found in sw.js');
  const urls = [...block[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
  for (const u of urls) {
    if (u === './') continue;
    const rel = u.replace(/^\.\//, '');
    assert.ok(fs.existsSync(path.join(root, rel)), `Missing precached file in sw.js: ${rel}`);
  }
});

test('Design v2 assets are wired with Cyrillic fonts, dark mode, Ctrl+K, and print styles', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(root, 'assets/design-v2.css'), 'utf8');
  const js = fs.readFileSync(path.join(root, 'assets/design-v2.js'), 'utf8');
  assert.match(html, /family=Manrope/);
  assert.match(html, /family=JetBrains\+Mono/);
  assert.match(html, /assets\/design-v2\.css/);
  assert.match(html, /assets\/design-v2\.js/);
  assert.match(html, /data-color-scheme|colorScheme/);
  assert.match(css, /data-color-scheme="dark"/);
  assert.match(css, /--ok:/);
  assert.match(css, /--warn:/);
  assert.match(css, /--danger:/);
  assert.match(css, /@media print/);
  assert.match(css, /tabular-nums/);
  assert.match(js, /v2CmdBackdrop/);
  assert.match(js, /v2ChartTooltip/);
  assert.match(js, /toggleColorScheme/);
});

test('RTL Persian formulas enforce strict LTR isolation and zero letter-spacing', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(root, 'assets/design-v2.css'), 'utf8');
  assert.match(html, /class="calc-line" dir="ltr"/);
  assert.match(html, /<bdi>/);
  assert.match(css, /html\[dir="rtl"\] \.calc-line[\s\S]*direction:ltr/);
  assert.match(css, /html\[dir="rtl"\] \.calc-panel-title[\s\S]*letter-spacing:0/);
  assert.doesNotMatch(html, /\.calc-line[\s\S]{0,120}unicode-bidi:plaintext/);
});
