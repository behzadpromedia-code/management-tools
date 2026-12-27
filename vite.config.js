import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

const STATIC_FILES = ['manifest.json', 'sw.js', '_headers', '_redirects', 'robots.txt', 'sitemap.xml'];
const STATIC_DIRS = ['assets', 'admin'];

function copyStaticPlugin() {
  return {
    name: 'management-copy-static',
    closeBundle() {
      const root = process.cwd();
      const dist = path.join(root, 'dist');
      for (const file of STATIC_FILES) {
        const src = path.join(root, file);
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, path.join(dist, file));
        }
      }
      for (const dir of STATIC_DIRS) {
        const src = path.join(root, dir);
        const dst = path.join(dist, dir);
        if (fs.existsSync(src)) {
          fs.cpSync(src, dst, { recursive: true });
        }
      }
    }
  };
}

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      input: {
        main: path.resolve(process.cwd(), 'index.html')
      }
    }
  },
  server: {
    host: '127.0.0.1',
    port: 5173
  },
  plugins: [copyStaticPlugin()]
});
