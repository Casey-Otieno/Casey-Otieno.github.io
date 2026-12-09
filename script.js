'use strict';
document.documentElement.classList.add('js');
const menuButton=document.querySelector('.menu-toggle');
const menu=document.querySelector('#main-menu');
if(menuButton&&menu){
 const close=()=>{menuButton.setAttribute('aria-expanded','false');menu.classList.remove('is-open');};
 menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));menu.classList.toggle('is-open',!open);});
 menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',close));
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuButton.getAttribute('aria-expanded')==='true'){close();menuButton.focus();}});
 window.matchMedia('(min-width: 801px)').addEventListener('change',close);
}
const filterRow=document.querySelector('.filter-row');
if(filterRow){
 filterRow.hidden=false;
 const cards=[...document.querySelectorAll('[data-category]')];
 const status=document.querySelector('#filter-status');
 filterRow.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
   filterRow.querySelectorAll('button').forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
   const category=button.dataset.filter;
   document.querySelector('.project-grid').classList.toggle('is-filtered',category!=='all');
   cards.forEach(card=>{card.hidden=category!=='all'&&card.dataset.category!==category;});
   const count=cards.filter(card=>!card.hidden).length;
   if(status)status.textContent=`Showing ${count} ${category==='all'?'selected projects':button.textContent.trim().toLowerCase()+' projects'}.`;
 }));
}
const printButton=document.querySelector('.print-button');
if(printButton){printButton.hidden=false;printButton.addEventListener('click',()=>window.print());}
document.querySelectorAll('[data-year]').forEach(node=>node.textContent=String(new Date().getFullYear()));
