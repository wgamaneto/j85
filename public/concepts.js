(() => {
 'use strict';
 function init(){
 const root=document.querySelector('.j85-root');
 if(!root || root.dataset.ready)return;
 root.dataset.ready='true';root.classList.add('js-enabled');
 const toggle=root.querySelector('.menu-toggle');
 const header=root.querySelector('.site-header');
 const closeMenu=()=>{if(!toggle)return;toggle.setAttribute('aria-expanded','false');header.classList.remove('nav-open');};
 toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));header.classList.toggle('nav-open',open);});
 root.querySelectorAll('.site-nav a').forEach(a=>a.addEventListener('click',closeMenu));
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&toggle?.getAttribute('aria-expanded')==='true'){closeMenu();toggle.focus();}});
 const wide=matchMedia('(min-width:801px)');wide.addEventListener('change',event=>{if(event.matches)closeMenu();});
 const form=root.querySelector('.catalog-tools');
 if(form){
 const search=form.querySelector('input');
 const profile=form.querySelector('select');
 const cards=[...root.querySelectorAll('[data-product]')];
 const count=form.querySelector('[data-result-count]');
 const empty=root.querySelector('.empty-catalog');
 const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 const filter=()=>{
 let visible=0;
 const query=normalize(search.value);
 cards.forEach(card=>{const show=normalize(card.dataset.name).includes(query)&&(!profile.value||card.dataset.profile===profile.value);card.hidden=!show;if(show)visible++;});
 count.textContent=visible+' '+(visible===1?'aroma encontrado':'aromas encontrados');
 empty.hidden=visible!==0;
 };
 form.addEventListener('input',filter);form.addEventListener('change',filter);
 form.addEventListener('submit',event=>event.preventDefault());
 // The reset event fires before the browser restores the controls' default values.
 form.addEventListener('reset',()=>setTimeout(filter,0));
 root.querySelector('[data-reset-catalog]')?.addEventListener('click',()=>{form.reset();search.focus();});
 filter();
 }
 const dialog=root.querySelector('.lightbox');
 let photoTrigger=null;
 root.querySelectorAll('[data-photo]').forEach(button=>button.addEventListener('click',event=>{
 if(!dialog?.showModal)return;
 event.preventDefault();
 photoTrigger=button;
 dialog.querySelector('img').src=button.dataset.photo;
 dialog.querySelector('img').alt=button.dataset.alt;
 dialog.querySelector('p').textContent=button.dataset.caption;
 dialog.showModal();
 }));
 dialog?.querySelector('[data-close-dialog]')?.addEventListener('click',()=>dialog.close());
 dialog?.addEventListener('close',()=>photoTrigger?.focus());
 dialog?.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
 document.addEventListener('j85:navigate',init);
})();
