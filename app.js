const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Відкрити меню');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Закрити меню':'Відкрити меню');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const services={
 diagnostic:{title:'Діагностика та ремонт',copy:'Коли авто поводиться інакше, варто почати з пошуку причини. Перевірка допомагає скласти зрозумілий план наступних дій.',items:['Комп’ютерна діагностика систем автомобіля','Перевірка двигуна та електрообладнання','Огляд гальмівної системи','Обговорення результатів і плану ремонту']},
 maintenance:{title:'Технічне обслуговування',copy:'Регулярний догляд — це увага до ресурсу автомобіля. Перелік робіт підбирається під модель, стан та рекомендації виробника.',items:['Заміна моторної оливи та фільтрів','Перевірка рівня та стану технічних рідин','Огляд приводних ременів та основних вузлів','Рекомендації щодо наступного обслуговування']},
 wheels:{title:'Колеса та ходова',copy:'Комфорт за кермом починається з того, як автомобіль тримається дороги. Перевіримо те, що впливає на керованість.',items:['Сезонний шиномонтаж і балансування','Перевірка стану шин','Діагностика підвіски та кермового керування','Пошук причин сторонніх звуків і вібрацій']}
};
const dialog=document.querySelector('#service-dialog');let selectedService='';
document.querySelectorAll('[data-service]').forEach(button=>button.addEventListener('click',()=>{const service=services[button.dataset.service];selectedService=service.title;document.querySelector('#dialog-title').textContent=service.title;document.querySelector('#dialog-copy').textContent=service.copy;document.querySelector('#dialog-list').replaceChildren(...service.items.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));dialog.showModal();}));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
function chooseService(value){document.querySelector('#service').value=value;document.querySelector('#contact').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});document.querySelector('#name').focus({preventScroll:true});}
document.querySelector('#dialog-choose').addEventListener('click',()=>{dialog.close();chooseService(selectedService);});
document.querySelectorAll('[data-select]').forEach(button=>button.addEventListener('click',()=>chooseService(button.dataset.select)));
document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  window.location.assign('./thanks.html');
});

const channelDialog = document.querySelector('#channel-dialog');
for (const button of document.querySelectorAll('[data-channel]')) {
  button.addEventListener('click', () => {
    document.querySelector('#channel-title').textContent = button.dataset.channel;
    channelDialog.showModal();
  });
}
channelDialog.querySelector('a').addEventListener('click', () => channelDialog.close());
