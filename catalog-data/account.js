function externalLink(text,url){
 const link=create('a',text);link.href=url;link.target='_blank';link.rel='noopener';return link;
}
const profileBody=$('accountDetails'),accountToast=$('accountToast');
let pendingAccount,toastTimer;
function clearAccountToast(){
 clearTimeout(toastTimer);
 accountToast.textContent='';
}
function showAccountToast(message,kind='success'){
 clearAccountToast();
 accountToast.dataset.kind=kind;
 accountToast.textContent=message;
 toastTimer=setTimeout(clearAccountToast,4000);
}
// @primer/octicons 19.43.0 — see octicons-LICENSE.txt
const profileIcons={
 people:'M2 5.5a3.5 3.5 0 1 1 5.898 2.549 5.508 5.508 0 0 1 3.034 4.084.75.75 0 1 1-1.482.235 4 4 0 0 0-7.9 0 .75.75 0 0 1-1.482-.236A5.507 5.507 0 0 1 3.102 8.05 3.493 3.493 0 0 1 2 5.5ZM11 4a3.001 3.001 0 0 1 2.22 5.018 5.01 5.01 0 0 1 2.56 3.012.749.749 0 0 1-.885.954.752.752 0 0 1-.549-.514 3.507 3.507 0 0 0-2.522-2.372.75.75 0 0 1-.574-.73v-.352a.75.75 0 0 1 .416-.672A1.5 1.5 0 0 0 11 5.5.75.75 0 0 1 11 4Zm-5.5-.5a2 2 0 1 0-.001 3.999A2 2 0 0 0 5.5 3.5Z',
 organization:'M1.75 16A1.75 1.75 0 0 1 0 14.25V1.75C0 .784.784 0 1.75 0h8.5C11.216 0 12 .784 12 1.75v12.5c0 .085-.006.168-.018.25h2.268a.25.25 0 0 0 .25-.25V8.285a.25.25 0 0 0-.111-.208l-1.055-.703a.749.749 0 1 1 .832-1.248l1.055.703c.487.325.779.871.779 1.456v5.965A1.75 1.75 0 0 1 14.25 16h-3.5a.766.766 0 0 1-.197-.026c-.099.017-.2.026-.303.026h-3a.75.75 0 0 1-.75-.75V14h-1v1.25a.75.75 0 0 1-.75.75Zm-.25-1.75c0 .138.112.25.25.25H4v-1.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75v1.25h2.25a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25h-8.5a.25.25 0 0 0-.25.25ZM3.75 6h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5ZM3 3.75A.75.75 0 0 1 3.75 3h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 3 3.75Zm4 3A.75.75 0 0 1 7.75 6h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 7 6.75ZM7.75 3h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5ZM3 9.75A.75.75 0 0 1 3.75 9h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 3 9.75ZM7.75 9h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5Z',
 location:'m12.596 11.596-3.535 3.536a1.5 1.5 0 0 1-2.122 0l-3.535-3.536a6.5 6.5 0 1 1 9.192-9.193 6.5 6.5 0 0 1 0 9.193Zm-1.06-8.132v-.001a5 5 0 1 0-7.072 7.072L8 14.07l3.536-3.534a5 5 0 0 0 0-7.072ZM8 9a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 9Z',
 link:'m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z',
};
function profileIcon(name){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 const path=document.createElementNS(svg.namespaceURI,'path');
 svg.setAttribute('viewBox','0 0 16 16');
 svg.setAttribute('aria-hidden','true');
 path.setAttribute('d',profileIcons[name]);
 svg.append(path);
 return svg;
}
function displayProfile(user,login=user?.login){
 $('readmeOwner').textContent=user?.login||'N/A';
 const fallback='assets/default-avatar.svg';
 const avatar=create('img');avatar.className='portrait';avatar.alt=login?login+' 프로필 사진':'기본 프로필 사진';
 avatar.onerror=()=>{avatar.onerror=null;avatar.src=fallback};avatar.src=user?.avatar_url||fallback;
 const name=create('strong',user?.name||user?.login||'N/A');
 name.className='account-title';
 $('accountIdentity').replaceChildren(avatar,name);
 profileBody.replaceChildren();
 function field(icon,value){
  if(!value)return;
  const line=create('p');
  line.className='public-field';
  line.append(profileIcon(icon),value);
  profileBody.append(line);
 }
 $('accountBody').classList.toggle('profile-template',!user);
 const base='https://github.com/'+encodeURIComponent(login);
 const bio=user?user.bio:'N/A';
 if(bio)profileBody.append(create('p',bio));
 const counts=create('p');
 counts.className='profile-counts';
 counts.append(profileIcon('people'));
 for(const key of ['followers','following']){
  if(key==='following')counts.append(' · ');
  const label=user?externalLink('',base+'?tab='+key):create('span');
  label.append(create('strong',user?fmt(user[key]):'N/A'),' '+key);
  counts.append(label);
 }
 profileBody.append(counts);
 field('organization',user?user.company:'N/A');
 field('location',user?user.location:'N/A');
 if(!user){field('link','N/A');return}
 if(user.blog){
  try{
   const url=new URL(/^https?:\/\//i.test(user.blog)?user.blog:'https://'+user.blog);
   if(['http:','https:'].includes(url.protocol))field('link',externalLink(user.blog,url.href));
  }catch{ /* Ignore malformed profile URLs. */ }
 }
}
// Reuse public GitHub responses within this tab, including after a reload.
const profileCache=new Map();
let rateReset=0;
function rateLimitMessage(){
 const time=new Date(rateReset).toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
 return 'GitHub API 요청 한도에 도달했습니다. '+time+' 이후 다시 시도하세요.';
}
async function githubProfileData(login,signal){
 const key='profile-data:'+login.toLowerCase();
 let cached=profileCache.get(key);
 try{
  cached??=JSON.parse(sessionStorage.getItem(key));
  rateReset=Math.max(rateReset,Number(sessionStorage.getItem('profile-rate-reset'))||0);
 }catch{}
 if(cached && Date.now()-cached.time<15*60*1000)return cached.data;
 if(Date.now()<rateReset)throw Error(rateLimitMessage());
 const response=await fetch('https://api.github.com/users/'+encodeURIComponent(login),{signal,credentials:'omit'});
 if(response.status===429 || (response.status===403 && response.headers.get('x-ratelimit-remaining')==='0')){
  rateReset=Number(response.headers.get('x-ratelimit-reset'))*1000;
  if(!(rateReset>Date.now()))rateReset=Date.now()+(Number(response.headers.get('retry-after'))||60)*1000;
  try{sessionStorage.setItem('profile-rate-reset',String(rateReset))}catch{}
  throw Error(rateLimitMessage());
 }
 if(response.status===404)throw Error('해당 계정을 찾을 수 없습니다.');
 if(!response.ok)throw Error('GitHub에서 정보를 가져오지 못했습니다.');
 const data=await response.json();
 const entry={time:Date.now(),data};
 profileCache.set(key,entry);
 try{sessionStorage.setItem(key,JSON.stringify(entry))}catch{}
 return data;
}

async function lookup(login){
 pendingAccount?.abort();
 if(!login||/\s|\//.test(login)){showAccountToast('GitHub 아이디를 입력하세요.','error');return}
 displayProfile(null,login);
 const request=new AbortController();pendingAccount=request;clearAccountToast();
 try{
  const user=await githubProfileData(login,request.signal);
  if(request.signal.aborted)return;
  displayProfile(user);
  $('accountName').value=user.login;showAccountToast(user.login+' 프로필을 조회했습니다.');
 }catch(error){if(!request.signal.aborted)showAccountToast(error instanceof TypeError?'네트워크 연결을 확인하세요.':error.message,'error')}
}
$('accountName').oninput=()=>{pendingAccount?.abort();clearAccountToast()};
$('accountForm').onsubmit=e=>{e.preventDefault();lookup($('accountName').value.trim().replace(/^@/,''))};
$('accountForm').reset();
displayProfile(null);
