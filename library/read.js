const search = document.querySelector('#event-search');
if (search) {
  const region = document.querySelector('#event-region');
  const date = document.querySelector('#event-date');
  const type = document.querySelector('#event-type');
  const cards = [...document.querySelectorAll('.event-card')];
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function filter() {
    let count = 0;
    const now = new Date();
    const today = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
    const query = normalize(search.value.trim());
    for (const card of cards) {
      const past = card.dataset.end < today;
      const show = normalize(card.dataset.search).includes(query)
        && (region.value === 'all' || card.dataset.region === region.value)
        && (type.value === 'all' || card.dataset.kind === type.value)
        && (date.value === 'all' || (date.value === 'past' ? past : !past));
      card.hidden = !show;
      if (show) count++;
    }
    document.querySelector('#event-count').textContent = count + ' event' + (count === 1 ? '' : 's');
    document.querySelector('#event-empty').hidden = count !== 0;
    document.querySelector('.event-grid').hidden = count === 0;
    const noFutureEvents = date.value === 'upcoming' && !cards.some(card => card.dataset.end >= today);
    document.querySelector('#event-empty-title').textContent = noFutureEvents
      ? 'New events are on the way. Stay tuned!'
      : date.value === 'upcoming' ? 'No upcoming events match your selection.' : 'No events match your selection.';
    document.querySelector('#event-empty-copy').textContent = noFutureEvents
      ? 'Follow tarrific.tv on LinkedIn for upcoming announcements, or explore our past events.'
      : 'Try another region, event type or search term.';
    document.querySelector('#event-follow').hidden = !noFutureEvents;
    document.querySelector('#event-past').hidden = !noFutureEvents;
    document.querySelector('#event-reset').hidden = noFutureEvents;
  }
  const resetFilters = () => { search.value = ''; region.value = type.value = 'all'; };
  document.querySelector('#event-past').addEventListener('click', () => {
    resetFilters(); date.value = 'past'; filter(); date.focus();
  });
  document.querySelector('#event-reset').addEventListener('click', () => {
    resetFilters(); date.value = 'all'; filter(); search.focus();
  });
  search.addEventListener('input', filter);
  region.addEventListener('change', filter);
  date.addEventListener('change', filter);
  type.addEventListener('change', filter);
  filter();
}
const all=q=>[...document.querySelectorAll(q)];
all('[data-blog-filter]').forEach(btn=>btn.onclick=()=>{
 const cat=btn.dataset.blogFilter;
 all('[data-blog-filter]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
 all('[data-blog-card]').forEach(a=>a.hidden=cat!=='all'&&a.dataset.category!==cat);
 all('.featured-block,.more-articles').forEach(el=>el.hidden=!el.querySelector('[data-blog-card]:not([hidden])'));
});
const form=document.querySelector('#demo');
if(form)form.onsubmit=e=>{
 e.preventDefault();
 const body=[...new FormData(form)].map(([k,v])=>k+': '+v).join('\n');
 location.href='mailto:marketing@tarrific.tv?subject=Demo%20request&body='+encodeURIComponent(body)
};
