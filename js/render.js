'use strict';

      /* =====================================================================
         5. RENDERING — SIDEBAR, OVERVIEW, QUESTION GROUPS & CARDS
         ===================================================================== */
      function renderTypeBadge(type) {
        if (type === 'NAT') {
          return `<span title="Numerical Answer Type — Requires typing the numerical answer" class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-medium border bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/></svg>
            NAT · Type Answer
          </span>`;
        }
        if (type === 'MSQ') {
          return `<span title="Multiple Select Question — One or more options may be correct" class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-medium border bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="m9 12 2 2 4-4"/></svg>
            MSQ · Multi-Select
          </span>`;
        }
        return `<span title="Multiple Choice Question — Single correct option" class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-medium border bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/70">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>
          MCQ · Single Choice
        </span>`;
      }

      function buildSidebarHtml(stats) {
        const distinctSets = new Set(state.questions.map((q) => `${q.year}-${q.paper}`)).size;
        const navBtn = (id, label, count, iconSvg) => {
          const active = state.activeView === id;
          const cls = active
            ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white'
            : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800/70 dark:hover:text-white';
          const badgeCls = active
            ? 'bg-zinc-700 text-zinc-100'
            : 'bg-zinc-200/70 text-zinc-600 dark:bg-zinc-800/80 dark:text-zinc-400';
          return `<button type="button" data-nav="${id}" class="w-full flex items-center justify-between px-2.5 py-2 rounded-md text-sm font-medium transition-colors ${cls}">
            <span class="flex items-center gap-2.5 truncate">${iconSvg}<span class="truncate">${escapeHtml(label)}</span></span>
            ${count !== null ? `<span class="text-xs font-mono tabular-nums px-1.5 py-0.5 rounded ${badgeCls}">${count}</span>` : ''}
          </button>`;
        };

        const topicButtons = SYLLABUS_SECTIONS.map((sec) => {
          const active = state.activeView === sec.id;
          const cnt = stats[sec.id]?.total || 0;
          const cls = active
            ? 'bg-zinc-900 text-white font-semibold dark:bg-zinc-800 dark:text-white'
            : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800/60 dark:hover:text-white';
          const codeCls = active ? 'text-zinc-300' : 'text-zinc-400 dark:text-zinc-500';
          const badgeCls = active
            ? 'bg-zinc-700 text-zinc-100'
            : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800/90 dark:text-zinc-400';
          return `<button type="button" data-nav="${sec.id}" class="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-md text-left text-[13px] transition-colors ${cls}">
            <span class="flex items-center gap-2 min-w-0">
              <span class="font-mono text-[11px] shrink-0 w-5 ${codeCls}">${sec.code}</span>
              <span class="truncate">${escapeHtml(sec.shortName)}</span>
            </span>
            <span class="text-xs font-mono tabular-nums px-1.5 py-0.5 rounded shrink-0 ${badgeCls}">${cnt}</span>
          </button>`;
        }).join('');

        return `
          <div class="px-3 py-3 space-y-1">
            <p class="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Workspace</p>
            ${navBtn('overview', 'Syllabus Overview', null, '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m12 2 10 5-10 5L2 7l10-5Zm0 10 10 5-10 5-10-5 10-5Z"/></svg>')}
            ${navBtn('all', 'All Questions', state.questions.length, '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>')}
            ${navBtn('bookmarks', 'Bookmarked', state.bookmarks.length, '<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>')}
          </div>
          <div class="border-t border-zinc-200 dark:border-zinc-800 mx-3"></div>
          <div class="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
            <p class="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">GATE CS Topics</p>
            ${topicButtons}
          </div>
          <div class="p-3 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500">
            <div class="flex items-center justify-between">
              <span>Papers indexed</span>
              <span class="font-mono font-semibold tabular-nums">${distinctSets} sets</span>
            </div>
            <div class="mt-1">Open access · No login required</div>
          </div>
        `;
      }

      function renderQuestionCardHtml(q, idx) {
        const attempt = getAttempt(q.id);
        const showSol = attempt.showSol || state.showAllSolutions;
        const isBookmarked = state.bookmarks.includes(q.id);
        const solvedStatus = state.solvedMap[q.id];

        const officialAnsText = Array.isArray(q.answer)
          ? q.answer.map((k) => `(${k})`).join(', ')
          : q.type === 'MCQ'
          ? `(${q.answer})`
          : String(q.answer);

        const canCheck =
          (q.type === 'MCQ' && attempt.mcq !== null) ||
          (q.type === 'MSQ' && attempt.msq.length > 0) ||
          (q.type === 'NAT' && String(attempt.nat || '').trim().length > 0);

        const solvedPill = solvedStatus
          ? solvedStatus === 'correct'
            ? '<span class="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded text-emerald-700 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/50">Solved</span>'
            : '<span class="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded text-rose-700 bg-rose-50 dark:text-rose-400 dark:bg-rose-950/50">Review</span>'
          : '';

        const codeHtml = q.code
          ? `<div class="rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-200 overflow-x-auto">
              <pre class="p-3.5 text-xs sm:text-[13px] font-mono leading-relaxed whitespace-pre"><code>${escapeHtml(q.code)}</code></pre>
            </div>`
          : '';

        const tableHtml = q.table
          ? `<div class="overflow-x-auto">
              <table class="w-full text-sm border-collapse rounded-md overflow-hidden border border-zinc-200 dark:border-zinc-800">
                <thead>
                  <tr class="bg-zinc-100 text-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                    ${q.table.headers.map((h) => `<th class="px-3 py-2 text-left font-semibold border border-zinc-200 dark:border-zinc-800">${escapeHtml(h)}</th>`).join('')}
                  </tr>
                </thead>
                <tbody>
                  ${q.table.rows.map((row) => `<tr class="odd:bg-white even:bg-zinc-50/70 text-zinc-800 dark:odd:bg-zinc-900 dark:even:bg-zinc-900/50 dark:text-zinc-200">
                    ${row.map((cell) => `<td class="px-3 py-2 font-mono text-xs sm:text-sm border border-zinc-200 dark:border-zinc-800">${escapeHtml(cell)}</td>`).join('')}
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>`
          : '';

        let answerAreaHtml = '';
        if (q.type === 'NAT') {
          answerAreaHtml = `
            <div class="p-3.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60">
              <label for="nat-${escapeHtml(q.id)}" class="block text-xs font-medium mb-2 text-zinc-600 dark:text-zinc-400">
                Type your numerical answer (integer or decimal):
              </label>
              <div class="flex flex-col sm:flex-row gap-2">
                <input
                  id="nat-${escapeHtml(q.id)}"
                  data-nat-input="${escapeHtml(q.id)}"
                  type="text"
                  inputmode="decimal"
                  value="${escapeHtml(attempt.nat)}"
                  placeholder="e.g., 42 or 4.25"
                  class="flex-1 px-3 py-2 text-sm font-mono rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:border-zinc-700 dark:focus:border-zinc-400 outline-none transition-colors"
                />
                <button
                  type="button"
                  data-check-q="${escapeHtml(q.id)}"
                  ${!canCheck ? 'disabled' : ''}
                  class="px-4 py-2 text-sm font-medium rounded-md bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Check Answer
                </button>
              </div>
            </div>`;
        } else {
          const optsHtml = (q.options || []).map((opt) => {
            const isSelected = q.type === 'MCQ' ? attempt.mcq === opt.key : attempt.msq.includes(opt.key);
            const isCorrectOpt = Array.isArray(q.answer) ? q.answer.includes(opt.key) : q.answer === opt.key;

            let optCls = 'border-zinc-200 bg-white hover:border-zinc-400 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950/40 dark:hover:border-zinc-600 dark:text-zinc-200';
            if (showSol && isCorrectOpt) {
              optCls = 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100';
            } else if (attempt.checked === 'wrong' && isSelected && !isCorrectOpt) {
              optCls = 'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-100';
            } else if (isSelected) {
              optCls = 'border-zinc-900 bg-zinc-100 text-zinc-950 dark:border-zinc-300 dark:bg-zinc-800 dark:text-white';
            }

            let keyBadgeCls = 'border-zinc-300 text-zinc-600 dark:border-zinc-700 dark:text-zinc-400';
            if (showSol && isCorrectOpt) {
              keyBadgeCls = 'bg-emerald-600 border-emerald-600 text-white';
            } else if (isSelected) {
              keyBadgeCls = 'bg-zinc-900 border-zinc-900 text-white dark:bg-zinc-100 dark:border-zinc-100 dark:text-zinc-900';
            }

            return `<button type="button" data-select-opt="${escapeHtml(q.id)}" data-opt-key="${opt.key}" class="w-full text-left flex items-start gap-3 px-3.5 py-2.5 rounded-md border text-sm transition-colors ${optCls}">
              <span class="mt-0.5 shrink-0 w-6 h-6 flex items-center justify-center text-xs font-mono font-semibold border ${q.type === 'MSQ' ? 'rounded' : 'rounded-full'} ${keyBadgeCls}">${opt.key}</span>
              <span class="leading-relaxed break-words flex-1">${escapeHtml(opt.text)}</span>
            </button>`;
          }).join('');

          answerAreaHtml = `
            <div class="space-y-2">
              ${q.type === 'MSQ' ? '<p class="text-xs text-zinc-500 dark:text-zinc-400">Select one or more options, then click Check Answer.</p>' : ''}
              <div class="grid grid-cols-1 gap-2">${optsHtml}</div>
            </div>`;
        }

        const hasInteraction = attempt.checked !== null || attempt.mcq !== null || attempt.msq.length > 0 || String(attempt.nat || '').length > 0;
        const resultFeedback = attempt.checked
          ? attempt.checked === 'correct'
            ? '<span class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400">✓ Correct</span>'
            : '<span class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-rose-700 dark:text-rose-400">✕ Incorrect</span>'
          : '';

        const solutionHtml = showSol
          ? `<div class="mt-2 p-4 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-sm space-y-1.5">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs uppercase tracking-wider font-semibold text-zinc-500 dark:text-zinc-400">Official Answer:</span>
                <span class="font-mono font-bold px-2 py-0.5 rounded text-xs sm:text-sm bg-emerald-100 text-emerald-900 border border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800/70">${escapeHtml(officialAnsText)}</span>
                ${q.type === 'NAT' ? '<span class="text-xs text-zinc-500 dark:text-zinc-400">(Numerical Answer Type)</span>' : ''}
              </div>
              <p class="leading-relaxed pt-1 text-zinc-700 dark:text-zinc-300">${escapeHtml(q.explanation)}</p>
            </div>`
          : '';

        return `
          <article id="card-${escapeHtml(q.id)}" class="rounded-lg border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors">
            <div class="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b border-zinc-100 dark:border-zinc-800/90 bg-zinc-50/70 dark:bg-zinc-900/60 rounded-t-lg">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-mono font-semibold tabular-nums px-2 py-0.5 rounded bg-zinc-200/80 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">#${idx + 1}</span>
                <span class="text-xs font-mono font-semibold tabular-nums px-2.5 py-0.5 rounded border bg-white text-zinc-900 border-zinc-300 dark:bg-zinc-950 dark:text-zinc-100 dark:border-zinc-700">
                  GATE ${q.year} · ${escapeHtml(q.paper)} · ${escapeHtml(q.qno)}
                </span>
                ${renderTypeBadge(q.type)}
                <span class="text-xs font-medium px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 bg-white dark:bg-zinc-950/40 tabular-nums">
                  ${q.marks} ${q.marks === 1 ? 'Mark' : 'Marks'}
                </span>
                ${solvedPill}
              </div>

              <div class="flex items-center gap-1">
                <button type="button" data-copy-q="${escapeHtml(q.id)}" title="Copy question text" class="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/70 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                </button>
                <button type="button" data-bookmark-q="${escapeHtml(q.id)}" title="${isBookmarked ? 'Remove bookmark' : 'Bookmark question'}" class="p-1.5 rounded-md transition-colors ${isBookmarked ? 'text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/50' : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/70 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800'}">
                  <svg class="w-4 h-4" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
                </button>
              </div>
            </div>

            <div class="p-4 sm:p-5 space-y-4">
              <div class="text-[15px] leading-relaxed whitespace-pre-line break-words text-zinc-900 dark:text-zinc-100">${escapeHtml(q.question)}</div>
              ${codeHtml}
              ${tableHtml}
              ${answerAreaHtml}

              <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div class="flex flex-wrap items-center gap-2">
                  ${q.type !== 'NAT' ? `<button type="button" data-check-q="${escapeHtml(q.id)}" ${!canCheck ? 'disabled' : ''} class="px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed">Check Answer</button>` : ''}
                  <button type="button" data-toggle-sol="${escapeHtml(q.id)}" class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                    ${showSol ? 'Hide Answer' : 'View Answer &amp; Explanation'}
                  </button>
                  ${hasInteraction ? `<button type="button" data-reset-q="${escapeHtml(q.id)}" class="px-2.5 py-1.5 text-xs font-medium rounded-md text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-800 transition-colors">Reset</button>` : ''}
                </div>
                <div>${resultFeedback}</div>
              </div>
              ${solutionHtml}
            </div>
          </article>
        `;
      }

      function renderOverviewHtml(stats) {
        const distinctSets = new Set(state.questions.map((q) => `${q.year}-${q.paper}`)).size;
        const mcqCount = state.questions.filter((q) => q.type === 'MCQ').length;
        const msqCount = state.questions.filter((q) => q.type === 'MSQ').length;
        const natCount = state.questions.filter((q) => q.type === 'NAT').length;
        const solvedCorrect = Object.values(state.solvedMap).filter((v) => v === 'correct').length;

        const cardsHtml = SYLLABUS_SECTIONS.map((sec) => {
          const st = stats[sec.id];
          const subChips = sec.subtopics.map((sub) => {
            const c = st.subtopics[sub] || 0;
            return `<span class="text-[11px] px-2 py-0.5 rounded border bg-zinc-50 border-zinc-200 text-zinc-600 dark:bg-zinc-950/70 dark:border-zinc-800 dark:text-zinc-400">${escapeHtml(sub)} <span class="font-mono opacity-75">(${c})</span></span>`;
          }).join('');

          return `
            <button type="button" data-nav="${sec.id}" class="text-left p-4 sm:p-5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors flex flex-col justify-between gap-4 group">
              <div class="space-y-2">
                <div class="flex items-start justify-between gap-3">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <span class="font-mono text-xs font-semibold px-2 py-0.5 rounded border bg-zinc-100 border-zinc-200 text-zinc-600 dark:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-400 shrink-0">${sec.code}</span>
                    <h3 class="font-semibold text-[15px] leading-snug truncate">${escapeHtml(sec.name)}</h3>
                  </div>
                  <span class="shrink-0 font-mono text-xs font-bold tabular-nums px-2 py-0.5 rounded bg-zinc-900 text-white dark:bg-zinc-800 dark:text-zinc-100">${st.total} Qs</span>
                </div>
                <p class="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-2">${escapeHtml(sec.description)}</p>
              </div>

              <div class="space-y-2.5">
                <div class="flex flex-wrap gap-1.5">${subChips}</div>
                <div class="flex items-center justify-between pt-2.5 border-t border-zinc-100 dark:border-zinc-800 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                  <span>${st.mcq} MCQ · ${st.msq} MSQ · ${st.nat} NAT</span>
                  <span class="font-sans font-medium group-hover:translate-x-0.5 transition-transform">Open topic →</span>
                </div>
              </div>
            </button>
          `;
        }).join('');

        return `
          <div class="max-w-5xl mx-auto space-y-8">
            <div class="space-y-2">
              <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">GATE CS Topic-Wise Question Archive</h1>
              <p class="text-sm sm:text-[15px] max-w-2xl leading-relaxed text-zinc-600 dark:text-zinc-400">
                Curated across 20 previous-year GATE Computer Science papers (2009–2017 &amp; 2020–2026) and segregated by the official 10-section syllabus. Click any topic below to see exact question counts, read full uncut questions, and practice MCQ, MSQ, and NAT problems.
              </p>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div class="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                <p class="text-xs font-medium text-zinc-500 dark:text-zinc-400">Total Questions</p>
                <p class="text-xl sm:text-2xl font-bold font-mono tabular-nums mt-1">${state.questions.length}</p>
                <p class="text-[11px] mt-1 text-zinc-500">${distinctSets} paper sets (2009–2026)</p>
              </div>
              <div class="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                <p class="text-xs font-medium text-zinc-500 dark:text-zinc-400">MCQ / MSQ</p>
                <p class="text-xl sm:text-2xl font-bold font-mono tabular-nums mt-1">${mcqCount} / ${msqCount}</p>
                <p class="text-[11px] mt-1 text-zinc-500">Single &amp; multi-select</p>
              </div>
              <div class="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                <p class="text-xs font-medium text-zinc-500 dark:text-zinc-400">NAT (Type Answer)</p>
                <p class="text-xl sm:text-2xl font-bold font-mono tabular-nums mt-1">${natCount}</p>
                <p class="text-[11px] mt-1 text-zinc-500">Numerical typing input</p>
              </div>
              <div class="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                <p class="text-xs font-medium text-zinc-500 dark:text-zinc-400">Solved by You</p>
                <p class="text-xl sm:text-2xl font-bold font-mono tabular-nums mt-1">${solvedCorrect}/${state.questions.length}</p>
                <p class="text-[11px] mt-1 text-zinc-500">${state.bookmarks.length} bookmarked</p>
              </div>
            </div>

            <div class="space-y-3">
              <div class="flex items-center justify-between">
                <h2 class="text-xs sm:text-sm font-semibold uppercase tracking-wider text-zinc-500">
                  Browse by Official Syllabus Section (${SYLLABUS_SECTIONS.length} Sections)
                </h2>
                <button type="button" data-nav="all" class="text-xs font-medium text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white">
                  View all questions →
                </button>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">${cardsHtml}</div>
            </div>
          </div>
        `;
      }

      function renderTopicListHtml(stats) {
        const activeSection = SYLLABUS_SECTIONS.find((s) => s.id === state.activeView) || null;
        const filtered = getFilteredQuestions();
        const availableYears = Array.from(new Set(state.questions.map((q) => q.year))).sort((a, b) => b - a);
        const hasFilters =
          state.searchQuery.trim() !== '' ||
          state.yearFilter !== 'ALL' ||
          state.typeFilter !== 'ALL' ||
          state.marksFilter !== 'ALL' ||
          state.selectedSubtopic !== 'ALL';

        // Group into coherent containers (by subtopic inside a topic, or by syllabus section in All/Bookmarks)
        const groups = new Map();
        if (activeSection) {
          activeSection.subtopics.forEach((st) => groups.set(st, []));
          filtered.forEach((q) => {
            const k = q.subtopic || 'General';
            if (!groups.has(k)) groups.set(k, []);
            groups.get(k).push(q);
          });
        } else {
          SYLLABUS_SECTIONS.forEach((s) => groups.set(`${s.code}. ${s.name}`, []));
          filtered.forEach((q) => {
            const s = SYLLABUS_SECTIONS.find((sec) => sec.id === q.sectionId);
            const k = s ? `${s.code}. ${s.name}` : 'Other';
            if (!groups.has(k)) groups.set(k, []);
            groups.get(k).push(q);
          });
        }
        const nonEmptyGroups = Array.from(groups.entries()).filter(([, items]) => items.length > 0);

        const subtopicPillsHtml = activeSection
          ? `<div class="flex flex-wrap items-center gap-1.5">
              <button type="button" data-subtopic="ALL" class="px-3 py-1 rounded-md text-xs font-medium border transition-colors ${state.selectedSubtopic === 'ALL' ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100' : 'bg-white border-zinc-200 text-zinc-700 hover:border-zinc-400 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600'}">
                All Subtopics (${stats[activeSection.id]?.total || 0})
              </button>
              ${activeSection.subtopics.map((st) => {
                const cnt = stats[activeSection.id]?.subtopics[st] || 0;
                const act = state.selectedSubtopic === st;
                return `<button type="button" data-subtopic="${escapeHtml(st)}" class="px-3 py-1 rounded-md text-xs font-medium border transition-colors ${act ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100' : 'bg-white border-zinc-200 text-zinc-700 hover:border-zinc-400 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600'}">
                  ${escapeHtml(st)} <span class="font-mono opacity-75">(${cnt})</span>
                </button>`;
              }).join('')}
            </div>`
          : '';

        const groupsHtml =
          nonEmptyGroups.length === 0
            ? `<div class="p-10 text-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-2">
                <p class="font-semibold text-sm">No matching questions found</p>
                <p class="text-xs text-zinc-500 dark:text-zinc-400">${state.activeView === 'bookmarks' ? 'Bookmark any question card to save it here for quick revision.' : 'Try clearing your active filters or search query.'}</p>
                ${hasFilters ? '<button id="emptyClearFiltersBtn" type="button" class="mt-2 px-3 py-1.5 text-xs font-medium rounded-md bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">Reset Filters</button>' : ''}
              </div>`
            : `<div class="space-y-6">
                ${nonEmptyGroups.map(([groupName, items]) => {
                  const collapsed = !!state.collapsedGroups[groupName];
                  const mcqCnt = items.filter((i) => i.type === 'MCQ').length;
                  const msqCnt = items.filter((i) => i.type === 'MSQ').length;
                  const natCnt = items.filter((i) => i.type === 'NAT').length;
                  return `
                    <section class="rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-100/50 dark:bg-zinc-900/35 overflow-hidden">
                      <button type="button" data-toggle-group="${escapeHtml(groupName)}" class="w-full flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3.5 text-left hover:bg-zinc-100 dark:hover:bg-zinc-900/80 transition-colors">
                        <div class="flex items-center gap-2.5 min-w-0">
                          <span class="text-zinc-500 font-mono text-xs">${collapsed ? '▸' : '▾'}</span>
                          <h2 class="font-semibold text-sm sm:text-[15px] truncate">${escapeHtml(groupName)}</h2>
                          <span class="text-xs font-mono font-semibold tabular-nums px-2 py-0.5 rounded bg-zinc-200/90 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 shrink-0">
                            ${items.length} ${items.length === 1 ? 'Question' : 'Questions'}
                          </span>
                        </div>
                        <span class="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                          ${mcqCnt} MCQ · ${msqCnt} MSQ · ${natCnt} NAT
                        </span>
                      </button>
                      ${!collapsed ? `<div class="px-3 sm:px-4 pb-4 space-y-4">${items.map((q, idx) => renderQuestionCardHtml(q, idx)).join('')}</div>` : ''}
                    </section>
                  `;
                }).join('')}
              </div>`;

        return `
          <div class="max-w-4xl mx-auto space-y-6">
            <div class="space-y-2">
              <div class="flex flex-wrap items-center gap-2 text-xs">
                <button type="button" data-nav="overview" class="text-zinc-500 dark:text-zinc-400 hover:underline">Syllabus Overview</button>
                <span class="text-zinc-400 dark:text-zinc-600">/</span>
                <span class="font-medium">${activeSection ? `Section ${activeSection.code}` : state.activeView === 'bookmarks' ? 'Bookmarked' : 'All Topics'}</span>
              </div>
              <div class="flex flex-wrap items-baseline justify-between gap-3">
                <h1 class="text-xl sm:text-2xl font-bold tracking-tight">
                  ${activeSection ? escapeHtml(activeSection.name) : state.activeView === 'bookmarks' ? 'Bookmarked Questions' : 'All GATE CS Questions'}
                </h1>
                <span class="font-mono text-xs font-semibold tabular-nums px-2.5 py-1 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                  Showing ${filtered.length} ${filtered.length === 1 ? 'question' : 'questions'}
                </span>
              </div>
              ${activeSection ? `<p class="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">${escapeHtml(activeSection.description)}</p>` : ''}
            </div>

            ${subtopicPillsHtml}

            <div class="p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 flex flex-wrap items-center justify-between gap-3">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-medium text-zinc-500 dark:text-zinc-400 mr-1">Filter:</span>
                <select id="yearFilterSel" aria-label="Filter by Year" class="px-2.5 py-1.5 text-xs font-medium rounded-md border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 outline-none">
                  <option value="ALL">All Years (2009–2026)</option>
                  ${availableYears.map((y) => `<option value="${y}" ${state.yearFilter === String(y) ? 'selected' : ''}>GATE ${y}</option>`).join('')}
                </select>
                <select id="typeFilterSel" aria-label="Filter by Type" class="px-2.5 py-1.5 text-xs font-medium rounded-md border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 outline-none">
                  <option value="ALL" ${state.typeFilter === 'ALL' ? 'selected' : ''}>All Types (MCQ/MSQ/NAT)</option>
                  <option value="MCQ" ${state.typeFilter === 'MCQ' ? 'selected' : ''}>MCQ · Single Choice</option>
                  <option value="MSQ" ${state.typeFilter === 'MSQ' ? 'selected' : ''}>MSQ · Multi-Select</option>
                  <option value="NAT" ${state.typeFilter === 'NAT' ? 'selected' : ''}>NAT · Type Answer</option>
                </select>
                <select id="marksFilterSel" aria-label="Filter by Marks" class="px-2.5 py-1.5 text-xs font-medium rounded-md border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 outline-none">
                  <option value="ALL" ${state.marksFilter === 'ALL' ? 'selected' : ''}>All Marks</option>
                  <option value="1" ${state.marksFilter === '1' ? 'selected' : ''}>1 Mark</option>
                  <option value="2" ${state.marksFilter === '2' ? 'selected' : ''}>2 Marks</option>
                </select>
                ${hasFilters ? '<button id="toolbarClearFiltersBtn" type="button" class="text-xs font-medium px-2 py-1 rounded text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800">Clear filters</button>' : ''}
              </div>

              <button id="toggleAllSolutionsBtn" type="button" class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${state.showAllSolutions ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100' : 'border-zinc-300 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800'}">
                ${state.showAllSolutions ? 'Hide All Answers' : 'Reveal All Answers'}
              </button>
            </div>

            ${groupsHtml}
          </div>
        `;
      }

      function renderApp() {
        const stats = computeSectionStats();
        const sidebarHtml = buildSidebarHtml(stats);
        const desktopSb = document.getElementById('desktopSidebar');
        const mobileSb = document.getElementById('mobileSidebar');
        if (desktopSb) desktopSb.innerHTML = sidebarHtml;
        if (mobileSb) mobileSb.innerHTML = sidebarHtml;

        const main = document.getElementById('mainContent');
        if (main) {
          main.innerHTML = state.activeView === 'overview' ? renderOverviewHtml(stats) : renderTopicListHtml(stats);
        }

        // Sync clear search button visibility
        const clearBtn = document.getElementById('clearSearchBtn');
        if (clearBtn) clearBtn.classList.toggle('hidden', state.searchQuery.length === 0);
      }
