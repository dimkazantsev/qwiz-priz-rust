'use strict';
document.addEventListener('DOMContentLoaded',()=>{
 for(const id of ['studentLogin','studentRegister','changeProfile','passwordForm']){
  const form=document.getElementById(id);if(!form)continue;
  form.addEventListener('submit',e=>e.preventDefault());
  for(const node of form.querySelectorAll('input,button,select,textarea'))node.disabled=true;
 }
 const status=document.getElementById('authMessage'),panel=document.getElementById('authPanel');
 if(status&&panel?.parentElement){panel.parentElement.insertBefore(status,panel);status.hidden=false;status.textContent='Профиль участника пока недоступен в этой версии игры.';status.classList.add('error');}
},{once:true});
