'use strict';
const rights=window.catalogRights;
const ccBy='https://creativecommons.org/licenses/by/4.0/';
const ccZero='https://creativecommons.org/publicdomain/zero/1.0/';
const brandByKey=new Map(brand.map(row=>[row.key,row]));
function sourceRepository(url){
 return (url?.match(/^https?:\/\/github\.com\/([^/#?]+\/[^/#?]+)/i)?.[1]||'').toLowerCase();
}
function assetTerms(r){
 const repo=sourceRepository(r.source),project=rights.repositories[repo];
 const c=collections[r.p];
 const source=c?.author.url||r.source;
 const terms=(label,url=source)=>({label,url});
 if(r.licenseLabel)return terms(r.licenseLabel,r.licenseUrl);
 if(r.licenseUrl)return terms(r.iconHeight?'기술 로고 · 원작 및 브랜드 이용 조건':'원작 저장소 · MIT · 상표권 별도',r.licenseUrl);
 if(repo==='microsoft/fluentui-emoji-animated')return terms('Microsoft Fluent Emoji · MIT',r.source+'/blob/main/LICENSE');
 if(c){
  if(r.p==='simple-icons'){
   const logo=brandByKey.get(r.title);
   if(logo)return assetTerms(logo);
   return terms('개별 로고 이용 조건 미확인',r.source);
  }
  if(/(?:^|-)(?:brand|brands|logo|logos|trademark)(?:-|$)/i.test(r.title))return terms('브랜드 도안 · 개별 이용 조건 확인',r.source);
  if(rights.sets[r.p])return {label:c.name+' · MIT',url:c.license.url};
  if(r.p==='twemoji'&&c.license.spdx==='CC-BY-4.0')return {label:'Twemoji · Twitter 및 기여자 · CC BY 4.0',url:ccBy};
  if(r.p==='maki'&&c.license.spdx==='CC0-1.0')return {label:'Maki · Mapbox · CC0 1.0',url:ccZero};
  return terms('세트 표기 '+c.license.spdx+' · 개별 사용 조건 확인',c.license.url||source);
 }
 if(r.type==='Simple Icons'){
  const b=rights.brands[r.title], lic=b?.license;
  if(lic?.type==='CC0-1.0'&&!b.guidelines)return {label:'개별 로고 · CC0 1.0 · 상표권 별도',url:lic.url||ccZero};
  return terms('로고 '+(lic?.type||'이용 조건 미확인')+' · 원작 링크',lic?.url||b?.guidelines||b?.source||r.source);
 }
 if(r.tab==='emoji'&&/^:[\w+-]+:$/.test(r.snippet)){
  return {label:'GitHub shortcode · 텍스트로 삽입',url:r.source};
 }
 if((r.doc||r.type==='Shields · 표시 스타일')&&r.url?.startsWith('https://img.shields.io/')&&!new URL(r.url).searchParams.has('logo')){
  return {label:'Shields.io 공식 배지 URL',url:r.source};
 }
 const firstPartySample=(r.type==='Capsule Render'&&repo==='kyechan99/capsule-render')
  ||(r.type==='구분선'&&repo==='andreasbm/readme')
  ||(r.themeSample&&repo==='anuraghazra/github-readme-stats')
  ||(r.tab==='widgets'&&['yoshi389111/github-profile-3d-contrib','vn7n24fzkq/github-profile-summary-cards'].includes(repo));
 if(firstPartySample&&rights.repositoryNotices[repo]&&project?.license==='MIT'){
  return {label:'원작 예시 · MIT',url:project.url};
 }
 return terms(project?'저장소 '+project.license+' · 이미지 재사용 미확인':'개별 자료 이용 조건 미확인',project?.url||r.source);
}
function sourceMarkdown(r){
 const title=r.title.replace(/[\\[\]]/g,'\\$&');
 return '['+title+'](<'+r.source.replaceAll('>','%3E')+'>)';
}
