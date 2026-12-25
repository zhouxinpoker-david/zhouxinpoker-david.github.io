const tabs = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('[data-section]')];
function showSection(val){
  const chosen=tabs.some(t=>t.dataset.filter===val)?val:'all';
  tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.filter===chosen)));
  cards.forEach(c=>c.hidden=chosen!=='all'&&c.dataset.section!==chosen);
}
tabs.forEach(t=>t.addEventListener('click',()=>showSection(t.dataset.filter)));
document.querySelector('.filters').hidden=false;
