import { state, commit, replaceState, resetAnswers, resetAll, exportData } from '../store.js';
import { icon } from '../icons.js';
import { esc } from '../util.js';
import { shell, sidebar, applyTheme, mountGroupToggles } from '../layout.js';
import { toast, confirmDialog, downloadFile, pickFile } from '../ui.js';

export function renderSettings() {
  const st = state.settings;
  const main = `<div class="quiz-wrap settings">
    <h1 class="page-h1">Settings</h1>
    <section class="card"><h3>General</h3>
      <label class="row-toggle"><span>Dark theme</span><input type="checkbox" data-s="dark" ${st.theme === 'dark' ? 'checked' : ''}></label>
    </section>
    <section class="card"><h3>Backup</h3>
      <p class="muted small">Save your quizzes to a file and move them to another computer.</p>
      <div class="btn-row"><button class="btn" data-a="export">${icon('download', 16)} Save Backup</button><button class="btn" data-a="import">${icon('upload', 16)} Load Backup</button></div>
    </section>
    <section class="card"><h3>Reset</h3>
      <div class="btn-row"><button class="btn" data-a="answers">${icon('reset', 16)} Reset My Answers</button><button class="btn btn-danger-outline" data-a="all">${icon('trash', 16)} Restore Built-in Quizzes</button></div>
      <p class="muted small">"Reset My Answers" does not delete quizzes; it clears the ✓ marks and the My Mistakes list.</p>
    </section></div>`;
  return { html: shell(sidebar({ mode: 'settings' }), main, 'settings'), mount };
}

function mount(root) {
  mountGroupToggles(root);
  root.querySelectorAll('[data-s]').forEach((inp) => inp.addEventListener('change', () => {
    const k = inp.dataset.s;
    if (k === 'dark') { state.settings.theme = inp.checked ? 'dark' : 'light'; applyTheme(); }
    commit({ silent: true });
    toast('Saved', 'ok', 1500);
  }));
  const acts = {
    export: () => downloadFile(`quiz-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(exportData(), null, 1)),
    import: async () => {
      const txt = await pickFile();
      if (!txt) return;
      try {
        const data = JSON.parse(txt);
        if (!Array.isArray(data.questions)) throw new Error('This is not a quiz backup');
        if (!(await confirmDialog({ title: 'Load backup', body: `The backup has ${data.questions.length} questions. Your current quizzes will be replaced with it.`, ok: 'Load', danger: true }))) return;
        replaceState(data); applyTheme(); toast('Backup loaded', 'ok');
      } catch (e) { toast('Could not read the file: ' + esc(e.message), 'bad'); }
    },
    answers: async () => {
      if (!(await confirmDialog({ title: 'Reset answers', body: 'All your answers and the My Mistakes list will be deleted. Quizzes stay.', ok: 'Reset' }))) return;
      resetAnswers(); toast('Answers reset');
    },
    all: async () => {
      if (!(await confirmDialog({ title: 'Restore built-in quizzes', body: 'All quizzes you added or changed will be deleted and the built-in Selim, Lab and Practice quizzes will be loaded again. Save a backup first. This cannot be undone.', ok: 'Delete All', danger: true }))) return;
      resetAll(); toast('Built-in quizzes restored');
    },
  };
  root.querySelectorAll('[data-a]').forEach((b) => b.addEventListener('click', () => acts[b.dataset.a]()));
}
