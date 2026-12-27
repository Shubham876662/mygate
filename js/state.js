'use strict';

      /* =====================================================================
         3. STORAGE KEYS & APPLICATION STATE
         ===================================================================== */
      const STORAGE_KEYS = {
        QUESTIONS: 'gatequestionhub_html_questions_v2',
        THEME: 'gatequestionhub_html_theme_v2',
        BOOKMARKS: 'gatequestionhub_html_bookmarks_v2',
        SOLVED: 'gatequestionhub_html_solved_v2'
      };

      const state = {
        dark: false,
        questions: [],
        bookmarks: [],
        solvedMap: {},
        userAttempts: {}, // { [qId]: { mcq: null, msq: [], nat: '', checked: null, showSol: false } }
        activeView: 'overview', // 'overview' | 'all' | 'bookmarks' | section.id
        searchQuery: '',
        yearFilter: 'ALL',
        typeFilter: 'ALL',
        marksFilter: 'ALL',
        selectedSubtopic: 'ALL',
        showAllSolutions: false,
        collapsedGroups: {},
        modalTab: 'add',
        formMcqAns: 'A',
        formMsqAns: ['A']
      };
