'use strict';

      function loadState() {
        try {
          const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
          if (savedTheme === 'dark' || savedTheme === 'light') {
            state.dark = savedTheme === 'dark';
          } else {
            state.dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
          }
        } catch (e) {
          state.dark = false;
        }

        try {
          const savedQ = JSON.parse(localStorage.getItem(STORAGE_KEYS.QUESTIONS) || 'null');
          state.questions = Array.isArray(savedQ) && savedQ.length > 0 ? savedQ : [...INITIAL_QUESTIONS];
        } catch (e) {
          state.questions = [...INITIAL_QUESTIONS];
        }

        try {
          const savedB = JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKMARKS) || '[]');
          state.bookmarks = Array.isArray(savedB) ? savedB : [];
        } catch (e) {
          state.bookmarks = [];
        }

        try {
          const savedS = JSON.parse(localStorage.getItem(STORAGE_KEYS.SOLVED) || '{}');
          state.solvedMap = savedS && typeof savedS === 'object' ? savedS : {};
        } catch (e) {
          state.solvedMap = {};
        }
      }

      function saveQuestions() {
        try { localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(state.questions)); } catch (e) {}
      }
      function saveBookmarks() {
        try { localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(state.bookmarks)); } catch (e) {}
      }
      function saveSolved() {
        try { localStorage.setItem(STORAGE_KEYS.SOLVED, JSON.stringify(state.solvedMap)); } catch (e) {}
      }
