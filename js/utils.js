'use strict';

      /* =====================================================================
         4. UTILITY FUNCTIONS (Escaping, Storage, Clipboard, Answer Validation)
         ===================================================================== */
      function escapeHtml(str) {
        return String(str ?? '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }

      function applyTheme() {
        document.documentElement.classList.toggle('dark', state.dark);
        try { localStorage.setItem(STORAGE_KEYS.THEME, state.dark ? 'dark' : 'light'); } catch (e) {}
        const iconEl = document.getElementById('themeIcon');
        const labelEl = document.getElementById('themeLabel');
        if (iconEl) {
          iconEl.innerHTML = state.dark
            ? '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path stroke-linecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>'
            : '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
        }
        if (labelEl) labelEl.textContent = state.dark ? 'Light' : 'Dark';
      }

      let toastTimer = null;
      function showToast(msg) {
        const el = document.getElementById('toast');
        if (!el) return;
        el.textContent = msg;
        el.classList.remove('hidden');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.add('hidden'), 2200);
      }

      function copyToClipboard(text) {
        try {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          return true;
        } catch (e) {
          return false;
        }
      }

      function getAttempt(qId) {
        if (!state.userAttempts[qId]) {
          state.userAttempts[qId] = { mcq: null, msq: [], nat: '', checked: null, showSol: state.showAllSolutions };
        }
        return state.userAttempts[qId];
      }

      function checkAnswer(q, attempt) {
        if (q.type === 'MCQ') return attempt.mcq === q.answer;
        if (q.type === 'MSQ') {
          if (!Array.isArray(q.answer)) return false;
          return [...attempt.msq].sort().join(',') === [...q.answer].sort().join(',');
        }
        if (q.type === 'NAT') {
          const cleaned = String(attempt.nat || '').trim();
          if (!cleaned) return false;
          const num = Number(cleaned);
          if (Number.isNaN(num)) return cleaned === String(q.answer).trim();
          if (Array.isArray(q.natRange) && q.natRange.length === 2) {
            return num >= q.natRange[0] - 1e-6 && num <= q.natRange[1] + 1e-6;
          }
          return Math.abs(num - Number(q.answer)) < 1e-4;
        }
        return false;
      }

      function computeSectionStats() {
        const stats = {};
        SYLLABUS_SECTIONS.forEach((sec) => {
          stats[sec.id] = { total: 0, mcq: 0, msq: 0, nat: 0, subtopics: {} };
        });
        state.questions.forEach((q) => {
          const s = stats[q.sectionId];
          if (!s) return;
          s.total++;
          if (q.type === 'MCQ') s.mcq++;
          else if (q.type === 'MSQ') s.msq++;
          else if (q.type === 'NAT') s.nat++;
          s.subtopics[q.subtopic] = (s.subtopics[q.subtopic] || 0) + 1;
        });
        return stats;
      }

      function getFilteredQuestions() {
        const qLower = state.searchQuery.trim().toLowerCase();
        return state.questions
          .filter((q) => {
            if (state.activeView === 'bookmarks' && !state.bookmarks.includes(q.id)) return false;
            if (
              state.activeView !== 'overview' &&
              state.activeView !== 'all' &&
              state.activeView !== 'bookmarks' &&
              q.sectionId !== state.activeView
            ) return false;
            if (state.yearFilter !== 'ALL' && String(q.year) !== state.yearFilter) return false;
            if (state.typeFilter !== 'ALL' && q.type !== state.typeFilter) return false;
            if (state.marksFilter !== 'ALL' && String(q.marks) !== state.marksFilter) return false;
            if (state.selectedSubtopic !== 'ALL' && q.subtopic !== state.selectedSubtopic) return false;
            if (qLower) {
              const sec = SYLLABUS_SECTIONS.find((s) => s.id === q.sectionId);
              const hay = `${q.question} ${q.subtopic} ${sec ? sec.name : ''} ${q.year} ${q.paper} ${q.qno} ${q.code || ''} ${q.type}`.toLowerCase();
              if (!hay.includes(qLower)) return false;
            }
            return true;
          })
          .sort((a, b) => b.year - a.year || a.paper.localeCompare(b.paper) || a.qno.localeCompare(b.qno));
      }
