
'use strict';
const base=document.body.dataset.base;
const safeRead=(key,fallback)=>{try{return localStorage.getItem(key)||fallback;}catch{return fallback;}};
const save=(key,value)=>{try{localStorage.setItem(key,value);}catch{}};
const theme=safeRead('penned-shortcuts-theme',matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
document.documentElement.dataset.theme=theme;
document.querySelector('button[data-theme-toggle]').addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;save('penned-shortcuts-theme',next);});
const menu=document.querySelector('[data-menu]');menu.addEventListener('click',()=>{const open=document.body.classList.toggle('nav-open');menu.setAttribute('aria-expanded',String(open));});
document.addEventListener('click',e=>{if(document.body.classList.contains('nav-open')&&!e.target.closest('.sidebar,[data-menu]')){document.body.classList.remove('nav-open');menu.setAttribute('aria-expanded','false');}});
let timer;function notify(message){const toast=document.querySelector('.toast');toast.textContent=message;toast.hidden=false;clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,2200);}
document.querySelectorAll('[data-copy],[data-copy-value]').forEach(button=>button.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(button.dataset.copyValue||button.closest('.code-block').querySelector('code').textContent);notify('Copied to clipboard');}catch{notify('Clipboard unavailable. Select and copy the code directly.');}}));
const languageButtons=[...document.querySelectorAll('[data-example-language]')];
function language(value){languageButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.exampleLanguage===value)));document.querySelectorAll('[data-example]').forEach(p=>p.hidden=p.dataset.example!==value);}
const preferred=safeRead('penned-shortcuts-language','cURL');language(languageButtons.some(b=>b.dataset.exampleLanguage===preferred)?preferred:(languageButtons[0]?.dataset.exampleLanguage||'cURL'));
languageButtons.forEach(b=>b.addEventListener('click',()=>{language(b.dataset.exampleLanguage);save('penned-shortcuts-language',b.dataset.exampleLanguage);}));
for(const code of document.querySelectorAll('[data-highlight]')){
 const text=code.textContent,pattern=/(#[^\n]*|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:const|let|var|import|from|if|else|throw|await|async|try|catch|return|guard|true|false|null|None|with|as)\b|-?\b\d+(?:\.\d+)?\b)/g;
 code.replaceChildren();let offset=0;
 for(const m of text.matchAll(pattern)){code.append(document.createTextNode(text.slice(offset,m.index)));const span=document.createElement('span');span.className=/^["']/.test(m[0])?'token-string':/^(#|\/\/)/.test(m[0])?'token-comment':/^-?\d/.test(m[0])?'token-number':'token-keyword';span.textContent=m[0];code.append(span);offset=m.index+m[0].length;}
 code.append(document.createTextNode(text.slice(offset)));
}
const dialog=document.querySelector('.search-dialog'),input=document.querySelector('#docs-search'),results=document.querySelector('[data-search-results]'),status=document.querySelector('[data-search-status]');
let indexPromise,searchID=0,opener;
function openSearch(){opener=document.activeElement;dialog.showModal();input.focus();indexPromise??=fetch(base+'/search-index.json',{credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error();return r.json();});indexPromise.catch(()=>{status.textContent='Search is temporarily unavailable. Browse the navigation or try again.';indexPromise=null;});}
document.querySelector('[data-search-open]').addEventListener('click',openSearch);
document.querySelector('[data-search-close]').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>opener?.focus());
dialog.addEventListener('click',e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)dialog.close();});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.target.closest('input,textarea,select,[contenteditable]')){e.preventDefault();openSearch();}if(e.key==='Escape'){document.body.classList.remove('nav-open');menu.setAttribute('aria-expanded','false');}});
input.addEventListener('input',async()=>{const id=++searchID,query=input.value.trim().toLowerCase();results.replaceChildren();if(!query){status.textContent='Type to search the current reference.';return;}status.textContent='Searching…';try{
 const index=await indexPromise;if(id!==searchID)return;const words=query.split(/\s+/);const found=index.map(p=>{const title=p.title.toLowerCase(),body=(p.summary+' '+p.text).toLowerCase();return {p,score:words.every(w=>title.includes(w)||body.includes(w))?words.reduce((s,w)=>s+(title.includes(w)?12:1),0)+(title===query?30:0):0};}).filter(x=>x.score).sort((a,b)=>b.score-a.score||a.p.path.localeCompare(b.p.path)).slice(0,35);
 status.textContent=found.length?found.length+' matching pages and headings':'No matching documentation. Try a resource name, endpoint path, property or error code.';
 for(const {p}of found){const a=document.createElement('a');a.className='search-result';a.href=base+(p.path?'/'+p.path:'');const category=document.createElement('small');category.textContent=p.category;const title=document.createElement('strong');title.textContent=p.title;const summary=document.createElement('p');summary.textContent=p.summary;a.append(category,title,summary);results.append(a);}
 }catch{status.textContent='Search could not load. Browse the navigation and retry.';}});
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){document.querySelectorAll('.toc a').forEach(a=>{if(a.hash==='#'+e.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}},{rootMargin:'-90px 0px -60% 0px'});document.querySelectorAll('main section[id]').forEach(s=>observer.observe(s));}
