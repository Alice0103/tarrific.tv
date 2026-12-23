const orderSteps = [
  { title:'Click', copy:'A viewer clicks an ad during an episode and lands on your website.', label:'Explore web campaigns', href:'../../app-web/web/' },
  { title:'Product page', copy:'Magalu sends shoppers directly to the featured product online. The same checks for invalid traffic apply to its app and web ads.', label:'View the Magalu case study', href:'../../cases/magalu/' },
  { title:'Purchase', copy:'Choose how much to spend per order or how much revenue you want to earn for each dollar of ad spend.', label:'Choose a route to purchase', href:'#routes' },
  { title:'Repeat', copy:'Track how many first-time customers order again to see whether your ads attract returning buyers.', label:'Explore retail campaigns', href:'../../solutions/commerce/' }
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
