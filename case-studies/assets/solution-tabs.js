const tabs = [...document.querySelectorAll('[role="tab"]')];

function selectTab(tab, focus = false) {
  for (const item of tabs) {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  }
  if (focus) tab.focus();
}

function selectFromHash() {
  selectTab(location.hash === '#industries' ? tabs[1] : tabs[0]);
}
function activate(tab) {
  selectTab(tab, true);
  const hash = tab === tabs[1] ? '#industries' : location.pathname;
  history.replaceState(null, '', hash);
}

for (const tab of tabs) {
  tab.addEventListener('click', () => activate(tab));
  tab.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    activate(event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs[1] : tabs.find(item => item !== tab));
  });
}
window.addEventListener('hashchange', selectFromHash);
selectFromHash();
