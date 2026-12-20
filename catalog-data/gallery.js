'use strict';
const nav=$('nav'),grid=$('grid'),group=$('group'),query=$('query'),dialog=$('detail');
let active='logos',page=1,total=0,shown=[],timer;
const aliases={'도커':'docker','자바':'java','파이썬':'python','리액트':'react','스프링':'spring','쿠버네티스':'kubernetes','러스트':'rust','통계':'stats','게임':'game','배포':'deploy','다운로드':'download','자바스크립트':'javascript','깃허브':'github','클라우드':'cloud','고양이':'cat','하트':'heart','라이선스':'license','음악':'music','데이터베이스':'database','별':'star','언어':'language','타이핑':'typing','웨이브':'wave','안드로이드':'android','노드':'node','배너':'banner','플러터':'flutter','배지':'badge','빌드':'build','테스트':'test','버전':'version'};
const queryWords=()=>query.value.trim().toLowerCase().split(/\s+/).filter(Boolean).map(w=>[w,aliases[w]].filter(Boolean));
const match=(s,terms)=>terms.every(ws=>ws.some(w=>s.includes(w)));
function rowFor(p,id){const c=collections[p];return {tab:active,type:c.name,title:id,p,source:'https://icon-sets.iconify.design/'+p+'/'+id+'/',url:'https://api.iconify.design/'+p+'/'+id+'.svg'}}
function paginate(){const terms=queryWords(),g=group.value,lo=(page-1)*size;shown=[];total=0;
 if(isSet(active)){for(const [p,c] of Object.entries(collections)){if(active==='techsets'&&!c.tech||g&&p!==g)continue;const names=idsFor(p),s=(p+' '+c.name+' '+c.category).toLowerCase();const remaining=terms.filter(ws=>!ws.some(w=>s.includes(w)));
 if(!remaining.length){let start=Math.max(0,lo-total),end=Math.min(names.length,lo+size-total);for(let i=start;i<end;i++)shown.push(rowFor(p,names[i]));total+=names.length}
 else{for(let i=0;i<names.length;i++){if(!match(names[i],remaining))continue;if(total>=lo&&shown.length<size)shown.push(rowFor(p,names[i]));total++}}}}
 else{for(const r of lists[active]){if(g&&r.type!==g||!match([r.title,r.type,r.tags||''].join(' ').toLowerCase(),terms))continue;if(total>=lo&&shown.length<size)shown.push(r);total++}}}
function exampleFor(row){
 const url=row.url;
 if(!url)return {markdown:sourceMarkdown(row),url:null};
 const imageUrl=url.replaceAll(' ','%20').replaceAll('(','%28').replaceAll(')','%29');
 if(row.iconHeight){
  const alt=row.title.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  return {markdown:'<img src="'+imageUrl+'" alt="'+alt+'" height="'+row.iconHeight+'">',url:imageUrl};
 }
 const title=row.title.replace(/[\\[\]]/g,'\\$&');
 const markdown=row.tab==='emoji'&&row.snippet?row.snippet:'!['+title+']('+imageUrl+')';
 return {markdown,url:imageUrl};
}
function preview(row,parent,example,mode){
 parent.replaceChildren();
 parent.dataset.previewType=mode;
 parent.classList.toggle('iconpic',isSet(mode)||mode==='logos'||mode==='emoji');
 if(!example.url){parent.append(create('span',row.title));return}
 const img=create('img');
 img.alt=row.title;
 img.loading='lazy';
 img.decoding='async';
 img.referrerPolicy='no-referrer';
 img.onerror=()=>{const message=create('span',row.title+' · 이미지 연결 불가');message.className='empty';parent.replaceChildren(message)};
 img.src=example.url;
 parent.append(img);
}
const tooltip=create('div');
tooltip.id='gallery-tooltip';
tooltip.setAttribute('role','tooltip');
tooltip.setAttribute('popover','manual');
document.body.append(tooltip);
let tooltipOwner;
function hideTooltip(){
 if(!tooltipOwner)return;
 tooltipOwner.removeAttribute('aria-describedby');
 tooltip.hidePopover();
 tooltipOwner=null;
}
function showTooltip(button,r){
 hideTooltip();
 tooltipOwner=button;
 button.setAttribute('aria-describedby',tooltip.id);
 tooltip.replaceChildren(create('strong',r.title),create('span',r.type));
 tooltip.append(create('small','출처 · '+r.source));
 tooltip.showPopover();
 const anchor=button.getBoundingClientRect(),box=tooltip.getBoundingClientRect();
 tooltip.style.left=Math.max(8,Math.min(anchor.right-box.width,document.documentElement.clientWidth-box.width-8))+'px';
 tooltip.style.top=(anchor.bottom+6+box.height<=innerHeight?anchor.bottom+6:Math.max(8,anchor.top-box.height-6))+'px';
}
const feed=$('feed');
function trackScrollDirection(area){
 let previous=area.scrollTop,idleTimer;
 function reset(){
  clearTimeout(idleTimer);
  previous=area.scrollTop;
  delete area.dataset.scrollDirection;
 }
 area.addEventListener('scroll',()=>{
  const top=area.scrollTop;
  if(top===previous)return;
  const down=top>previous;
  previous=top;
  if(down?top+area.clientHeight>=area.scrollHeight-1:top<=0)return reset();
  area.dataset.scrollDirection=down?'down':'up';
  clearTimeout(idleTimer);
  idleTimer=setTimeout(reset,120);
 },{passive:true});
 return reset;
}
const resetFeedScroll=trackScrollDirection(feed);
trackScrollDirection($('editorScroll'));
feed.addEventListener('scroll',hideTooltip,{passive:true});
window.addEventListener('resize',hideTooltip);
document.addEventListener('keydown',event=>{if(event.key==='Escape')hideTooltip()});
function render(append=false){
 paginate();
 if(!append){hideTooltip();grid.replaceChildren();feed.scrollTop=0;resetFeedScroll()}
 grid.classList.toggle('wide',['widgets','badges','banners','resources','profiles','motion'].includes(active));
 for(const r of shown){
  const b=create('button');
  b.className='card';
  b.setAttribute('aria-label',r.type+' '+r.title);
  const pic=create('div');
  pic.className='pic';
  preview(r,pic,exampleFor(r),active);
  b.append(pic);
  b.onclick=()=>place(r);
  enableDrag(b,{row:r});
  const wrap=create('div');
  wrap.className='choice';
  if(active==='motion'&&['Work Culture (HD Visuals)','레터링','Koi Pond','Git Bonsai','Readme SVG Kit'].includes(r.type))wrap.classList.add('wide-art');
  const info=create('button','ⓘ');
  info.className='more';
  info.setAttribute('aria-label',r.title+' 상세·출처');
  info.onpointerenter=info.onfocus=()=>showTooltip(info,r);
  info.onpointerleave=info.onblur=hideTooltip;
  info.onclick=()=>{hideTooltip();openRow(r)};
  wrap.append(b,info);
  grid.append(wrap);
 }
 const loaded=grid.childElementCount;
 feedObserver.unobserve(feedEnd);
 feedEnd.hidden=loaded>=total;
 if(!feedEnd.hidden)feedObserver.observe(feedEnd);
 $('listHint').textContent=total?'아래 예시를 골라 README를 꾸며보세요.':'일치하는 항목이 없습니다.';
 $('count').textContent='('+fmt(loaded)+' / '+fmt(total)+')';
}
function loadMore(){
 if(grid.childElementCount>=total||$('library').hidden||$('picker').inert)return;
 page++;render(true);
}
const feedEnd=$('feedEnd');
const feedObserver=new IntersectionObserver(entries=>{
 if(entries.some(entry=>entry.isIntersecting))loadMore();
},{root:$('feed'),rootMargin:'0px 0px 240px 0px'});
function countedOption(title,count,value){
 const option=new Option(title+' ',value);
 option.append(create('small','('+fmt(count)+')'));
 return option;
}
function selectTab(k){grid.dataset.category=k;active=k;page=1;query.value='';group.replaceChildren(...group.querySelectorAll(':scope > button'),new Option('모든 원작·유형',''));
 if(isSet(k)){for(const [p,c] of Object.entries(collections).filter(([p,c])=>k==='icons'||c.tech).sort((a,b)=>a[1].name.localeCompare(b[1].name)))group.add(countedOption(c.name,c.total,p))}
 else{const counts=new Map();for(const r of lists[k])counts.set(r.type,(counts.get(r.type)||0)+1);for(const [t,n] of counts)group.add(countedOption(t,n,t))}
 nav.value=k;render()}
for(const [key,title] of Object.entries(tabs))nav.add(countedOption(title,numbers(key),key));
nav.onchange=()=>selectTab(nav.value);
query.oninput=()=>{clearTimeout(timer);timer=setTimeout(()=>{page=1;render()},120)};group.onchange=()=>{page=1;render()};
function fillDetail(r){$('msg').textContent='';$('dtype').textContent=r.type;$('name').textContent=r.title;
 const example=exampleFor(r),terms=assetTerms(r);
 $('code').textContent=example.markdown;
 $('origin').href=r.source;
 $('license').href=terms.url;$('license').title=terms.label;
 $('info').textContent=r.usage||'';
 preview(r,$('hero'),example,active)
}
function openRow(r){fillDetail(r);$('library').hidden=true;dialog.hidden=false;$('close').focus()}
function showLibrary(){dialog.hidden=true;$('library').hidden=false}
$('close').onclick=()=>{showLibrary();$('feed').focus()};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('code').textContent);$('msg').textContent='복사했습니다.'}catch{const r=document.createRange();r.selectNodeContents($('code'));const s=getSelection();s.removeAllRanges();s.addRange(r);$('msg').textContent='코드를 선택했습니다. ⌘C 또는 Ctrl+C로 복사하세요.'}};
