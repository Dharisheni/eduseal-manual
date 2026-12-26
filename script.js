(() => {
  const topics = [...document.querySelectorAll('[data-guide]')];
  const links = [...document.querySelectorAll('[data-topic]')];
  const sidebar = document.querySelector('#sidebar');
  const menu = document.querySelector('#menu');
  const search = document.querySelector('#search');
  const searchStatus = document.querySelector('#search-status');
  const dialog = document.querySelector('#lightbox');
  const theme = document.querySelector('#theme');
  const topicMap = new Map(topics.map(x=>[x.id,x]));
  function closeMenu(){sidebar.classList.remove('open');menu.setAttribute('aria-expanded','false');}
  function route(){
    let id=location.hash.slice(1)||'overview';
    if(!topicMap.has(id)) id='overview';
    for(const t of topics)t.hidden=t.id!==id;
    for(const a of links){if(a.dataset.topic===id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');}
    if(!search.value.trim()){
      for(const g of document.querySelectorAll('.navgroup'))g.open=!!g.querySelector('[aria-current="page"]');
    }
    document.title=topicMap.get(id).querySelector('h1').textContent+' | EduSeal User Manual';
    closeMenu(); window.scrollTo(0,0);
  }
  addEventListener('hashchange',route);
  menu.addEventListener('click',()=>{const open=sidebar.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
  for(const a of links)a.addEventListener('click',closeMenu);
  search.addEventListener('input',()=>{
    const q=search.value.trim().toLowerCase();
    let count=0;
    for(const a of links){
      const article=topicMap.get(a.dataset.topic);
      const match=!q||q.split(/\s+/).every(word=>article.textContent.toLowerCase().includes(word));
      a.hidden=!match;if(match)count++;
    }
    for(const g of document.querySelectorAll('.navgroup')){
      g.hidden=![...g.querySelectorAll('a')].some(a=>!a.hidden);
      g.open=q?!g.hidden:!!g.querySelector('[aria-current="page"]');
    }
    searchStatus.textContent=q?count+' matching '+(count===1?'guide':'guides'):'';
  });
  search.addEventListener('keydown',ev=>{if(ev.key==='Enter'){const first=links.find(a=>!a.hidden);if(first){location.hash=first.dataset.topic;search.blur();closeMenu();}}});
  function setTheme(value){document.documentElement.dataset.theme=value;theme.textContent=value==='dark'?'☀':'☾';theme.setAttribute('aria-label',value==='dark'?'Switch to light mode':'Switch to dark mode');}
  try{setTheme(localStorage.getItem('eduseal-guide-theme')||'light');}catch{setTheme('light');}
  theme.addEventListener('click',()=>{const value=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(value);try{localStorage.setItem('eduseal-guide-theme',value);}catch{}});
  for(const b of document.querySelectorAll('.zoom'))b.addEventListener('click',()=>{const img=b.querySelector('img');const image=dialog.querySelector('img');image.src=img.src;image.alt=img.alt;dialog.showModal();});
  document.querySelector('#close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  document.querySelector('#print').addEventListener('click',()=>{for(const img of document.querySelectorAll('figure img'))img.loading='eager';Promise.all([...document.querySelectorAll('figure img')].map(img=>img.decode().catch(()=>{}))).then(()=>window.print());});
  route();
})();
