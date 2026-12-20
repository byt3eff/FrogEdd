// Uygulama içinde Python çalıştırma (Pyodide). Düzenleme ekranında doğru cevabı otomatik bulmak için.
// Önce uygulamayla gelen yerel kopya (vendor/pyodide), yoksa internetteki kopya kullanılır.
const SOURCES = [new URL('../vendor/pyodide/', import.meta.url).href, 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'];
let loading = null;

function loadFrom(base) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = base + 'pyodide.js';
    s.onload = () => window.loadPyodide({ indexURL: base }).then(resolve, reject);
    s.onerror = () => { s.remove(); reject(new Error('could not load: ' + base)); };
    document.head.appendChild(s);
  });
}

export function loadPython() {
  if (loading) return loading;
  loading = (async () => {
    for (const base of SOURCES) {
      try { return await loadFrom(base); } catch (e) { console.warn(e.message); }
    }
    throw new Error('Could not load the Python engine.');
  })();
  loading.catch(() => { loading = null; });
  return loading;
}

// Çıktıyı Python içinde yakalar: kısmi satırlar (print(..., end="")) ve boş satırlar kaybolmaz.
// Her çalıştırma ayrı bir geçici klasörde ve temiz bir isim alanında yapılır.
const HARNESS = `
import sys, io, os, tempfile
def __quiz_run(code):
    buf = io.StringIO()
    old_out, old_cwd = sys.stdout, os.getcwd()
    err = None
    try:
        os.chdir(tempfile.mkdtemp())
        sys.stdout = buf
        exec(compile(code, "<kod>", "exec"), {"__name__": "__main__"})
    except BaseException as e:
        err = f"{type(e).__name__}: {e}"
    finally:
        sys.stdout = old_out
        os.chdir(old_cwd)
    return buf.getvalue(), err
`;
let harnessReady = false;

export async function runPython(code) {
  const py = await loadPython();
  if (!harnessReady) { py.runPython(HARNESS); harnessReady = true; }
  const fn = py.globals.get('__quiz_run');
  const res = fn(code);
  const [out, err] = res.toJs();
  res.destroy();
  fn.destroy();
  const output = out.replace(/\n+$/, '');
  return err ? { ok: false, output, error: err } : { ok: true, output };
}
