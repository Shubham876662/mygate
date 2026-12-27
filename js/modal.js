'use strict';

      /* =====================================================================
         7. MODAL LOGIC (Add Question & JSON Import/Export)
         ===================================================================== */
      function populateModalDropdowns() {
        const secSel = document.getElementById('fSection');
        if (!secSel) return;
        secSel.innerHTML = SYLLABUS_SECTIONS.map((s) => `<option value="${s.id}">${s.code}. ${escapeHtml(s.name)}</option>`).join('');
        syncSubtopicDropdown();
        renderModalAnswerButtons();
      }

      function syncSubtopicDropdown() {
        const secId = document.getElementById('fSection')?.value || SYLLABUS_SECTIONS[0].id;
        const sec = SYLLABUS_SECTIONS.find((s) => s.id === secId) || SYLLABUS_SECTIONS[0];
        const subSel = document.getElementById('fSubtopic');
        if (subSel) {
          subSel.innerHTML = sec.subtopics.map((st) => `<option value="${escapeHtml(st)}">${escapeHtml(st)}</option>`).join('');
        }
      }

      function renderModalAnswerButtons() {
        const type = document.getElementById('fType')?.value || 'MCQ';
        const optWrap = document.getElementById('fOptionsWrap');
        const natWrap = document.getElementById('fNatWrap');
        const hint = document.getElementById('fAnsHint');
        const btnWrap = document.getElementById('fAnswerButtons');

        if (optWrap) optWrap.classList.toggle('hidden', type === 'NAT');
        if (natWrap) natWrap.classList.toggle('hidden', type !== 'NAT');
        if (hint) hint.textContent = type === 'MSQ' ? '(Toggle all correct options)' : '(Single choice)';

        if (btnWrap && type !== 'NAT') {
          btnWrap.innerHTML = ['A', 'B', 'C', 'D'].map((k) => {
            const active = type === 'MCQ' ? state.formMcqAns === k : state.formMsqAns.includes(k);
            const cls = active
              ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100'
              : 'border-zinc-300 text-zinc-700 dark:border-zinc-700 dark:text-zinc-300';
            return `<button type="button" data-form-ans="${k}" class="px-3.5 py-1.5 text-xs font-mono font-semibold rounded-md border ${cls}">${k}</button>`;
          }).join('');
        }
      }

      function setModalTab(tab) {
        state.modalTab = tab;
        const addBtn = document.getElementById('tabAddBtn');
        const impBtn = document.getElementById('tabImportBtn');
        const addForm = document.getElementById('addQuestionForm');
        const impPanel = document.getElementById('importPanel');

        const activeCls = 'border-zinc-900 text-zinc-900 dark:border-zinc-100 dark:text-zinc-100';
        const idleCls = 'border-transparent text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200';

        if (addBtn) addBtn.className = `px-3 py-2 text-xs sm:text-sm font-medium border-b-2 transition-colors ${tab === 'add' ? activeCls : idleCls}`;
        if (impBtn) impBtn.className = `px-3 py-2 text-xs sm:text-sm font-medium border-b-2 transition-colors ${tab === 'import' ? activeCls : idleCls}`;
        if (addForm) addForm.classList.toggle('hidden', tab !== 'add');
        if (impPanel) impPanel.classList.toggle('hidden', tab !== 'import');
      }

      function showBanner(elId, ok, text) {
        const el = document.getElementById(elId);
        if (!el) return;
        el.textContent = text;
        el.className = `p-3 rounded-md text-xs font-medium border ${
          ok
            ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/60 dark:border-emerald-800 dark:text-emerald-300'
            : 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/60 dark:border-rose-800 dark:text-rose-300'
        }`;
      }
