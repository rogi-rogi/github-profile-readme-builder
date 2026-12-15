'use strict';
try {
 const preference=localStorage.getItem('profile-editor-theme');
 document.documentElement.dataset.theme=preference||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
} catch {}
function sourceLink(title,url){
 const link=create('a',title);
 link.href=url;
 link.target='_blank';
 link.rel='noopener';
 return link;
}
for(const [key,title] of Object.entries(tabs)){
 const details=create('details');
 details.append(create('summary',title+' ('+fmt(numbers(key))+')'));
 $('sourceCategories').append(details);
 details.addEventListener('toggle',()=>{
  if(!details.open||details.children.length>1)return;
  const list=create('ul');
  let sets;
  if(isSet(key)){
   sets=create('select');
   sets.setAttribute('aria-label',title+' 원작 세트');
   for(const [id,c] of Object.entries(collections)){
    if(c.total&&(key==='icons'||c.tech))sets.add(new Option(c.name+' ('+fmt(c.total)+')',id));
   }
   details.append(sets);
   sets.onchange=drawSources;
  }
  details.append(list);
  function drawSources(){
   const items=sets?idsFor(sets.value):lists[key];
   const links=document.createDocumentFragment();
   for(const entry of items){
    const row=sets?{title:entry,source:'https://icon-sets.iconify.design/'+sets.value+'/'+entry+'/'}:entry;
    const li=create('li');
    li.append(sourceLink(row.title,row.source));
    links.append(li);
   }
   list.replaceChildren(links);
  }
  drawSources();
 });
}
