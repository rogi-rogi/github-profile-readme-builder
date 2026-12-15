'use strict';
const {rows,collections,index,stats}=window.catalogInventory;
const $=id=>document.getElementById(id),fmt=n=>n.toLocaleString('ko-KR'),size=36;
const names=new Map(), idsFor=p=>{if(!names.has(p))names.set(p,index[p]?index[p].split(' '):[]);return names.get(p)};
const tabs={widgets:'활동 위젯 실물 예시',logos:'기술·브랜드 로고',badges:'배지 카탈로그',banners:'이미지 배너',motion:'움직이는 이미지',decor:'구분선',cardthemes:'통계 카드 테마',emoji:'GitHub 이모지',resources:'위젯·제작 도구',profiles:'실제 프로필',techsets:'기술 아이콘 세트',icons:'전체 아이콘'};
const isSet=k=>k==='icons'||k==='techsets',brand=rows.filter(r=>r.type==='Simple Icons'),lists=Object.fromEntries(Object.keys(tabs).map(k=>[k,rows.filter(r=>r.tab===k)]));
const numbers=k=>k==='icons'?stats.icons:k==='techsets'?stats.techCount:lists[k].length;
const create=(tag,t)=>{const e=document.createElement(tag);if(t!==undefined)e.textContent=t;return e};
