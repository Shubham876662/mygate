'use strict';

      /* =====================================================================
         8. BOOTSTRAP & EVENT LISTENERS
         ===================================================================== */
      function init() {
        loadState();
        applyTheme();
        populateModalDropdowns();
        setModalTab('add');
        renderApp();

        // Top Bar Actions
        document.getElementById('brandHomeBtn')?.addEventListener('click', () => navigateTo('overview'));
        document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
          state.dark = !state.dark;
          applyTheme();
        });

        // Mobile Drawer
        const drawer = document.getElementById('mobileDrawer');
        document.getElementById('mobileMenuBtn')?.addEventListener('click', () => drawer?.classList.remove('hidden'));
        document.getElementById('closeMobileDrawerBtn')?.addEventListener('click', () => drawer?.classList.add('hidden'));
        document.getElementById('mobileDrawerBackdrop')?.addEventListener('click', () => drawer?.classList.add('hidden'));

        // Global Search
        const searchEl = document.getElementById('globalSearch');
        searchEl?.addEventListener('input', (e) => {
          state.searchQuery = e.target.value;
          if (state.searchQuery.trim().length > 0 && state.activeView === 'overview') {
            state.activeView = 'all';
          }
          renderApp();
        });
        document.getElementById('clearSearchBtn')?.addEventListener('click', () => {
          state.searchQuery = '';
          if (searchEl) { searchEl.value = ''; searchEl.focus(); }
          renderApp();
        });

        // Keyboard shortcuts ("/" focuses search, Escape closes modal/drawer)
        window.addEventListener('keydown', (e) => {
          if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
            e.preventDefault();
            searchEl?.focus();
          } else if (e.key === 'Escape') {
            document.getElementById('manageModal')?.classList.add('hidden');
            drawer?.classList.add('hidden');
          }
        });

        // Delegated Click Handler for Sidebar & Main Workspace
        document.addEventListener('click', (e) => {
          const target = e.target.closest('button, [data-nav]');
          if (!target) return;

          if (target.dataset.nav) {
            navigateTo(target.dataset.nav);
            return;
          }

          if (target.dataset.subtopic) {
            const st = target.dataset.subtopic;
            state.selectedSubtopic = state.selectedSubtopic === st ? 'ALL' : st;
            renderApp();
            return;
          }

          if (target.dataset.toggleGroup) {
            const g = target.dataset.toggleGroup;
            state.collapsedGroups[g] = !state.collapsedGroups[g];
            renderApp();
            return;
          }

          if (target.id === 'toolbarClearFiltersBtn' || target.id === 'emptyClearFiltersBtn') {
            clearAllFilters();
            return;
          }

          if (target.id === 'toggleAllSolutionsBtn') {
            state.showAllSolutions = !state.showAllSolutions;
            Object.values(state.userAttempts).forEach((att) => { att.showSol = state.showAllSolutions; });
            renderApp();
            return;
          }

          if (target.dataset.selectOpt) {
            const qId = target.dataset.selectOpt;
            const key = target.dataset.optKey;
            const q = state.questions.find((item) => item.id === qId);
            if (!q) return;
            const att = getAttempt(qId);
            att.checked = null;
            if (q.type === 'MCQ') {
              att.mcq = key;
            } else if (q.type === 'MSQ') {
              att.msq = att.msq.includes(key) ? att.msq.filter((k) => k !== key) : [...att.msq, key];
            }
            rerenderSingleCard(qId);
            return;
          }

          if (target.dataset.checkQ) {
            const qId = target.dataset.checkQ;
            const q = state.questions.find((item) => item.id === qId);
            if (!q) return;
            const att = getAttempt(qId);
            const ok = checkAnswer(q, att);
            att.checked = ok ? 'correct' : 'wrong';
            att.showSol = true;
            state.solvedMap[qId] = att.checked;
            saveSolved();
            rerenderSingleCard(qId);
            return;
          }

          if (target.dataset.toggleSol) {
            const qId = target.dataset.toggleSol;
            const att = getAttempt(qId);
            att.showSol = !(att.showSol || state.showAllSolutions);
            rerenderSingleCard(qId);
            return;
          }

          if (target.dataset.resetQ) {
            const qId = target.dataset.resetQ;
            state.userAttempts[qId] = { mcq: null, msq: [], nat: '', checked: null, showSol: false };
            rerenderSingleCard(qId);
            return;
          }

          if (target.dataset.bookmarkQ) {
            const qId = target.dataset.bookmarkQ;
            const wasBookmarked = state.bookmarks.includes(qId);
            state.bookmarks = wasBookmarked
              ? state.bookmarks.filter((id) => id !== qId)
              : [...state.bookmarks, qId];
            saveBookmarks();
            showToast(wasBookmarked ? 'Removed from bookmarks' : 'Question bookmarked');
            if (state.activeView === 'bookmarks') renderApp();
            else {
              rerenderSingleCard(qId);
              const stats = computeSectionStats();
              const sbHtml = buildSidebarHtml(stats);
              const desktopSb = document.getElementById('desktopSidebar');
              const mobileSb = document.getElementById('mobileSidebar');
              if (desktopSb) desktopSb.innerHTML = sbHtml;
              if (mobileSb) mobileSb.innerHTML = sbHtml;
            }
            return;
          }

          if (target.dataset.copyQ) {
            const q = state.questions.find((item) => item.id === target.dataset.copyQ);
            if (!q) return;
            const opts = q.options ? '\n' + q.options.map((o) => `(${o.key}) ${o.text}`).join('\n') : '';
            const txt = `[GATE ${q.year} ${q.paper} ${q.qno} | ${q.type} | ${q.marks}M]\n${q.question}${q.code ? '\n\n' + q.code : ''}${opts}`;
            if (copyToClipboard(txt)) showToast('Question copied to clipboard');
            return;
          }

          if (target.dataset.formAns) {
            const k = target.dataset.formAns;
            const type = document.getElementById('fType')?.value;
            if (type === 'MCQ') state.formMcqAns = k;
            else {
              state.formMsqAns = state.formMsqAns.includes(k)
                ? state.formMsqAns.filter((x) => x !== k)
                : [...state.formMsqAns, k];
            }
            renderModalAnswerButtons();
          }
        });

        // Delegated Change & Input Handlers (Filters & NAT Typing)
        document.addEventListener('change', (e) => {
          const id = e.target.id;
          if (id === 'yearFilterSel') { state.yearFilter = e.target.value; renderApp(); }
          else if (id === 'typeFilterSel') { state.typeFilter = e.target.value; renderApp(); }
          else if (id === 'marksFilterSel') { state.marksFilter = e.target.value; renderApp(); }
          else if (id === 'fSection') { syncSubtopicDropdown(); }
          else if (id === 'fType') { renderModalAnswerButtons(); }
        });

        document.addEventListener('input', (e) => {
          const qId = e.target.dataset?.natInput;
          if (!qId) return;
          const att = getAttempt(qId);
          att.nat = e.target.value;
          att.checked = null;
          const checkBtn = document.querySelector(`button[data-check-q="${CSS.escape(qId)}"]`);
          if (checkBtn) checkBtn.disabled = att.nat.trim().length === 0;
        });

        document.addEventListener('keydown', (e) => {
          const qId = e.target.dataset?.natInput;
          if (qId && e.key === 'Enter' && e.target.value.trim().length > 0) {
            const q = state.questions.find((item) => item.id === qId);
            if (!q) return;
            const att = getAttempt(qId);
            const ok = checkAnswer(q, att);
            att.checked = ok ? 'correct' : 'wrong';
            att.showSol = true;
            state.solvedMap[qId] = att.checked;
            saveSolved();
            rerenderSingleCard(qId);
          }
        });

        // Manage Modal Controls
        const modal = document.getElementById('manageModal');
        document.getElementById('openManageBtn')?.addEventListener('click', () => modal?.classList.remove('hidden'));
        document.getElementById('closeManageBtn')?.addEventListener('click', () => modal?.classList.add('hidden'));
        modal?.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });
        document.getElementById('tabAddBtn')?.addEventListener('click', () => setModalTab('add'));
        document.getElementById('tabImportBtn')?.addEventListener('click', () => setModalTab('import'));

        // Add Single Question Form Submit
        document.getElementById('addQuestionForm')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const sectionId = document.getElementById('fSection').value;
          const subtopic = document.getElementById('fSubtopic').value;
          const year = Number(document.getElementById('fYear').value) || 2020;
          const paper = document.getElementById('fPaper').value.trim() || 'CS';
          const qno = document.getElementById('fQno').value.trim() || 'Q.1';
          const type = document.getElementById('fType').value;
          const marks = Number(document.getElementById('fMarks').value) || 1;
          const questionText = document.getElementById('fQuestion').value.trim();
          const codeText = document.getElementById('fCode').value.trim();
          const explanation = document.getElementById('fExplanation').value.trim();

          if (!questionText) {
            showBanner('addFormMsg', false, 'Please enter the full question text.');
            return;
          }

          let options = undefined;
          let answer;
          let natRange = undefined;

          if (type === 'NAT') {
            const natVal = document.getElementById('fNatAns').value.trim();
            if (!natVal) {
              showBanner('addFormMsg', false, 'Please enter the exact numerical answer.');
              return;
            }
            answer = natVal;
            if (!Number.isNaN(Number(natVal))) natRange = [Number(natVal), Number(natVal)];
          } else {
            const a = document.getElementById('fOptA').value.trim();
            const b = document.getElementById('fOptB').value.trim();
            const c = document.getElementById('fOptC').value.trim();
            const d = document.getElementById('fOptD').value.trim();
            if (!a || !b || !c || !d) {
              showBanner('addFormMsg', false, 'Please fill in all four options (A–D).');
              return;
            }
            if (type === 'MSQ' && state.formMsqAns.length === 0) {
              showBanner('addFormMsg', false, 'Select at least one correct option for MSQ.');
              return;
            }
            options = [{ key: 'A', text: a }, { key: 'B', text: b }, { key: 'C', text: c }, { key: 'D', text: d }];
            answer = type === 'MCQ' ? state.formMcqAns : [...state.formMsqAns].sort();
          }

          const newQ = {
            id: `${year}-${paper}-${qno.replace(/\s+/g, '')}-${Date.now()}`,
            year, paper, qno, sectionId, subtopic, type, marks,
            question: questionText,
            ...(codeText ? { code: codeText } : {}),
            ...(options ? { options } : {}),
            answer,
            ...(natRange ? { natRange } : {}),
            explanation: explanation || 'Added by user.'
          };

          state.questions.unshift(newQ);
          saveQuestions();
          renderApp();

          // Clear fields
          ['fQuestion', 'fCode', 'fOptA', 'fOptB', 'fOptC', 'fOptD', 'fNatAns', 'fExplanation'].forEach((fid) => {
            const el = document.getElementById(fid);
            if (el) el.value = '';
          });
          showBanner('addFormMsg', true, `Saved GATE ${year} ${paper} ${qno} under ${subtopic}.`);
          showToast('Question added to hub');
        });

        // Export JSON
        document.getElementById('exportJsonBtn')?.addEventListener('click', () => {
          const blob = new Blob([JSON.stringify(state.questions, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `gatequestionhub-bank-${state.questions.length}q.json`;
          a.click();
          URL.revokeObjectURL(url);
        });

        // Load JSON File
        document.getElementById('jsonFileInput')?.addEventListener('change', (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (ev) => {
            const ta = document.getElementById('jsonTextarea');
            if (ta) ta.value = String(ev.target?.result || '');
            showBanner('importMsg', true, `Loaded "${file.name}". Click Import & Merge to add.`);
          };
          reader.readAsText(file);
        });

        // Import JSON
        document.getElementById('importJsonBtn')?.addEventListener('click', () => {
          const ta = document.getElementById('jsonTextarea');
          const raw = ta?.value.trim() || '';
          if (!raw) return;
          try {
            const parsed = JSON.parse(raw);
            const arr = Array.isArray(parsed) ? parsed : [parsed];
            const valid = arr.filter((x) => x && typeof x.question === 'string' && typeof x.sectionId === 'string' && ['MCQ', 'MSQ', 'NAT'].includes(x.type));
            if (valid.length === 0) {
              showBanner('importMsg', false, 'No valid questions found. Each entry needs sectionId, type (MCQ/MSQ/NAT), year, question, and answer.');
              return;
            }
            const existingIds = new Set(state.questions.map((q) => q.id));
            const toAdd = valid
              .map((item, idx) => ({
                id: item.id || `imp-${Date.now()}-${idx}`,
                year: Number(item.year) || 2020,
                paper: item.paper || 'CS',
                qno: item.qno || `Q.${idx + 1}`,
                sectionId: item.sectionId,
                subtopic: item.subtopic || (SYLLABUS_SECTIONS.find((s) => s.id === item.sectionId)?.subtopics[0] || 'General'),
                type: item.type,
                marks: Number(item.marks) || 1,
                question: item.question,
                code: item.code,
                table: item.table,
                options: item.options,
                answer: item.answer,
                natRange: item.natRange,
                explanation: item.explanation || 'Imported question.'
              }))
              .filter((item) => !existingIds.has(item.id));

            state.questions = [...toAdd, ...state.questions];
            saveQuestions();
            renderApp();
            if (ta) ta.value = '';
            showBanner('importMsg', true, `Imported ${toAdd.length} new question(s) into gatequestionhub.`);
          } catch (err) {
            showBanner('importMsg', false, 'Invalid JSON syntax. Please check your formatting.');
          }
        });

        // Inline Reset Bank Confirmation
        const resetBtn = document.getElementById('showResetConfirmBtn');
        const resetBox = document.getElementById('resetConfirmBox');
        resetBtn?.addEventListener('click', () => {
          resetBtn.classList.add('hidden');
          resetBox?.classList.remove('hidden');
        });
        document.getElementById('cancelResetBtn')?.addEventListener('click', () => {
          resetBox?.classList.add('hidden');
          resetBtn?.classList.remove('hidden');
        });
        document.getElementById('confirmResetBtn')?.addEventListener('click', () => {
          state.questions = [...INITIAL_QUESTIONS];
          saveQuestions();
          renderApp();
          resetBox?.classList.add('hidden');
          resetBtn?.classList.remove('hidden');
          showBanner('importMsg', true, 'Restored the default 20-paper GATE CS bank.');
        });
      }

      document.addEventListener('DOMContentLoaded', init);
