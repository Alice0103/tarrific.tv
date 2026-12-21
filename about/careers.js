const department = document.querySelector('#career-department');
const market = document.querySelector('#career-market');
const roles = [...document.querySelectorAll('.career-role')];
function filterRoles() {
  let count = 0;
  for (const role of roles) {
    const matches = (department.value === 'all' || role.dataset.department === department.value)
      && (market.value === 'all' || role.dataset.market === market.value);
    role.hidden = !matches;
    if (matches) count++;
  }
  document.querySelector('#career-count').textContent = count + (count === 1 ? ' role' : ' roles');
  document.querySelector('#career-empty').hidden = count > 0;
}
department.addEventListener('change', filterRoles);
market.addEventListener('change', filterRoles);
document.querySelector('#career-reset').addEventListener('click', () => {
  department.value = market.value = 'all';
  filterRoles();
});
filterRoles();
