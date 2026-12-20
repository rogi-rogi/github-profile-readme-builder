'use strict';
{
 const {rows}=window.catalogInventory;
 for(const [title,color,lines] of [
  ['첫인사','0284C7','Hello, world!;Welcome to my GitHub'],
  ['터미널 자기소개','16A34A','%24 whoami;%3E Full-stack developer;%24 cat interests.txt;%3E Open source and coffee'],
  ['프론트엔드 개발자','DB2777','Frontend developer;I build accessible interfaces'],
  ['백엔드 개발자','7C3AED','Backend developer;I build APIs and tools'],
  ['오늘의 공부','D97706','Currently learning;Rust and WebAssembly'],
  ['오픈 소스 활동','0D9488','Open source contributor;Pull requests welcome!'],
  ['프로젝트 소개','6366F1','Featured projects;See what I am building'],
  ['연락처 안내','E11D48','Get in touch;Always happy to collaborate']
 ]){
  rows.push({tab:'banners',type:'Readme Typing SVG',title,source:'https://github.com/DenverCoder1/readme-typing-svg',
   url:'https://readme-typing-svg.demolab.com/?size=24&width=600&height=60&center=true&vCenter=true&color='+color+'&lines='+lines.replaceAll(' ','+'),
   tags:'움직이는 타이핑 자기소개 배너 '+lines,
   usage:'lines= 뒤의 예시 문구를 내 소개로 바꾸세요. 문장은 세미콜론(;)으로 구분하고 공백은 +로 입력하세요.'});
 }
}

{
 // Use the same revision for the preview, exported image and license.
 function examples(repo,revision,licenseLabel){
  const source='https://github.com/'+repo;
  return (tab,type,title,path,tags,usage='원작의 예시 이미지입니다. 내용을 바꾸려면 원작 저장소의 안내에 따라 SVG를 수정하고 이미지 주소를 교체하세요.')=>{
   window.catalogInventory.rows.push({tab,type,title,tags,usage,source,licenseLabel,
    url:'https://raw.githubusercontent.com/'+repo+'/'+revision+'/'+path,
    licenseUrl:source+'/blob/'+revision+'/LICENSE'});
  };
 }
 const pixel=examples('TheMysteriousGhost/pixel-profile','ce302ba5b9f6c1c7f6ce21fdfd899bc09c897985');
 for(const [theme,title] of Object.entries({dusk:'황혼',forest:'숲',mono:'흑백',ocean:'바다',sunset:'노을'})){
  pixel('banners','Pixel Profile','픽셀 아트 · '+title,'examples/gallery/'+theme+'/banner.svg','게임 레트로 pixel art '+theme);
 }
 pixel('banners','Pixel Profile','픽셀 아트 · 방문 감사','examples/footer.svg','게임 레트로 pixel art footer thanks');
 const kit=examples('MohabHindawy/readme-kit','5afde010dcc8e30b0af9720c236dcb85f1e51387');
 for(const [key,title] of Object.entries({terminal:'터미널 접속',fastfetch:'시스템 정보',ambient:'앰비언트', 'sci-fi':'아케이드 게임'})){
  kit('banners','Readme Kit',title,'assets/'+key+'.svg','애니메이션 배너 '+key);
 }
 const elements=examples('TMHSDigital/GitHub-Profile-Elements','bd067d900e60381ca9b957dd20a8719bd3b03177');
 const themesById={night:'야간',paper:'종이',ember:'불씨'};
 const headers={
  blueprint:'설계도',contour:'등고선',crossword:'십자말풀이',diff:'코드 변경',keycaps:'키보드',
  label:'라벨',postmark:'우편 소인',punchcard:'천공 카드',receipt:'영수증',saveslot:'게임 저장 슬롯',
  shell:'터미널',signal:'신호',skyline:'도시 야경',spectrum:'스펙트럼',swatch:'색상표',transit:'노선도'
 };
 for(const [theme,label] of Object.entries(themesById)){
  for(const [key,name] of Object.entries(headers)){
   elements('banners','Profile Elements · '+label,name+' · '+label,'assets/headers/header-'+key+'-'+theme+'.svg',
    '배너 header '+key+' '+theme,'이름과 소개가 고정된 예시입니다. 원작의 Header Builder에서 내용을 바꾼 뒤 생성한 SVG 주소로 교체하세요.');
  }
 }

 // These are animated samples. The author’s data remains unchanged in the exported image.
 const animationTags='동적 움직이는 애니메이션 animated ';
 const scene=examples('yuki4266/living-scene','a494b6b1e1c602d70705f326a9dabb54ac7e35af');
 const weather={clear:'맑은 날','clear-night':'맑은 밤',clouds:'구름',fog:'안개',rain:'비',snow:'눈',storm:'폭풍','storm-night':'폭풍우 치는 밤'};
 const sceneNote='원작의 날씨 애니메이션 예시입니다. 실제 날씨나 내 이름을 반영하려면 원작 안내에 따라 이미지를 생성하고 주소를 교체하세요.';
 scene('banners','Living Scene · 날씨','꽃밭의 날씨 변화','previews/weather-cycle.gif',animationTags+'꽃 정원 날씨 변화 gif weather cycle',sceneNote);
 for(const [key,title] of Object.entries(weather)){
  scene('banners','Living Scene · 날씨','꽃밭 · '+title,'previews/header-'+key+'.svg',animationTags+'정원 날씨 garden '+key,sceneNote);
 }
 for(const [key,title] of Object.entries({spring:'봄',summer:'여름',autumn:'가을',winter:'겨울'})){
  scene('banners','Living Scene · 사계절','고양이 정원 · '+title,'previews/footer-'+key+'.svg',animationTags+'고양이 꽃 풍경 cat garden footer '+key,sceneNote);
 }
 for(const [key,title] of Object.entries(weather)){
  if(key!=='clear-night')scene('banners','Living Scene · 하늘','하늘 · '+title,'previews/sky-'+key+'.svg',animationTags+'날씨 sky '+key,sceneNote);
 }
 const reel=examples('arifszn/headreel','c797ddadf8c06f8639c7204d72fd0a043c945d09');
 const reels={'contribution-city':'기여 도시','highlights-reel':'하이라이트','now-playing':'지금 재생 중',receipt:'영수증','repo-galaxy':'저장소 은하','spec-sheet':'사양표','trail-profile':'산길 프로필'};
 for(const [key,title] of Object.entries(reels)){
  reel('banners','Headreel · GIF',title,'docs/samples/'+key+'.gif',animationTags+'프로필 활동 gif '+key,
   '원작의 GIF 예시입니다. 내 데이터로 만들려면 Headreel에서 --user에 GitHub 아이디를, --style에 '+key+'를 지정하세요. 일부 파일은 7MB를 넘습니다.');
 }
 const activityNote='원작의 활동 데이터로 만든 애니메이션입니다. 내 활동을 표시하려면 원작 안내에 따라 이미지를 생성한 뒤 주소를 교체하세요.';
 const river=examples('monex00/nagare','d73b80e4295da87fc1a2f9d6403f84f12dfc2793');
 for(const [key,title] of Object.entries({language:'언어별',night:'야간',paper:'종이'})){
  river('banners','Nagare','기여 흐름 · '+title,'demo/nagare-'+key+'.svg',animationTags+'활동 그래프 강물 river '+key,activityNote);
 }
 const flow=examples('AlbaAsca/flowbanner','6ff38125baece2a030e07d08be329ef8b0c2aaa8');
 for(const [key,title] of Object.entries({'aws-data-pipeline':'AWS 데이터 파이프라인','realtime-fraud-pipeline':'실시간 이상 거래 탐지','store-sales-forecasting':'판매량 예측','webflux-task-manager':'WebFlux 작업 관리'})){
  flow('banners','Flowbanner',title,'examples/'+key+'.svg',animationTags+'개발 흐름도 mermaid '+key,'스페인어로 작성된 원작 예시입니다. 원작 도구에서 Mermaid 흐름도를 바꿔 나만의 배너를 만들 수 있어요.');
 }
}
