(() => {
  const { toast } = window.CN.util;
  function el(tag, attrs, children = []) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (key === 'text') node.textContent = value;
      else if (key === 'onclick') node.addEventListener('click', value);
      else node.setAttribute(key, value);
    }
    node.append(...children);
    return node;
  }
  const toolbar = document.querySelector('#guideFilters');
  const list = document.querySelector('#guideList');
  const key = 'carbonnet-reading-list';
  let saved = new Set();
  try { saved = new Set(JSON.parse(localStorage.getItem(key) || '[]')); } catch {}
  const labels = new Map([['all', '全部'], ...topics.map(topic => [topic.id, topic.name]), ['saved', '已收藏']]);
  let active = 'all';
  function render() {
    toolbar.replaceChildren();
    for (const [id, name] of labels) {
      toolbar.append(el('button', { class:'btn btn-sm ' + (id === active ? 'btn-primary' : 'btn-ghost'),
        'aria-pressed': String(id === active), text: name, onclick: () => {
          active = id;
          render();
          toolbar.querySelector('[aria-pressed="true"]').focus();
        } }));
    }
    list.replaceChildren();
    const selected = papers.filter(paper => active === 'all' || (active === 'saved' ? saved.has(paper.id) : paper.topics.includes(active)));
    document.querySelector('#guideCount').textContent = selected.length + ' 篇导读';
    for (const paper of selected) {
      const article = el('article', {class: 'card guide-card'});
      const bookmark = el('button', { class:'btn btn-ghost btn-sm', text:saved.has(paper.id) ? '取消收藏' : '收藏导读',
        'aria-pressed': String(saved.has(paper.id)), onclick: () => {
          if (saved.has(paper.id)) saved.delete(paper.id); else saved.add(paper.id);
          try { localStorage.setItem(key, JSON.stringify([...saved])); } catch { toast('当前浏览器只能在本次浏览中保留收藏'); }
          if (active === 'saved') { render(); toolbar.querySelector('[aria-pressed="true"]').focus(); }
          else { bookmark.textContent = saved.has(paper.id) ? '取消收藏' : '收藏导读'; bookmark.setAttribute('aria-pressed', String(saved.has(paper.id))); }
        } });
      article.append(el('p', {class:'eyebrow', text:paper.journal + ' / ' + paper.year}),
        el('h2',{text:paper.zh}), el('p',{class:'guide-source',text:paper.author + ' · ' + paper.title}),
        el('p',{text:paper.finding}), el('details',{},[el('summary',{text:'阅读时留意'}),el('p',{text:paper.reading})]),
        el('div',{class:'guide-actions'},[bookmark,el('a',{href:'https://doi.org/'+paper.doi,rel:'noreferrer noopener',target:'_blank',text:'原文 DOI ↗'})]));
      list.append(article);
    }
    if (!selected.length) list.append(el('p',{class:'state-note',text:'尚未收藏文献。在导读卡片上选择「收藏导读」即可加入。'}));
  }
  render();
})();