'use strict';
{
 const {rows}=window.catalogInventory;
 const capsule='https://github.com/kyechan99/capsule-render';
 for(const [title,type,height,colors,section] of [
  ['바다 물결','waving',64,'06B6D4,6366F1','footer'],
  ['노을 파도','wave',56,'FB7185,FBBF24','header'],
  ['민트 아치','egg',48,'14B8A6,A3E635','footer'],
  ['보랏빛 사선','slice',38,'7C3AED,EC4899','header'],
  ['얼음 톱니','shark',36,'2563EB,22D3EE','footer'],
  ['산호색 둥근 선','cylinder',8,'F97316,DB2777','header'],
  ['새벽 수평선','rect',4,'0EA5E9,8B5CF6','header'],
  ['숲 그라데이션','soft',14,'059669,84CC16','header']
 ]){
  rows.push({tab:'decor',type:'Capsule Render',title,source:capsule,
   url:'https://capsule-render.vercel.app/api?type='+type+'&height='+height+'&section='+section+'&color=0:'+colors.replace(',',',100:'),
   tags:'구분선 그라데이션 gradient divider '+type,
   usage:'color의 두 색상 코드와 height 값을 바꿔 색과 높이를 조절할 수 있어요.'});
 }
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
 const repo='microsoft/fluentui-emoji-animated';
 const revision='daa0365c09795789ed2bc6e8b228c97736cb6669';
 for(const [title,name,hasVariant] of [
  ['로켓','Rocket'],['로봇','Robot'],['버그','Bug'],['두뇌','Brain'],
  ['눈','Eyes'],['번개','High voltage'],['불꽃','Fire'],['빛나는 별','Glowing star'],
  ['별똥별','Shooting star'],['고리 행성','Ringed planet'],['무지개','Rainbow'],['파도','Water wave'],
  ['파티 폭죽','Party popper'],['뛰는 하트','Beating heart'],['유령','Ghost'],['외계인','Alien'],
  ['검은 고양이','Black cat'],['강아지','Dog'],['여우','Fox'],['판다','Panda'],
  ['펭귄','Penguin'],['문어','Octopus'],['꿀벌','Honeybee'],['유니콘','Unicorn'],
  ...[
   ['손 흔들기', 'Waving hand'],['글쓰기', 'Writing hand'],['박수', 'Clapping hands'],
   ['악수', 'Handshake'],['손 하트', 'Heart hands'],['엄지 척', 'Thumbs up'],
   ['브이', 'Victory hand'],['오케이', 'Ok hand'],['만세', 'Raising hands'],
   ['행운', 'Crossed fingers'],['힘내기', 'Flexed biceps'],['벌컨 인사', 'Vulcan salute'],
   ['전화', 'Call me hand'],['두 손 모으기', 'Folded hands'],['두 손 펼치기', 'Open hands'],
   ['손가락 하트', 'Hand with index finger and thumb crossed'],['아래 가리키기', 'Backhand index pointing down'],['왼쪽 가리키기', 'Backhand index pointing left'],
   ['오른쪽 가리키기', 'Backhand index pointing right'],['위 가리키기', 'Backhand index pointing up'],['우주 비행사', 'Astronaut'],
   ['예술가', 'Artist'],['과학자', 'Scientist'],['선생님', 'Teacher'],
   ['학생', 'Student'],['탐정', 'Detective'],['닌자', 'Ninja'],
   ['정비사', 'Mechanic'],['회사원', 'Office worker'],['조종사', 'Pilot'],
   ['소방관', 'Firefighter'],['요리사', 'Cook'],['가수', 'Singer'],
   ['농부', 'Farmer'],['스노보더', 'Snowboarder'],['스키 선수', 'Skier'],
  ].map(([title,name])=>[title,name,true])
 ]){
  const file=name.toLowerCase().replaceAll(' ','_')+(hasVariant?'_animated_default.png':'_animated.png');
  rows.push({tab:'motion',type:hasVariant?'Microsoft Fluent Emoji · 손짓과 인물':'Microsoft Fluent Emoji',title,source:'https://github.com/'+repo,
   url:'https://media.githubusercontent.com/media/'+repo+'/'+revision+'/assets/'+encodeURIComponent(name)+(hasVariant?'/Default':'')+'/animated/'+file,
   tags:'이모지 동적 애니메이션 움직이는 아이콘 장식 apng '+name,
   usage:'Microsoft의 움직이는 이모지입니다. 원본은 256×256px이며 일부 파일은 2MB를 넘습니다. MIT 라이선스의 저작권 고지를 함께 확인하세요.'});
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
 pixel('decor','Pixel Profile','픽셀 아트 구분선','examples/divider.svg','게임 레트로 pixel art');
 const signal=examples('saroo98/profile-signal-kit','95f7eb5ffdb90e2d177988f8fbe1bd22a2919239');
 for(const [key,title] of Object.entries({calm:'잔잔한 신호',circuit:'회로',pulse:'맥박'})){
  signal('decor','Profile Signal Kit',title,'assets/divider-'+key+'.svg','애니메이션 구분선 '+key);
 }
 const kit=examples('MohabHindawy/readme-kit','5afde010dcc8e30b0af9720c236dcb85f1e51387');
 for(const [key,title] of Object.entries({terminal:'터미널 접속',fastfetch:'시스템 정보',ambient:'앰비언트', 'sci-fi':'아케이드 게임'})){
  kit('banners','Readme Kit',title,'assets/'+key+'.svg','애니메이션 배너 '+key);
 }
 const nexus=examples('Tryboy869/SVG-animations','a3e1f694f0f2ccd05ee84ebaad3fe0916fbe7879');
 for(const [group,items] of Object.entries({
  actions:{check:'체크',plus:'더하기'},communication:{bell:'알림',mail:'메일'},
  data:{chart:'차트',code:'코드',database:'데이터베이스'},files:{download:'다운로드',upload:'업로드'},
  media:{camera:'카메라',pause:'일시 정지',play:'재생',volume:'음량'},
  navigation:{home:'홈',menu:'메뉴',search:'검색'},
  settings:{lock:'잠금',settings:'설정',sliders:'조절',user:'사용자'},
  shopping:{cart:'장바구니','credit-card':'카드',package:'패키지',tag:'태그'},social:{share:'공유',star:'별'}
 })){
  for(const [key,title] of Object.entries(items)){
   nexus('motion','Nexus Studio · 움직이는 아이콘',title,'templates/icons/'+group+'/icon-'+key+'-animated.svg','animated icon '+group+' '+key);
  }
 }
 for(const [key,title] of Object.entries({javascript:'JavaScript',nodejs:'Node.js',python:'Python',react:'React',typescript:'TypeScript',discord:'Discord',email:'이메일'})){
  const group=['discord','email'].includes(key)?'social':'tech';
  nexus('badges','Nexus Studio · 움직이는 배지',title,'templates/badges/'+group+'/'+key+'-badge.svg','애니메이션 badge '+group+' '+key);
 }
 for(const [key,title] of Object.entries({'api-integration':'API 연동','architecture-diagram':'서비스 구조','ci-cd-flow':'CI/CD','contribution-flow':'기여 과정','deployment-pipeline':'배포 파이프라인'})){
  nexus('widgets','Nexus Studio · 개발 흐름도',title,'templates/workflow/'+key+'.svg','workflow diagram '+key);
 }
 const graph=examples('Ashutosh00710/github-readme-activity-graph','ac2deae3056472010f5bf38906287edaa84b97d5');
 const themes={
  svg:'aqua coral default dracula elegant espresso github-compact github-dark-dimmed github-dark github gotham gruvbox lucent material-palenight monokai noctis-minimus nord one-dark react-dark redical rogue synthwave-84 xcode',
  png:'arctic chartreuse cobalt github-light green high-contrast material merko minimal modern-lilac nightowl react tokyo-day tokyo-night vue'
 };
 for(const [ext,names] of Object.entries(themes)){
  for(const theme of names.split(' ')){
   graph('widgets','GitHub Readme Activity Graph','활동 그래프 · '+theme,'asset/'+theme+'.'+ext,'커밋 기여 통계 테마 contributions stats',
    '원작의 고정 예시입니다. 내 활동을 표시하려면 원작의 그래프 URL에 username으로 GitHub 아이디를 지정하고 theme에 '+theme+' 값을 넣으세요.');
  }
 }

 const elements=examples('TMHSDigital/GitHub-Profile-Elements','bd067d900e60381ca9b957dd20a8719bd3b03177');
 const themesById={night:'야간',paper:'종이',ember:'불씨'};
 const headers={
  blueprint:'설계도',contour:'등고선',crossword:'십자말풀이',diff:'코드 변경',keycaps:'키보드',
  label:'라벨',postmark:'우편 소인',punchcard:'천공 카드',receipt:'영수증',saveslot:'게임 저장 슬롯',
  shell:'터미널',signal:'신호',skyline:'도시 야경',spectrum:'스펙트럼',swatch:'색상표',transit:'노선도'
 };
 const animations={
  available:'작업 가능 상태',blocks:'주간 커밋',buildlog:'빌드 로그',commit:'브랜치 병합',equalizer:'음악 이퀄라이저',
  fetch:'시스템 정보',focus:'집중 타이머',gitlog:'Git 기록',kanban:'칸반 보드',marquee:'기술 스택 전광판',
  odometer:'커밋 카운터',progress:'학습 진행률',pullrequest:'풀 리퀘스트',radar:'위치 레이더',
  splitflap:'출발 안내판',typing:'타이핑 자기소개',uptime:'가동 시간'
 };
 for(const [theme,label] of Object.entries(themesById)){
  for(const [key,name] of Object.entries(headers)){
   elements('banners','Profile Elements · '+label,name+' · '+label,'assets/headers/header-'+key+'-'+theme+'.svg',
    '배너 header '+key+' '+theme,'이름과 소개가 고정된 예시입니다. 원작의 Header Builder에서 내용을 바꾼 뒤 생성한 SVG 주소로 교체하세요.');
  }
  if(theme==='ember')continue;
  for(const [key,name] of Object.entries(animations)){
   elements('widgets','Profile Elements · 애니메이션',name+' · '+label,'assets/animated/anim-'+key+'-'+theme+'.svg',
    'animated 움직이는 위젯 '+key+' '+theme,'문구와 수치가 고정된 애니메이션 예시입니다. 내 정보를 넣으려면 원본 SVG를 수정해 저장한 뒤 이미지 주소를 교체하세요.');
  }
 }
 const dividers={
  ants:'개미 행렬',braille:'점자',contrib:'기여 달력',dinkus:'별표 장식',elevation:'고도 그래프',
  helix:'이중 나선',morse:'모스 부호',notch:'홈',rail:'레일',ruler:'눈금자',stitch:'바느질',trace:'회로 패턴',waveform:'파형'
 };
 for(const [key,name] of Object.entries(dividers)){
  elements('decor','Profile Elements',name,'assets/dividers/divider-'+key+'.svg','구분선 divider '+key,'원작의 SVG 구분선입니다.');
 }

 const feline=examples('d4dev9/readme-feline-kit','99849b4ed6e0166b4947d1b09c80466b85a1b0e6');
 const catBadges={
  github:'gh-cat-lover gh-cat-reviewed gh-cat-supervised gh-code-and-purr gh-coffee-and-purrs gh-docs-cat-audited gh-paw-checks gh-pr-purr-approved gh-prs-cat-friendly gh-purr-mode gh-zero-bugs meow-mode',
  pills:'cat-lover cat-nap-required certified-cat-person code-and-purr feline-friendly meow-approved orange-cat-energy purr-mode sleepy-cat'
 };
 for(const [style,keys] of Object.entries(catBadges)){
  for(const key of keys.split(' ')){
   const name=key.replace(/^gh-/,'').replaceAll('-',' ');
   feline('badges','Feline Kit · 고양이',name+' · '+style,'assets/badges/'+style+'/badge-'+key+'.svg',
    '고양이 냥이 cat badge '+key,'고양이를 주제로 한 장식용 배지입니다.');
  }
 }
 const paws='black-cat black-cream black-pink brown-tabby calico coral-aqua gray-cat lavender-butter matcha-rose mint-sky orange-cat peach-pink siamese sky-cream tuxedo vanilla-peach white-cat';
 for(const key of paws.split(' ')){
  feline('badges','Feline Kit · 발바닥','고양이 발바닥 · '+key.replaceAll('-',' '),'assets/icons/paw-3d-'+key+'.svg',
   'cat paw 발자국 '+key,'원본 크기가 120×120px인 고양이 발바닥 장식입니다.');
 }
 for(const [key,name] of Object.entries({'git-paw-nodes':'Git 그래프','paw-trail':'발자국','sleeping-cat':'잠자는 고양이','triple-paw':'세 발자국'})){
  feline('decor','Feline Kit',name,'assets/separators/'+key+'-divider.svg','고양이 cat paw '+key,'고양이 테마의 SVG 구분선입니다.');
 }

 const shapes=examples('andraswebcode/shape-dividers','d68e5ca5a423c2aff02860423633fdbd35f8c357','CC0 1.0');
 const patterns={
  clouds:'구름',drops:'물방울','sea-waves-pattern':'바다 물결','triangle-pattern':'톱니',
  'waves-pattern-asymmetrical':'비대칭 물결','waves-pattern':'잔물결'
 };
 for(const [key,name] of Object.entries(patterns)){
  for(const suffix of ['','-opacity']){
   if(suffix&&(key==='drops'||key==='triangle-pattern'))continue;
   shapes('decor','Shape Dividers',name+(suffix?' · 반투명':' · 검정'),'svg/'+key+suffix+'.svg',
    '구분선 패턴 '+key,'검은색 도형이 잘 보이는 밝은 배경에 추천합니다.');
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
 const pond=examples('AdithyaHerath/koi-Pond','33adc36d20c42bfc78d290581b6ba3497dbc7e80');
 for(const [key,title] of Object.entries({young:'어린 잉어',elder:'달빛 잉어',dragon:'용'})){
  pond('motion','Koi Pond','연못 · '+title,'assets/'+key+'.svg',animationTags+'잉어 물고기 기여 koi fish '+key,activityNote);
 }
 const tree=examples('Appnice/git-bonsai','f575b108352f00b76c221a6a03bf2be83377f1ad');
 for(const [key,title] of Object.entries({sapling:'묘목',reference:'기본',polyglot:'여러 언어',org:'조직',dormant:'휴면기',anthropics:'Anthropics'})){
  tree('motion','Git Bonsai','분재 · '+title,'docs/gallery/'+key+'_state.gif',animationTags+'나무 커밋 tree gif '+key,activityNote);
 }
 const terminal=examples('cagatyllc/readme-svg-kit','50a526a93798e169a75224bd24ed7da918ceaf66');
 terminal('motion','Readme SVG Kit','터미널 실행 과정','assets/demo.svg',animationTags+'terminal npm demo');
}
