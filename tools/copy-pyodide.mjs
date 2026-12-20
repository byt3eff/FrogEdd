// Pyodide (tarayıcıda Python) dosyalarını vendor/pyodide klasörüne kopyalar; uygulama internetsiz çalışır.
import { cpSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'node_modules', 'pyodide');
const dst = join(root, 'vendor', 'pyodide');
if (!existsSync(src)) { console.log('pyodide paketi yok, atlanıyor'); process.exit(0); }
mkdirSync(dst, { recursive: true });
for (const f of ['pyodide.js', 'pyodide.asm.js', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json']) cpSync(join(src, f), join(dst, f));
console.log('Pyodide → vendor/pyodide');
