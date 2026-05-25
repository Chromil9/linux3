(function(){
  const topics = window.LINUX_TOPICS || [];
  const bank = window.generateQuestionBank ? window.generateQuestionBank() : [];
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));
  const els = {
    topicList: $('#topicList'), selectedCount: $('#selectedCount'), totalQuestions: $('#totalQuestions'),
    selectAll: $('#selectAll'), clearAll: $('#clearAll'), coreSet: $('#coreSet'), startBtn: $('#startBtn'), heroStart: $('#heroStart'),
    questionLimit: $('#questionLimit'), modeSelect: $('#modeSelect'), shuffleToggle: $('#shuffleToggle'), weakOnly: $('#weakOnly'),
    quizArea: $('#quizArea'), finishArea: $('#finishArea'), topicBadge: $('#topicBadge'), typeBadge: $('#typeBadge'),
    progressText: $('#progressText'), scoreText: $('#scoreText'), timerText: $('#timerText'), progressBar: $('#progressBar'),
    questionText: $('#questionText'), answers: $('#answers'), explainBox: $('#explainBox'), explainText: $('#explainText'),
    prevBtn: $('#prevBtn'), nextBtn: $('#nextBtn'), markBtn: $('#markBtn'), retryWrong: $('#retryWrong'), restartSame: $('#restartSame'), resetStats: $('#resetStats'),
    finishTitle: $('#finishTitle'), finishText: $('#finishText'), finalScore: $('#finalScore'), finalCorrect: $('#finalCorrect'), finalWrong: $('#finalWrong'), missedList: $('#missedList')
  };
  let state = { questions: [], index: 0, answers: {}, startedAt: 0, timer: null, mode: 'learn', lastConfig: null };
  const LETTERS = ['A','B','C','D'];
  const KEY = 'linux-trainer-weak-v1';
  function getWeak(){ try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } }
  function setWeak(ids){ localStorage.setItem(KEY, JSON.stringify(Array.from(new Set(ids)))); }
  function addWeak(id){ const ids = getWeak(); if(!ids.includes(id)){ ids.push(id); setWeak(ids); } }
  function removeWeak(id){ setWeak(getWeak().filter(x => x !== id)); }
  function shuffle(arr){
    const a = arr.slice();
    for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
    return a;
  }
  function renderTopics(){
    els.topicList.innerHTML = topics.map(t => {
      const count = bank.filter(q => q.topicId === t.id).length;
      const checked = [1,2,3,4,5,6].includes(t.id) ? 'checked' : '';
      return `<label class="topic-item"><input type="checkbox" value="${t.id}" ${checked}><span><span class="topic-title">${t.id}. ${escapeHtml(t.title)}</span><span class="topic-sub">${escapeHtml(t.subtitle)}</span></span><span class="topic-count">${count}</span></label>`;
    }).join('');
    $$('#topicList input').forEach(cb => cb.addEventListener('change', updateSelectedCount));
    updateSelectedCount();
    els.totalQuestions.textContent = bank.length;
  }
  function updateSelectedCount(){
    const ids = selectedTopicIds();
    const count = bank.filter(q => ids.includes(q.topicId)).length;
    els.selectedCount.textContent = `${ids.length} téma · ${count} kérdés`;
  }
  function selectedTopicIds(){ return $$('#topicList input:checked').map(cb => Number(cb.value)); }
  function selectIds(ids){ $$('#topicList input').forEach(cb => cb.checked = ids.includes(Number(cb.value))); updateSelectedCount(); }
  function buildQuiz(){
    const selected = selectedTopicIds();
    if(!selected.length){ alert('Válassz ki legalább egy témát bal oldalon.'); return; }
    let qs = bank.filter(q => selected.includes(q.topicId));
    if(els.weakOnly.checked){ const weak = getWeak(); qs = qs.filter(q => weak.includes(q.id)); if(!qs.length){ alert('Nincs hibás/kihagyott kérdés a kiválasztott témákból.'); return; } }
    if(els.shuffleToggle.checked) qs = shuffle(qs);
    const limit = els.questionLimit.value;
    if(limit !== 'all') qs = qs.slice(0, Number(limit));
    state = { questions: qs, index: 0, answers: {}, startedAt: Date.now(), timer: null, mode: els.modeSelect.value, lastConfig: { selected, limit, shuffle: els.shuffleToggle.checked, weak: els.weakOnly.checked, mode: els.modeSelect.value } };
    els.finishArea.classList.add('hidden');
    els.quizArea.classList.remove('hidden');
    startTimer();
    renderQuestion();
    els.quizArea.scrollIntoView({behavior:'smooth', block:'start'});
  }
  function startTimer(){
    if(state.timer) clearInterval(state.timer);
    state.timer = setInterval(() => {
      const sec = Math.floor((Date.now() - state.startedAt)/1000);
      const m = String(Math.floor(sec/60)).padStart(2,'0');
      const s = String(sec%60).padStart(2,'0');
      els.timerText.textContent = `${m}:${s}`;
    }, 500);
  }
  function renderQuestion(){
    const q = state.questions[state.index];
    if(!q){ finishQuiz(); return; }
    const given = state.answers[q.id];
    els.topicBadge.textContent = `${q.topicId}. ${q.topicTitle}`;
    els.typeBadge.textContent = q.type;
    els.progressText.textContent = `${state.index+1}/${state.questions.length}`;
    const correct = Object.values(state.answers).filter(a => a.correct).length;
    els.scoreText.textContent = `${correct} jó`;
    els.progressBar.style.width = `${((state.index)/state.questions.length)*100}%`;
    els.questionText.textContent = q.question;
    els.answers.innerHTML = q.options.map((opt, i) => {
      let cls = 'answer';
      if(given){
        cls += ' disabled';
        if(opt === q.answer) cls += ' correct';
        if(opt === given.choice && !given.correct) cls += ' wrong';
      }
      return `<button class="${cls}" data-choice="${escapeAttr(opt)}"><span class="letter">${LETTERS[i]}</span><span>${escapeHtml(opt)}</span></button>`;
    }).join('');
    els.explainBox.open = !!given && state.mode === 'learn';
    els.explainBox.classList.toggle('hidden', !given && state.mode === 'exam');
    els.explainText.textContent = given || state.mode === 'learn' ? q.explanation : 'Vizsga módban a magyarázat a válasz után jelenik meg.';
    $$('.answer').forEach(btn => btn.addEventListener('click', () => choose(btn.dataset.choice)));
    els.prevBtn.disabled = state.index === 0;
    els.nextBtn.textContent = state.index === state.questions.length-1 ? 'Befejezés →' : 'Következő →';
  }
  function choose(choice){
    const q = state.questions[state.index];
    if(state.answers[q.id]) return;
    const correct = choice === q.answer;
    state.answers[q.id] = { choice, correct };
    if(correct) removeWeak(q.id); else addWeak(q.id);
    if(state.mode === 'exam'){
      // in exam mode still lock selection, but do not reveal colors until finish? We reveal minimal by not opening explanation.
      els.explainBox.classList.add('hidden');
    }
    renderQuestion();
  }
  function markCurrent(){ const q = state.questions[state.index]; addWeak(q.id); els.markBtn.textContent = 'Megjelölve ✓'; setTimeout(()=>els.markBtn.textContent='Megjelölöm ismétlésre', 1000); }
  function next(){
    const q = state.questions[state.index];
    if(!state.answers[q.id]) addWeak(q.id);
    if(state.index < state.questions.length-1){ state.index++; renderQuestion(); }
    else finishQuiz();
  }
  function prev(){ if(state.index>0){ state.index--; renderQuestion(); } }
  function finishQuiz(){
    if(state.timer) clearInterval(state.timer);
    const total = state.questions.length;
    const correct = state.questions.filter(q => state.answers[q.id]?.correct).length;
    const missed = state.questions.filter(q => !state.answers[q.id]?.correct);
    const pct = total ? Math.round(correct/total*100) : 0;
    els.quizArea.classList.add('hidden');
    els.finishArea.classList.remove('hidden');
    els.progressBar.style.width = '100%';
    els.finishTitle.textContent = pct >= 85 ? 'Nagyon jó kör!' : pct >= 65 ? 'Jó irány, ismételd a hibásakat.' : 'Még gyakorolni kell, de ez pont erre való.';
    els.finishText.textContent = `Eredmény: ${correct}/${total}. A hibás vagy kihagyott kérdések bekerültek az ismétlő listába.`;
    els.finalScore.textContent = pct + '%';
    els.finalCorrect.textContent = correct;
    els.finalWrong.textContent = missed.length;
    els.missedList.innerHTML = missed.slice(0,40).map(q => `<div class="missed-card"><strong>${escapeHtml(q.question)}</strong><small>${escapeHtml(q.topicTitle)} · helyes: ${escapeHtml(q.answer)}</small><p>${escapeHtml(q.explanation)}</p></div>`).join('') || '<p>Minden válasz helyes volt. Szép munka.</p>';
    els.finishArea.scrollIntoView({behavior:'smooth', block:'start'});
  }
  function restartSame(){ if(state.lastConfig){ selectIds(state.lastConfig.selected); els.questionLimit.value = state.lastConfig.limit; els.shuffleToggle.checked = state.lastConfig.shuffle; els.weakOnly.checked = state.lastConfig.weak; els.modeSelect.value = state.lastConfig.mode; buildQuiz(); } }
  function retryWrong(){ els.weakOnly.checked = true; els.questionLimit.value = 'all'; buildQuiz(); }
  function escapeHtml(s){ return String(s).replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch])); }
  function escapeAttr(s){ return escapeHtml(s).replace(/'/g,'&#39;'); }
  els.selectAll.addEventListener('click', () => selectIds(topics.map(t=>t.id)));
  els.clearAll.addEventListener('click', () => selectIds([]));
  els.coreSet.addEventListener('click', () => selectIds([2,3,4,5,6,9,10,11,13]));
  els.startBtn.addEventListener('click', buildQuiz);
  els.heroStart.addEventListener('click', buildQuiz);
  els.nextBtn.addEventListener('click', next);
  els.prevBtn.addEventListener('click', prev);
  els.markBtn.addEventListener('click', markCurrent);
  els.restartSame.addEventListener('click', restartSame);
  els.retryWrong.addEventListener('click', retryWrong);
  els.resetStats.addEventListener('click', () => { setWeak([]); alert('Hibás lista törölve.'); });
  document.addEventListener('keydown', e => {
    if(els.quizArea.classList.contains('hidden')) return;
    const q = state.questions[state.index]; if(!q) return;
    if(['1','2','3','4','a','b','c','d','A','B','C','D'].includes(e.key)){
      const idx = ['1','2','3','4'].includes(e.key) ? Number(e.key)-1 : 'abcd'.indexOf(e.key.toLowerCase());
      const opt = q.options[idx]; if(opt) choose(opt);
    } else if(e.key === 'Enter' || e.key === 'ArrowRight') next();
    else if(e.key === 'ArrowLeft') prev();
  });
  renderTopics();
})();
