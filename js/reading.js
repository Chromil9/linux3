(function(){
  const topics = window.LINUX_TOPICS || [];
  const $ = sel => document.querySelector(sel);
  const toc = $('#tocList');
  const list = $('#articleList');
  const search = $('#readSearch');
  function escapeHtml(s){ return String(s).replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch])); }
  function diagram(type, topic){
    const title = escapeHtml(topic.title.split(':')[0]);
    if(type === 'layers') return `<div class="box-stack mini-diagram"><div>Alkalmazások</div><div>Shell</div><div>Fájlrendszer</div><div>Kernel</div><div>Hardver</div></div>`;
    if(type === 'pipeline') return `<div class="flow mini-diagram"><span>stdout</span><b>|</b><span>stdin</span><b>|</b><span>szűrő</span></div>`;
    if(type === 'fork') return `<div class="flow mini-diagram"><span>szülő</span><b>fork()</b><span>gyerek</span><b>wait()</b><span>státusz</span></div>`;
    if(type === 'pipe_c') return `<div class="flow mini-diagram"><span>write pfd[1]</span><b>→</b><span>pipe</span><b>→</b><span>read pfd[0]</span></div>`;
    if(type === 'fifo') return `<div class="flow mini-diagram"><span>kliens</span><b>→</b><span>server_fifo</span><b>→</b><span>szerver</span><b>↩</b><span>kliens_fifo</span></div>`;
    if(type === 'regex') return `<div class="box-stack mini-diagram"><div>^ eleje</div><div>[0-9]+ minta</div><div>$ vége</div></div>`;
    if(type === 'filters') return `<div class="flow mini-diagram"><span>grep</span><b>+</b><span>sed</span><b>+</b><span>awk</span></div>`;
    if(type === 'filesystem') return `<div class="box-stack mini-diagram"><div>/</div><div>/home · /etc · /var</div><div>inode → adatblokkok</div></div>`;
    if(type === 'process') return `<div class="flow mini-diagram"><span>READY</span><b>→</b><span>RUN</span><b>→</b><span>WAIT</span><b>→</b><span>ZOMBIE</span></div>`;
    if(type === 'exec') return `<div class="flow mini-diagram"><span>régi programkép</span><b>exec</b><span>új programkép</span></div>`;
    if(type === 'ipc') return `<div class="box-stack mini-diagram"><div>signals</div><div>pipe · FIFO · popen</div><div>shared memory · socket</div></div>`;
    return `<div class="box-stack mini-diagram"><div>${title}</div><div>fogalom</div><div>példa</div><div>csapda</div></div>`;
  }
  function article(t){
    const facts = t.facts.slice(0,10);
    return `<article id="tema-${t.id}" class="newspaper card read-article" data-text="${escapeHtml((t.title+' '+t.subtitle+' '+t.article.lead+' '+t.facts.map(f=>f.term+' '+f.definition).join(' ')).toLowerCase())}">
      <p class="eyebrow">${t.id}. téma</p>
      <h1>${escapeHtml(t.title)}</h1>
      <p class="lead">${escapeHtml(t.article.lead)}</p>
      <div class="fact-cloud">${t.facts.map(f=>`<span class="fact-chip">${escapeHtml(f.term)}</span>`).join('')}</div>
      <div class="article-grid">
        <div class="article-body">
          ${t.article.sections.map(s => `<h3>${escapeHtml(s.heading)}</h3><p>${escapeHtml(s.body)}</p><ul>${s.bullets.map(b=>`<li>${escapeHtml(b)}</li>`).join('')}</ul>`).join('')}
          <h3>Vizsgatippek</h3>
          <ul>${t.article.examTips.map(x=>`<li>${escapeHtml(x)}</li>`).join('')}</ul>
        </div>
        <aside class="diagram-card">
          <h3>Mini ábra</h3>
          <div class="diagram">${diagram(t.diagram, t)}</div>
          <table class="term-table"><thead><tr><th>Fogalom</th><th>Lényeg</th></tr></thead><tbody>${facts.map(f=>`<tr><td>${escapeHtml(f.term)}</td><td>${escapeHtml(f.definition)}</td></tr>`).join('')}</tbody></table>
        </aside>
      </div>
    </article>`;
  }
  function render(){
    toc.innerHTML = topics.map(t => `<a class="toc-link" href="#tema-${t.id}">${t.id}. ${escapeHtml(t.title)}</a>`).join('');
    list.innerHTML = topics.map(article).join('');
  }
  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    document.querySelectorAll('.read-article').forEach(a => {
      a.style.display = !q || a.dataset.text.includes(q) ? '' : 'none';
    });
  });
  render();
})();
