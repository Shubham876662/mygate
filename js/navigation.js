'use strict';

      /* =====================================================================
         6. NAVIGATION, INTERACTIONS & EVENT DELEGATION
         ===================================================================== */
      function navigateTo(viewId) {
        state.activeView = viewId;
        state.selectedSubtopic = 'ALL';
        state.collapsedGroups = {};
        document.getElementById('mobileDrawer')?.classList.add('hidden');
        renderApp();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      function clearAllFilters() {
        state.searchQuery = '';
        state.yearFilter = 'ALL';
        state.typeFilter = 'ALL';
        state.marksFilter = 'ALL';
        state.selectedSubtopic = 'ALL';
        const searchEl = document.getElementById('globalSearch');
        if (searchEl) searchEl.value = '';
        renderApp();
      }

      function rerenderSingleCard(qId) {
        const cardEl = document.getElementById(`card-${qId}`);
        if (!cardEl) { renderApp(); return; }
        const q = state.questions.find((item) => item.id === qId);
        if (!q) return;
        const badgeText = cardEl.querySelector('span')?.textContent || '#1';
        const idx = Math.max(0, parseInt(badgeText.replace('#', ''), 10) - 1);
        const temp = document.createElement('div');
        temp.innerHTML = renderQuestionCardHtml(q, idx).trim();
        cardEl.replaceWith(temp.firstElementChild);
      }
