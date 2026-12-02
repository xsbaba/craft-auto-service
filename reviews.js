const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Відкрити меню');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Закрити меню':'Відкрити меню');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const cards=[...document.querySelectorAll('.review-card')],search=document.querySelector('#review-search'),more=document.querySelector('#more-reviews');
let limit=12;
function render(){const query=search.value.trim().toLocaleLowerCase('uk');const matched=cards.filter(card=>card.textContent.toLocaleLowerCase('uk').includes(query));cards.forEach(card=>{card.hidden=true;});matched.slice(0,limit).forEach(card=>{card.hidden=false;});document.querySelector('#review-count').textContent=`Показано ${Math.min(limit,matched.length)} із ${matched.length} відгуків`;more.hidden=matched.length<=limit;document.querySelector('.empty-reviews').hidden=matched.length!==0;}
search.addEventListener('input',()=>{limit=12;render();});
more.addEventListener('click',()=>{const first=limit;limit+=12;render();const visible=cards.filter(c=>!c.hidden);if(visible[first]){visible[first].setAttribute('tabindex','-1');visible[first].focus({preventScroll:true});}});
render();
