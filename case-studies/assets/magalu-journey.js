for (const module of document.querySelectorAll('.magalu-journey')) {
  const tabs = [...module.querySelectorAll('[role="tab"]')];
  const scenes = module.querySelector('[role="tabpanel"]');
  function select(tab, focus = false) {
    const mode = tab.dataset.set;
    tabs.forEach(button => {
      button.setAttribute('aria-selected', String(button === tab));
      button.tabIndex = button === tab ? 0 : -1;
    });
    scenes.setAttribute('aria-labelledby', tab.id);
    scenes.querySelectorAll('.face').forEach(frame => { frame.hidden = !frame.classList.contains(mode); });
    scenes.querySelectorAll('[data-app][data-web]').forEach(label => { label.textContent = label.dataset[mode]; });
    if (focus) tab.focus();
  }
  tabs.forEach(tab => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      event.preventDefault();
      select(event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs[1] : tabs.find(other => other !== tab), true);
    });
  });
}
