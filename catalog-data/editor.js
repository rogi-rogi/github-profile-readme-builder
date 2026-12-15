'use strict';
$('closeSources').onclick=async()=>{
 const footer=$('sources');
 footer.inert=true;
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const height=footer.getBoundingClientRect().height;
  const slide=footer.animate([
   {marginBottom:'0px',opacity:1},
   {marginBottom:-height+'px',opacity:0}
  ],{duration:320,easing:'ease-in-out'});
  await slide.finished.catch(()=>{});
 }
 footer.hidden=true;
};
const help=$('editorHelp'), helpButton=$('helpToggle');
function setHelpOpen(open){
 helpButton.setAttribute('aria-expanded',String(open));
 helpButton.setAttribute('aria-label',open?'편집 도움말 닫기':'편집 도움말');
 helpButton.textContent=open?'×':'?';
}
helpButton.onclick=()=>setHelpOpen(helpButton.getAttribute('aria-expanded')!=='true');
document.addEventListener('pointerdown',event=>{
 if(!help.contains(event.target)&&helpButton.getAttribute('aria-expanded')==='true')setHelpOpen(false);
});
document.addEventListener('keydown',event=>{
 if(event.key==='Escape')setHelpOpen(false);
});

const sections=[
 {key:'cover',name:'Profile Banner',tab:'banners'},
 {key:'intro',name:'Introduction',tab:'motion'},
 {key:'stack',name:'Tech Stack',tab:'logos'},
 {key:'work',name:'Projects & Activity',tab:'widgets'}
];
const layout={};
const screenTheme=matchMedia('(prefers-color-scheme: dark)');
let preference;
try{preference=localStorage.getItem('profile-editor-theme')}catch{}
function updateTheme(){
 const mode=['light','dark'].includes(preference)?preference:(screenTheme.matches?'dark':'light');
 document.documentElement.dataset.theme=mode;
 for(const button of $('theme').children)button.setAttribute('aria-pressed',button.dataset.mode===mode);
}
for(const button of $('theme').children)button.onclick=()=>{
 preference=button.dataset.mode;updateTheme();
 try{localStorage.setItem('profile-editor-theme',preference)}catch{}
};
updateTheme();screenTheme.onchange=updateTheme;
let destination=sections[0];
const panelToggle=$('panelToggle');
function setPanelOpen(open){
 $('picker').inert=!open;
 $('workspace').classList.toggle('panel-closed',!open);
 panelToggle.setAttribute('aria-expanded',String(open));
 panelToggle.title=open?'사이드 패널 접기':'사이드 패널 펼치기';
 panelToggle.setAttribute('aria-label',panelToggle.title);
}
panelToggle.onclick=()=>setPanelOpen($('picker').inert);
$('helpEdit').onclick=()=>{
 setHelpOpen(false);
 setPanelOpen(true);
 showLibrary();
 $('nav').focus({preventScroll:true});
};
function selectSection(section){
 destination=section;
 showLibrary();selectTab(section.tab);drawProfile();
}
function pick(section,focus=true){
 setPanelOpen(true);
 selectSection(section);
 if(focus)$('nav').focus({preventScroll:true});
}
function catalogItem(r){
 return {row:r,mode:active,example:exampleFor(r)};
}
function place(r){
 const item=catalogItem(r);
 const entries=layout[destination.key]??=[];
 entries.push(item);
 showLibrary();drawProfile();
}
$('addText').onclick=()=>{
 const entries=layout[destination.key]??=[];
 entries.push({type:'text',text:''});
 drawProfile();
 const input=$('slots').querySelector('.editing .entry:last-child textarea');
 input.focus({preventScroll:true});
 input.scrollIntoView({block:'nearest'});
};
function drawTextEntry(wrap,item,source,remove){
 wrap.classList.add('text-entry');
 const input=create('textarea');
 input.rows=3;
 input.placeholder='텍스트 또는 Markdown을 입력하세요';
 input.setAttribute('aria-label',source.section.name+' 텍스트');
 input.value=item.text;
 input.oninput=()=>{
  item.text=input.value;
  updateLeaveWarning();
 };
 const handle=create('span');
 handle.title='드래그하여 이동';
 enableDrag(handle,source,wrap);
 const close=create('button');
 close.type='button';
 close.title='텍스트 박스 삭제';
 close.setAttribute('aria-label',close.title);
 close.onclick=remove;
 wrap.append(handle,input,close);
}
function addSlotButton(section){
 const b=create('button');b.className='block empty-slot';
 b.setAttribute('aria-label',section.name+' 항목 선택');
 const plus=create('span','+');plus.setAttribute('aria-hidden','true');
 b.append(plus,create('span',section.name));
 b.onclick=()=>pick(section);return b;
}
let exportedMarkdown=profileMarkdown();
function warnBeforeLeaving(event){
 event.preventDefault();
 event.returnValue=true;
}
function updateLeaveWarning(){
 if(profileMarkdown()===exportedMarkdown)window.removeEventListener('beforeunload',warnBeforeLeaving);
 else window.addEventListener('beforeunload',warnBeforeLeaving);
}
function drawProfile(){
 updateLeaveWarning();
 const slots=$('slots');slots.replaceChildren();
 for(const section of sections){
  const entries=layout[section.key]||[],el=create('section');el.className='slot';el.dataset.section=section.key;el.classList.toggle('editing',section===destination);
  if(section.key!=='cover'){
   const head=create('div');head.className='slothead';const title=create('button',section.name);
   title.className='section-name';title.setAttribute('aria-label',section.name+' 편집');
   title.onclick=()=>pick(section);head.append(title);
   el.append(head);
  }
  const body=create('div');body.className='slotbody'+(section.key==='stack'?' compact':'');
  entries.forEach((item,i)=>{
   const wrap=create('div');
   wrap.className='entry';
   const source={section,index:i};
   const remove=()=>{entries.splice(i,1);drawProfile()};
   if(item.type==='text'){
    drawTextEntry(wrap,item,source,remove);
   }else{
    const b=create('button');
    b.className='block';
    b.title=item.row.title+' · 드래그하여 이동, 더블클릭하여 삭제';
    b.setAttribute('aria-label',b.title);
    b.setAttribute('aria-keyshortcuts','Delete');
    preview(item.row,b,item.example,item.mode);
    b.ondblclick=remove;
    b.onkeydown=event=>{if(event.key==='Delete'&&!event.repeat)remove()};
    enableDrag(b,source);
    wrap.append(b);
   }
   body.append(wrap);
  });
  if(!entries.length)body.append(addSlotButton(section));
  el.append(body);slots.append(el);
 }
}
let drag=null;
const dropHint=create('div');
dropHint.className='drop-hint';
dropHint.setAttribute('aria-hidden','true');
function clearDropHint(){dropHint.remove()}
// Keep the grip and corner button outside the box without clipping the drag image.
function startTextPreview(event,box){
 const blank=create('canvas');
 blank.width=blank.height=1;
 event.dataTransfer.setDragImage(blank,0,0);
 const rect=box.getBoundingClientRect();
 const dx=rect.left-event.clientX,dy=rect.top-event.clientY;
 const preview=box.cloneNode(true);
 preview.classList.add('drag-preview');
 preview.inert=true;
 preview.style.width=rect.width+'px';
 preview.style.height=rect.height+'px';
 document.body.append(preview);
 const input=box.querySelector('textarea');
 const copy=preview.querySelector('textarea');
 copy.value=input.value;
 copy.scrollTop=input.scrollTop;
 copy.scrollLeft=input.scrollLeft;
 function follow(e){
  const x=Math.max(28,Math.min(e.clientX+dx,innerWidth-rect.width-14));
  const y=Math.max(14,Math.min(e.clientY+dy,innerHeight-rect.height-6));
  preview.style.transform='translate('+x+'px,'+y+'px)';
 }
 follow(event);
 box.classList.add('drag-origin');
 document.addEventListener('dragover',follow);
 return ()=>{
  document.removeEventListener('dragover',follow);
  preview.remove();
  box.classList.remove('drag-origin');
 };
}
function enableDrag(button,source,previewElement){
 button.draggable=true;
 // Ignore a pointer click emitted after a drag until a new press begins.
 let dragged=false;
 button.onpointerdown=()=>{dragged=false};
 button.addEventListener('click',event=>{
  if(dragged&&event.detail>0)event.stopImmediatePropagation();
 },true);
 button.ondragstart=event=>{
  dragged=true;drag=source;
  if(previewElement)drag.stopPreview=startTextPreview(event,previewElement);
  event.dataTransfer.effectAllowed=source.section?'move':'copy';
  event.dataTransfer.setData('text/plain',button.title||button.textContent);
 };
 button.ondragend=()=>{drag?.stopPreview?.();drag=null;clearDropHint()};
}
function dropPosition(event){
 const slot=event.target.closest('.slot');
 if(!drag||!slot)return null;
 const section=sections.find(s=>s.key===slot.dataset.section);
 const body=slot.querySelector('.slotbody');
 const bounds=body.getBoundingClientRect();
 const rows=[];
 // Group wrapped Tech Stack icons by their shared top edge.
 for(const [index,entry] of body.querySelectorAll('.entry').entries()){
  const rect=entry.getBoundingClientRect();
  const inline=section.key==='stack'&&!entry.classList.contains('text-entry');
  let row=rows.at(-1);
  if(!inline||!row||row.top!==rect.top){
   row={index,top:rect.top,bottom:rect.bottom,icons:[]};
   rows.push(row);
  }
  row.bottom=Math.max(row.bottom,rect.bottom);
  if(inline)row.icons.push(rect);
 }
 const line=(index,y)=>({section,body,index,top:y-bounds.top,left:0,width:bounds.width,height:3});
 const halfGap=parseFloat(getComputedStyle(body).rowGap)/2;
 if(!rows.length)return line(0,bounds.top);
 for(const row of rows){
  if(event.clientY<row.top)return line(row.index,row.top-halfGap);
  if(event.clientY>row.bottom)continue;
  if(row.icons.length){
   const i=row.icons.findIndex(r=>event.clientX<r.left+r.width/2);
   const x=i<0?row.icons.at(-1).right+halfGap:row.icons[i].left-halfGap;
   return {section,body,index:row.index+(i<0?row.icons.length:i),
    top:(row.top+row.bottom)/2-bounds.top,left:x-bounds.left,width:3,height:row.bottom-row.top};
  }
  if(event.clientY<(row.top+row.bottom)/2)return line(row.index,row.top-halfGap);
 }
 return line(body.children.length,rows.at(-1).bottom+halfGap);
}
$('slots').ondragover=event=>{
 const pos=dropPosition(event);
 if(!pos){clearDropHint();return}
 event.preventDefault();event.dataTransfer.dropEffect=drag.section?'move':'copy';
 if(dropHint.parentNode!==pos.body.parentNode)pos.body.parentNode.append(dropHint);
 Object.assign(dropHint.style,{
  top:pos.body.offsetTop+pos.top+'px',left:pos.body.offsetLeft+pos.left+'px',
  width:pos.width+'px',height:pos.height+'px'
 });
};
$('slots').ondragleave=event=>{if(!$('slots').contains(event.relatedTarget))clearDropHint()};
$('slots').ondrop=event=>{
 const pos=dropPosition(event);if(!pos)return;
 event.preventDefault();clearDropHint();
 const entries=layout[pos.section.key]??=[];
 let item,index=pos.index;
 if(drag.section){
  const original=layout[drag.section.key];
  [item]=original.splice(drag.index,1);
  if(entries===original&&drag.index<index)index--;
 }else item=catalogItem(drag.row);
 entries.splice(index,0,item);
 drag.stopPreview?.();
 drag=null;destination=pos.section;
 showLibrary();drawProfile();
};
function profileMarkdown(){
 const blocks=[];
 for(const section of sections){
  const lines=[];
  if(section.key!=='cover')lines.push('## '+section.name);
  const entries=layout[section.key]||[];
  let inline=false;
  for(const item of entries){
   const isText=item.type==='text';
   const markdown=isText?item.text:item.example.markdown;
   if(!markdown.trim())continue;
   if(inline && !isText)lines[lines.length-1]+=' '+markdown;
   else lines.push(markdown);
   inline=section.key==='stack' && !isText;
  }
  if(lines.length)blocks.push(lines.join('\n\n'));
 }
 return blocks.join('\n\n---\n\n')+'\n';
}
$('copyReadme').onclick=async()=>{
 const markdown=profileMarkdown();
 try{
  await navigator.clipboard.writeText(markdown);
  showAccountToast('README를 복사했습니다.');
 }catch{
  showAccountToast('복사하지 못했습니다. 클립보드 권한을 확인하거나 README를 다운로드하세요.','error');
 }
};
$('export').onclick=()=>{
 const button=$('export');
 button.disabled=true;
 try{
  const md=profileMarkdown(),filename='README.md';
  const blob=new Blob([md],{type:'text/markdown;charset=utf-8'});
  const url=URL.createObjectURL(blob),link=create('a');link.download=filename;link.href=url;
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  exportedMarkdown=md;updateLeaveWarning();
  $('feedback').textContent='README.md를 다운로드했습니다.';
 }catch(error){$('feedback').textContent=error.message}
 finally{button.disabled=false}
};
$('resetEditor').onclick=()=>{
 if(!window.confirm('조회한 프로필, 배치한 카드, 검색 필터를 모두 초기화할까요?'))return;
 pendingAccount?.abort();
 $('accountForm').reset();
 displayProfile(null);
 for(const section of sections)delete layout[section.key];
 exportedMarkdown=profileMarkdown();
 drag=null;
 clearTimeout(timer);
 $('feedback').textContent='';
 pick(sections[0],false);
 $('editorScroll').scrollTop=0;
 showAccountToast('편집 내용을 초기화했습니다.');
};
selectSection(sections[0]);
