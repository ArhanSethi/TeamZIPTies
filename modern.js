(() => {
  'use strict';
  const menuButton=document.querySelector('.menu-button');
  const menu=document.getElementById('nav-menu');
  const moreButton=document.querySelector('.more-button');
  const moreLinks=document.getElementById('more-links');
  const closeMore=()=>{moreLinks.hidden=true;moreButton.setAttribute('aria-expanded','false');};
  const closeMenu=()=>{menu.classList.remove('is-open');menuButton.setAttribute('aria-expanded','false');closeMore();};
  menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menu.classList.toggle('is-open',open);if(!open)closeMore();});
  moreButton.addEventListener('click',()=>{const open=moreLinks.hidden;moreLinks.hidden=!open;moreButton.setAttribute('aria-expanded',String(open));});
  document.addEventListener('click',event=>{if(!event.target.closest('.more-menu'))closeMore();if(!event.target.closest('.site-header'))closeMenu();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){if(!moreLinks.hidden){closeMore();moreButton.focus();}else if(menu.classList.contains('is-open')){closeMenu();menuButton.focus();}}});
  matchMedia('(min-width:821px)').addEventListener('change',closeMenu);
  const form=document.getElementById('contact-form');
  if(form)form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const subject=`Website enquiry from ${data.get('firstName')} ${data.get('lastName')}`;const body=`Name: ${data.get('firstName')} ${data.get('lastName')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;const url=`mailto:teamzipties@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;const link=document.createElement('a');link.href=url;link.click();const status=document.getElementById('form-status');status.textContent='Your message is ready to review in your email app. It has not been sent by this website.';const retry=document.createElement('a');retry.href=url;retry.textContent=' Open the draft again.';status.append(retry);});
  const dialog=document.getElementById('photo-dialog');
  if(dialog){const enlarged=document.getElementById('enlarged-photo');let trigger;document.querySelectorAll('.gallery-photo').forEach(button=>button.addEventListener('click',()=>{trigger=button;enlarged.src=button.dataset.photo;enlarged.alt=button.querySelector('img').alt;document.getElementById('photo-caption').textContent=enlarged.alt;dialog.showModal();}));dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}});dialog.addEventListener('close',()=>trigger?.focus());}
})();
