const orderSteps = [
  { title:'Click', copy:'Viewers click from the episode straight to your landing page or web store.', label:'Explore Web', href:'../../app-web/web/' },
  { title:'Product page', copy:'Magalu’s web store runs on the same buy as its app campaign: viewers click straight through to product pages, with the same traffic-quality controls in place.', label:'Read the Magalu case', href:'../../cases/magalu/' },
  { title:'Purchase', copy:'Set a ROAS or cost-per-purchase target. Installs and clicks are inputs, not goals.', label:'Choose a route to purchase', href:'#routes' },
  { title:'Repeat', copy:'The e-commerce solution tracks repeat purchase as a guardrail alongside first order as the primary event.', label:'Explore E-commerce', href:'../../solutions/commerce/' }
];
const targets = [...document.querySelectorAll('[data-order-step]')];
const detail = document.querySelector('#order-step-detail');
for (const target of targets) {
  target.addEventListener('click', () => {
    const step = orderSteps[Number(target.dataset.orderStep) - 1];
    detail.querySelector('h3').textContent = step.title;
    detail.querySelector('p').textContent = step.copy;
    const link = detail.querySelector('a');
    link.textContent = step.label;
    link.href = step.href;
    targets.forEach(button => button.setAttribute('aria-pressed', String(button === target)));
  });
}
