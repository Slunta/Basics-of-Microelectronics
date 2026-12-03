import { questions, topics, sources } from './questions.mjs';
import { grade, shuffle } from './grading.mjs';
import { studyFigures } from './study-figures.mjs';

const VERSION = 1;
const STORAGE = 'microelectronics-study-v1';
const MAX_ANSWER = 6000;
const byId = Object.fromEntries(questions.map((question) => [question.id, question]));
const topicKeys = Object.keys(topics);
const examSources = Object.keys(sources).filter((key) => key !== 'qa');
const pages = new Set(['home', 'practice', 'exam', 'bank', 'progress']);
const main = document.querySelector('#main');
const defaultState = () => ({ version: VERSION, practice: null, exam: null, records: {}, exams: [] });
let storageWarning = false;
let state = readState();
let bankFilter = { query: '', topic: 'all', source: 'all' };
let selectedQuestion = '';
let currentPage = 'home';

function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE));
    if (saved?.version === VERSION && saved.records && Array.isArray(saved.exams)) {
      for (const mode of ['practice', 'exam']) {
        const session = saved[mode];
        if (session && (!Array.isArray(session.ids) || !session.ids.length ||
          session.ids.some((id) => !byId[id]) || !session.answers || !session.checks ||
          !Number.isInteger(session.index) || session.index < 0 || session.index >= session.ids.length)) {
          saved[mode] = null;
        }
      }
      return saved;
    }
  } catch {
    storageWarning = true;
  }
  return defaultState();
}

function save() {
  try {
    localStorage.setItem(STORAGE, JSON.stringify(state));
  } catch {
    storageWarning = true;
  }
}

function escape(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function percentage(amount, total) {
  return total ? Math.round((100 * amount) / total) : 0;
}

function dateLabel(value) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(value));
}

function originLabel(question) {
  return `${sources[question.sources[0]]} · Question ${question.ref}`;
}

function statusLabel(status) {
  return { correct: 'Correct', partial: 'Partially correct', review: 'Needs review', blank: 'Unanswered' }[status];
}

function statistics(list = questions) {
  let checked = 0;
  let understood = 0;
  for (const question of list) {
    const record = state.records[question.id];
    if (record?.attempts) checked += 1;
    if (record?.correct || record?.self) understood += 1;
  }
  return { checked, understood, remaining: list.length - checked };
}

function recordResult(question, result, mode) {
  if (result.status === 'blank') return;
  const previous = state.records[question.id] ?? { attempts: 0 };
  state.records[question.id] = {
    ...previous, attempts: previous.attempts + 1,
    lastStatus: result.status, mode, updated: Date.now(),
    correct: previous.correct || result.status === 'correct',
  };
}

function button(label, action, style = 'primary', extra = '') {
  return `<button type="button" class="button ${style}" data-action="${action}" ${extra}>${label}</button>`;
}

function link(label, page, style = 'primary') {
  return `<a class="button ${style}" href="#${page}">${label}</a>`;
}

function sectionHeader(title, subtitle) {
  return `<div class="page-heading"><h1>${title}</h1><p>${subtitle}</p></div>`;
}

function sourceOptions() {
  return Object.entries(sources).map(([key, label]) => `<option value="${key}">${label}</option>`).join('');
}

function topicOptions() {
  return Object.entries(topics).map(([key, label]) => `<option value="${key}">${label}</option>`).join('');
}

function topicRows() {
  return topicKeys.map((key) => {
    const entries = questions.filter((q) => q.topic === key);
    const { understood } = statistics(entries);
    return `<div class="topic-row">
      <span class="topic-icon ${key}" aria-hidden="true"><i></i></span>
      <div class="topic-info"><span>${topics[key]}</span><progress max="${entries.length}" value="${understood}" aria-label="${topics[key]} mastered"></progress></div>
      <span class="topic-count">${understood}/${entries.length}</span>
    </div>`;
  }).join('');
}

function overview() {
  const { checked, understood } = statistics();
  const practiceLabel = state.practice && !state.practice.done ? 'Resume practice' : 'Start practice';
  const examLabel = state.exam && !state.exam.done ? 'Resume exam' : 'Set up an exam';
  const examCount = questions.filter((q) => !q.sources.includes('qa')).length;
  return `<section class="hero">
    <div class="hero-copy">
      <h1>Basics of<br>Microelectronics</h1>
      <p>Write answers in your own words, get feedback on key concepts, and prepare with questions from past exams.</p>
      <div class="hero-actions">${link(practiceLabel, 'practice')}${link('Browse questions', 'bank', 'ghost')}</div>
    </div>
    <div class="hero-art" aria-hidden="true"><div class="board"></div><div class="chip"><div class="chip-die"><b></b><b></b><b></b><b></b></div></div></div>
  </section>
  <section class="stat-strip" aria-label="Study totals">
    <div><strong>${questions.length}</strong><span>Questions</span></div>
    <div><strong>${checked}</strong><span>Questions checked</span></div>
    <div><strong>${understood}</strong><span>Questions mastered</span></div>
    <div><strong>${state.exams.length}</strong><span>Exams completed</span></div>
  </section>
  <div class="dashboard">
    <section>
      <h2>Study modes</h2>
      <div class="mode-list">
        <article class="card mode-card">
          <span class="mode-icon practice-icon" aria-hidden="true"><i></i></span>
          <div><h3>Practice</h3><p>Work through shuffled questions and see a rubric and model answer after each response.</p>${link(practiceLabel, 'practice', 'secondary')}</div>
        </article>
        <article class="card mode-card">
          <span class="mode-icon exam-icon" aria-hidden="true"><i></i></span>
          <div><h3>Exam mode</h3><p>Answer one question at a time. Review your score and all responses when you finish.</p>${link(examLabel, 'exam', 'secondary')}</div>
        </article>
      </div>
    </section>
    <section>
      <div class="section-title"><h2>Topic progress</h2><a href="#progress">View progress</a></div>
      <div class="card topic-list">${topicRows()}</div>
      <p class="source-note">${examCount} questions from ${examSources.length} past exams.</p>
    </section>
  </div>`;
}

function setup(mode) {
  const practice = mode === 'practice';
  return `${sectionHeader(practice ? 'Practice' : 'Exam mode', practice
    ? 'Get feedback after each written answer and revisit concepts you missed.'
    : 'Finish a randomized set of written questions before seeing any feedback.')}
  <section class="card setup">
    <h2>${practice ? 'Choose what to practice' : 'Build your exam'}</h2>
    <form id="setup-form" data-mode="${mode}">
      <div class="form-grid">
        <label>Topic<select name="topic"><option value="all">All topics</option>${topicOptions()}</select></label>
        <label>Source<select name="source"><option value="all">All sources</option><option value="extra">Past exams only</option>${sourceOptions()}</select></label>
        <label>Number of questions<select name="count">
          <option value="5">5</option><option value="10" ${practice ? '' : 'selected'}>10</option>
          <option value="20">20</option><option value="all" ${practice ? 'selected' : ''}>All available</option>
        </select></label>
      </div>
      <p class="help" id="pool-message" aria-live="polite"></p>
      <div class="session-actions"><a class="button ghost" href="#home">Back to overview</a><button type="submit" class="button primary">${practice ? 'Start practice' : 'Start exam'}</button></div>
    </form>
  </section>`;
}

function pool(topic, source) {
  return questions.filter((q) =>
    (topic === 'all' || q.topic === topic) &&
    (source === 'all' || (source === 'extra' ? !q.sources.includes('qa') : q.sources.includes(source))));
}

function updatePool(form) {
  const fields = new FormData(form);
  const available = pool(fields.get('topic'), fields.get('source')).length;
  const limit = fields.get('count') === 'all' ? available : Math.min(available, Number(fields.get('count')));
  form.querySelector('#pool-message').textContent = available
    ? `${available} available · ${limit} in this session`
    : 'No questions match these filters.';
  form.querySelector('button[type=submit]').disabled = available === 0;
}

function inspectResult(question, result, mode) {
  const criteria = result.criteria.map((item) => `<li class="${item.met ? 'met' : 'missing'}">${escape(item.label)}${item.conflict ? ' <span>(check for a conflicting statement)</span>' : ''}</li>`).join('');
  const marked = state.records[question.id]?.self;
  const resultExplanation = result.status === 'review'
    ? 'The checker found too little evidence or a possible conflict. Compare your reasoning with the model answer.'
    : result.status === 'partial' ? 'Some rubric points were recognized. Compare the remaining points with your answer.' : '';
  return `<div class="feedback ${result.status}">
    <div class="feedback-title"><h3>${statusLabel(result.status)}</h3><span>${result.criteria.filter((criterion) => criterion.met).length}/${result.criteria.length} rubric points recognized</span></div>
    ${resultExplanation ? `<p>${resultExplanation}</p>` : ''}
    <ul class="rubric">${criteria}</ul>
    <details class="model" open><summary>Model answer</summary><p>${escape(question.answer)}</p></details>
    ${mode === 'practice' && result.status !== 'correct' ? `<div class="self-review">${button(marked ? 'Undo self-review' : 'Mark as understood', 'self', 'ghost', `data-id="${question.id}" aria-pressed="${Boolean(marked)}"`)}<span>Use after comparing your answer with the rubric.</span></div>` : ''}
  </div>`;
}

function renderPrompt(question) {
  const image = question.promptImage;
  const visual = image ? `<figure class="prompt-figure">
    <a href="${escape(image.src)}" aria-label="Open full-size source figure: ${escape(image.alt)}">
      <img src="${escape(image.src)}" alt="${escape(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async">
    </a>
  </figure>` : '';
  const context = question.context ? `<details class="prompt-context">
    <summary>Source question ${escape(question.context.ref)}</summary>
    <p class="prompt">${escape(question.context.prompt)}</p>
  </details>` : '';
  if (question.imageAfterLead) {
    const lineBreak = question.prompt.indexOf('\n');
    return `<p class="prompt">${escape(question.prompt.slice(0, lineBreak))}</p>
      ${visual}<p class="prompt">${escape(question.prompt.slice(lineBreak + 1))}</p>${context}`;
  }
  return `<p class="prompt">${escape(question.prompt)}</p>${visual}${context}`;
}

function activeSession(mode, session) {
  const question = byId[session.ids[session.index]];
  const practice = mode === 'practice';
  const result = practice ? session.checks[question.id] : null;
  const finalQuestion = session.index === session.ids.length - 1;
  const number = session.index + 1;
  const value = session.answers[question.id] ?? '';
  return `<div class="session-heading">
    <div><p class="session-mode">${practice ? 'Practice' : 'Exam mode'}</p><h1>Question ${number} of ${session.ids.length}</h1></div>
    <div>${button('New session', 'restart', 'ghost', `data-mode="${mode}"`)}</div>
  </div>
  <progress class="session-track" max="${session.ids.length}" value="${number}" aria-label="Question position"></progress>
  <article class="card question">
    <div class="question-meta"><span class="topic-tag ${question.topic}">${topics[question.topic]}</span><span>${escape(originLabel(question))}</span></div>
    <h2>${escape(question.title)}</h2>
    ${renderPrompt(question)}
    ${question.sketch ? '<p class="help">You can sketch on paper and enter your labels and explanation here for written feedback.</p>' : ''}
    <form id="answer-form" data-mode="${mode}">
      <label for="response">Your answer</label>
      <textarea id="response" name="response" rows="6" maxlength="${MAX_ANSWER}" placeholder="Write the explanation in your own words…" ${result ? 'readonly' : ''}>${escape(value)}</textarea>
      ${practice ? (result
        ? `<div class="session-actions">${button('Edit answer', 'edit', 'ghost')}${button(finalQuestion ? 'Finish practice' : 'Next question', 'advance', 'primary', 'data-mode="practice"')}</div>`
        : `<div class="session-actions">${button(finalQuestion ? 'Finish without checking' : 'Skip question', 'advance', 'ghost', 'data-mode="practice"')}<button type="submit" class="button primary" disabled>Check answer</button></div>`)
      : `<p class="help">Submitting locks this response. Feedback appears after the final question.</p>
        <div class="session-actions">${button(finalQuestion ? 'Finish exam with this blank' : 'Leave blank', 'advance', 'ghost', 'data-mode="exam"')}<button type="submit" class="button primary" disabled>${finalQuestion ? 'Submit and finish' : 'Submit answer'}</button></div>`}
    </form>
    ${result ? inspectResult(question, result, mode) : ''}
  </article>`;
}

function summary(mode, session) {
  const practice = mode === 'practice';
  const evaluated = session.ids.map((id) => [byId[id], session.checks[id] ?? grade(byId[id], '')]);
  const attempted = evaluated.filter(([, result]) => result.status !== 'blank').length;
  const correct = evaluated.filter(([, result]) => result.status === 'correct').length;
  const points = evaluated.reduce((total, [, result]) => total + result.score, 0);
  const rate = percentage(points, evaluated.length);
  return `${sectionHeader(practice ? 'Practice complete' : 'Exam results', `${attempted} of ${evaluated.length} responses checked · ${correct} fully correct`)}
  <div class="card result-card">
    <div><div class="score-number">${rate}%</div><h2>Estimated rubric score</h2><p>${points.toFixed(1)} of ${evaluated.length} points · each question is worth one point with partial credit.</p></div>
    ${button(practice ? 'Start new practice' : 'Set up another exam', 'restart', 'secondary', `data-mode="${mode}"`)}
  </div>
  <h2 class="review-heading">Review responses</h2>
  <div class="review-stack">${evaluated.map(([question, result]) => `<details class="card review-item">
    <summary><span>${escape(question.title)}</span><span class="result-badge ${result.status}">${statusLabel(result.status)}</span></summary>
    <div class="review-body"><p class="help">${escape(originLabel(question))}</p>${renderPrompt(question)}<h3>Your answer</h3>
      <p class="submitted-response">${escape(session.answers[question.id] || 'No response submitted.')}</p>
      ${inspectResult(question, result, mode)}
    </div>
  </details>`).join('')}</div>`;
}

function renderMode(mode) {
  const session = state[mode];
  if (!session) return setup(mode);
  return session.done ? summary(mode, session) : activeSession(mode, session);
}

function questionBank() {
  return `${sectionHeader('Question bank', `Browse all ${questions.length} original prompts and their model answers.`)}
  <div class="card filters" id="bank-filters">
    <label>Search<input type="search" id="bank-search" placeholder="Search questions or concepts" value="${escape(bankFilter.query)}"></label>
    <label>Topic<select id="bank-topic"><option value="all">All topics</option>${topicOptions()}</select></label>
    <label>Source<select id="bank-source"><option value="all">All sources</option><option value="extra">Past exams only</option>${sourceOptions()}</select></label>
  </div>
  <div id="bank-results"></div>`;
}

function renderStudyFigures(questionId) {
  const figures = studyFigures[questionId];
  if (!figures) return '';

  return `<section class="study-figures" aria-label="Reference diagrams">
    <h4>Reference diagrams</h4>
    <div class="study-figure-grid">${figures.map((figure) => `<figure class="study-figure">
      <a href="${escape(figure.src)}" aria-label="Open full-size diagram: ${escape(figure.alt)}">
        <img src="${escape(figure.src)}" alt="${escape(figure.alt)}" width="${figure.width}" height="${figure.height}" loading="lazy" decoding="async">
      </a>
      <figcaption>${escape(figure.note)}<span>${escape(figure.source)}</span></figcaption>
    </figure>`).join('')}</div>
  </section>`;
}

function renderBankResults() {
  const container = main.querySelector('#bank-results');
  if (!container) return;
  const query = bankFilter.query.trim().toLowerCase();
  const found = pool(bankFilter.topic, bankFilter.source).filter((q) =>
    [q.title, q.prompt, q.answer, topics[q.topic]].some((field) => field.toLowerCase().includes(query)));
  container.innerHTML = `<p class="help" role="status">${found.length} ${found.length === 1 ? 'question' : 'questions'}</p>
  <div class="review-stack">${found.map((question) => `<details class="card review-item" data-question="${question.id}" ${selectedQuestion === question.id ? 'open' : ''}>
    <summary><span>${escape(question.title)}<small class="bank-source">${escape(originLabel(question))}</small></span><span class="topic-tag ${question.topic}">${topics[question.topic]}</span></summary>
    <div class="review-body">
      ${renderPrompt(question)}
      <h3>Model answer</h3><p>${escape(question.answer)}</p>
      ${renderStudyFigures(question.studyFigureKey)}
      ${button('Practice this question', 'practice-one', 'secondary', `data-id="${question.id}"`)}
    </div>
  </details>`).join('')}</div>`;
}

function progressPage() {
  const { checked, understood } = statistics();
  const current = Object.entries(state.records)
    .filter(([id, record]) => byId[id] && record.attempts)
    .sort(([, a], [, b]) => b.updated - a.updated).slice(0, 10);
  return `${sectionHeader('Your progress', 'Track checked answers, mastered concepts, and completed exams on this device.')}
  <section class="stat-strip progress-stats" aria-label="Progress totals">
    <div><strong>${checked}/${questions.length}</strong><span>Questions checked</span></div>
    <div><strong>${understood}</strong><span>Mastered</span></div>
    <div><strong>${questions.length - checked}</strong><span>Unchecked</span></div>
    <div><strong>${state.exams.length}</strong><span>Exams completed</span></div>
  </section>
  <div class="dashboard progress-layout">
    <section><h2>By topic</h2><div class="card topic-list">${topicRows()}</div><p class="help">A question counts as mastered after a correct check or a practice self-review.</p></section>
    <section><h2>Exam history</h2><div class="card history-list">
      ${state.exams.length ? [...state.exams].reverse().map((entry) => `<div><span>${dateLabel(entry.at)}<small>${entry.count} questions</small></span><strong>${entry.score}%</strong></div>`).join('')
      : '<p>Completed exam scores will appear here.</p>'}
    </div></section>
  </div>
  <section class="recent"><h2>Recent questions</h2><div class="card history-list">
    ${current.length ? current.map(([id, record]) => `<div><a href="#bank/${id}">${escape(byId[id].title)}</a><span class="result-badge ${record.lastStatus}">${statusLabel(record.lastStatus)}</span></div>`).join('')
    : '<p>Check an answer in practice to start tracking your progress.</p>'}
  </div></section>`;
}

function render({ focus = false } = {}) {
  for (const anchor of document.querySelectorAll('nav a')) {
    if (anchor.dataset.page === currentPage) anchor.setAttribute('aria-current', 'page');
    else anchor.removeAttribute('aria-current');
  }
  const views = { home: overview, bank: questionBank, progress: progressPage };
  main.innerHTML = (views[currentPage]?.() ?? renderMode(currentPage)) +
    (storageWarning ? '<p class="storage-warning" role="status">This device could not save study progress. Keep this page open to retain your current session.</p>' : '');

  const setupForm = main.querySelector('#setup-form');
  if (setupForm) updatePool(setupForm);
  const answerField = main.querySelector('#response');
  if (answerField) updateAnswerButton(answerField);
  if (currentPage === 'bank') {
    main.querySelector('#bank-topic').value = bankFilter.topic;
    main.querySelector('#bank-source').value = bankFilter.source;
    renderBankResults();
  }
  if (focus) {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
    if (currentPage === 'bank' && selectedQuestion) main.querySelector('[data-question][open]')?.scrollIntoView();
  }
}

function updateAnswerButton(field) {
  const submit = field.form.querySelector('button[type=submit]');
  if (submit) submit.disabled = !field.value.trim();
}

function route() {
  const [page, id] = location.hash.slice(1).split('/');
  if (page === 'main') {
    main.focus();
    return;
  }
  currentPage = pages.has(page) ? page : 'home';
  selectedQuestion = currentPage === 'bank' && byId[id] ? id : '';
  if (selectedQuestion) bankFilter = { query: '', topic: 'all', source: 'all' };
  render({ focus: true });
}

function start(mode, ids) {
  state[mode] = { ids, index: 0, answers: {}, checks: {}, done: false };
  save();
  if (currentPage !== mode) location.hash = mode;
  else render({ focus: true });
}

function advance(mode, blank = false) {
  const session = state[mode];
  const id = session.ids[session.index];
  if (blank) delete session.answers[id];
  if (session.index + 1 < session.ids.length) {
    session.index += 1;
  } else {
    session.done = true;
    if (mode === 'exam') {
      let points = 0;
      for (const questionId of session.ids) {
        const question = byId[questionId];
        const result = grade(question, session.answers[questionId] ?? '');
        session.checks[questionId] = result;
        recordResult(question, result, mode);
        points += result.score;
      }
      state.exams.push({ at: Date.now(), count: session.ids.length, score: percentage(points, session.ids.length) });
    }
  }
  save();
  render({ focus: true });
}

main.addEventListener('submit', (event) => {
  const form = event.target;
  const mode = form.dataset.mode;
  if (!mode) return;
  event.preventDefault();
  const fields = new FormData(form);
  if (form.id === 'setup-form') {
    const available = shuffle(pool(fields.get('topic'), fields.get('source')));
    const count = fields.get('count') === 'all' ? available.length : Number(fields.get('count'));
    if (available.length) start(mode, available.slice(0, count).map((question) => question.id));
    return;
  }
  const answer = fields.get('response').trim();
  if (!answer) return;
  const session = state[mode];
  const id = session.ids[session.index];
  session.answers[id] = answer;
  if (mode === 'exam') {
    advance(mode);
    return;
  }
  const result = grade(byId[id], answer);
  session.checks[id] = result;
  recordResult(byId[id], result, mode);
  save();
  render();
  const feedback = main.querySelector('.feedback');
  feedback.tabIndex = -1;
  feedback.focus();
});

main.addEventListener('input', (event) => {
  const field = event.target;
  if (field.id === 'response') {
    const session = state[field.form.dataset.mode];
    session.answers[session.ids[session.index]] = field.value;
    save();
    updateAnswerButton(field);
  } else if (field.id === 'bank-search') {
    bankFilter.query = field.value;
    renderBankResults();
  }
});

main.addEventListener('change', (event) => {
  const field = event.target;
  if (field.form?.id === 'setup-form') updatePool(field.form);
  if (field.id === 'bank-topic' || field.id === 'bank-source') {
    bankFilter[field.id.endsWith('topic') ? 'topic' : 'source'] = field.value;
    renderBankResults();
  }
});

main.addEventListener('click', (event) => {
  const target = event.target.closest('button[data-action]');
  if (!target) return;
  const { action, mode, id } = target.dataset;
  if (action === 'advance') {
    const session = state[mode];
    const questionId = session.ids[session.index];
    const unchecked = !session.checks[questionId];
    if (unchecked && session.answers[questionId]?.trim() &&
      !window.confirm('Continue without submitting this response?')) return;
    advance(mode, unchecked);
  }
  if (action === 'restart') {
    if (!state[mode].done && !window.confirm('Start a new session and replace this attempt?')) return;
    state[mode] = null;
    save();
    render({ focus: true });
  }
  if (action === 'edit') {
    const session = state.practice;
    delete session.checks[session.ids[session.index]];
    save();
    render();
    main.querySelector('#response')?.focus();
  }
  if (action === 'self') {
    const record = state.records[id] ?? { attempts: 0 };
    state.records[id] = { ...record, self: !record.self };
    save();
    target.textContent = record.self ? 'Mark as understood' : 'Undo self-review';
    target.setAttribute('aria-pressed', String(!record.self));
  }
  if (action === 'practice-one') {
    if (state.practice && !state.practice.done && !window.confirm('Replace your current practice session?')) return;
    start('practice', [id]);
  }
});

window.addEventListener('hashchange', route);
route();
