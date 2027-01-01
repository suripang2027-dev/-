// 수리팡 웹앱 시연 — 기존 사이트(suripang.com) 구성 기준, 확정 카테고리 6개·단가 유지
// 샘플 데이터(가짜 요청 횟수·팡맨 평점·결제 금액)는 확정 정책 기준으로 교정했다.
const app=document.getElementById("app");
document.getElementById("logoImg").src=ASSETS.logo;
document.getElementById("footLogo").src=ASSETS.logo;
const esc=s=>String(s).replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store=(k,d)=>JSON.parse(localStorage.getItem(k)||JSON.stringify(d));
const cart=()=>store("suripang-cart",[]);
const setCart=v=>localStorage.setItem("suripang-cart",JSON.stringify(v));
const requests=()=>store("suripang-requests",[]);

const P={
 bulb:'<path d="M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.2-1 2.1h-5c0-.9-.3-1.6-1-2.1A6 6 0 0 1 12 3z"/><path d="M9.5 19h5M10.5 21.5h3"/>',
 faucet:'<path d="M4 21v-6a4 4 0 0 1 4-4h3V7h6"/><path d="M14 7h5M17 11v3"/><path d="M17 17c1 1.4 1.6 2.4 1.6 3.4a1.6 1.6 0 1 1-3.2 0c0-1 .6-2 1.6-3.4z"/>',
 door:'<rect x="6" y="3" width="12" height="18" rx="1"/><circle cx="15" cy="12" r="1" fill="currentColor"/><path d="M6 21h13"/>',
 roller:'<rect x="4" y="4" width="13" height="5" rx="1"/><path d="M17 6.5h3v5h-8v3"/><rect x="10.5" y="14.5" width="3" height="6" rx="1"/>',
 pot:'<path d="M5 10h14v6a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5z"/><path d="M3 10h18M9 6.5c1-1.5 5-1.5 6 0M12 4v2"/>',
 gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',
 shield:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
 camera:'<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8.5 7L10 4h4l1.5 3"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>',
 won:'<path d="M4 6l2.5 12L12 9l5.5 9L20 6M5.5 10h13M6.5 13.5h11"/>',
 checkTrust:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 cameraTrust:'<rect x="3" y="7.5" width="18" height="12" rx="2.5"/><circle cx="12" cy="13.5" r="3.2"/><path d="M8.8 7.5L10.2 5h3.6l1.4 2.5"/>',
 home:'<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
 clip:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4a3 3 0 0 1 6 0M9.5 11h5M9.5 15h5"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/>',
 wrench:'<path d="M14.5 6.5a4 4 0 0 1 5.3-3.7L17 5.6l1.4 2.4 2.8-.8a4 4 0 0 1-5.2 4.3L7 20.4a2 2 0 0 1-2.8-2.8l8.9-8.9a4 4 0 0 1 1.4-2.2z"/>',
 pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/>',
 card:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
 bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
 doc:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
 lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 store:'<path d="M4 10l1.5-5h13L20 10M4 10a2.8 2.8 0 0 0 5.3 1 2.8 2.8 0 0 0 5.4 0A2.8 2.8 0 0 0 20 10M5.5 13v8h13v-8M9.5 21v-5h5v5"/>',
 shelf:'<path d="M3 9h18M5 9v3M19 9v3M7 5h4v4M14 6h3v3"/>'
};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${P[n]||P.gear}</svg>`;
document.querySelectorAll("[data-icon]").forEach(el=>el.innerHTML=ic(el.dataset.icon));

const CAT_META={
 "전기·조명":{icon:"bulb",img:"catPhotoElec",desc:"전구, 조명, 콘센트, 스위치"},
 "수도·배관":{icon:"faucet",img:"catPhotoWater",desc:"수도꼭지, 변기, 세면대, 샤워"},
 "문·잠금장치":{icon:"door",img:"catPhotoDoor",desc:"문, 문손잡이, 경첩, 도어클로저"},
 "벽·바닥·마감":{icon:"roller",img:"catPhotoWall",desc:"벽 보수, 바닥, 실리콘"},
 "주방·생활":{icon:"pot",img:"catPhotoKitchen",desc:"싱크대, 렌지후드, 서랍"},
 "설치·기타":{icon:"gear",img:"catPhotoInstall",desc:"선반 설치, 안전바, 기타 수리"}
};
const catImg=(c,cls="catimg")=>`<img class="catphoto ${cls}" src="${ASSETS[CAT_META[c].img]}" alt="${esc(c)} 실사">`;
const ITEM_IMG={"bulb":"item_bulb","living-light":"item_living-light","room-light":"item_room-light","kitchen-light":"item_kitchen-light","sensor-light":"item_sensor-light","downlight":"item_downlight","switch":"item_switch","outlet":"item_outlet","entrance-light":"item_entrance-light","toilet":"item_toilet","basin":"item_basin","shower-head-hose":"item_shower-head-hose","shower-faucet":"item_shower-faucet","basin-faucet":"item_basin-faucet","bidet":"item_bidet","door-handle":"item_door-handle","door-leaf":"item_door-leaf","bath-door":"item_bath-door","door-closer":"item_door-closer","door-packing":"item_door-packing","hinge":"item_hinge","wall-hole":"item_wall-hole","ceiling-repair":"item_ceiling-repair","silicone":"item_silicone","floor-silicone":"item_floor-silicone","sink-faucet":"item_sink-faucet","hood":"item_hood","drawer-rail":"item_drawer-rail","tv-bracket":"item_tv-bracket","safety-handle":"item_safety-handle","drying-rack":"item_drying-rack","anti-tip":"item_anti-tip","smoke-detector":"item_smoke-detector"};
const thumb=it=>`<img class="thumb" src="${ASSETS[ITEM_IMG[it.id]]}" alt="${esc(it.name)} 실사 사진" loading="lazy">`;
const vat=n=>Math.round(n*1.1);
const head=(title,sub,char=true)=>`<div class="pagehead"><h1><a class="back" href="#/" aria-label="뒤로">‹</a>${title}</h1><p>${sub}</p>${char?`<img class="char" src="${ASSETS.char2}" alt="팡맨 캐릭터">`:""}</div>`;

/* ===== 검색: 연관검색어·동의어·초성 검색 =====
   고객이 실제로 쓰는 말(수도꼭지, 변기, 문손잡이, 전등 등)로도 품목이 나오게 한다. */
const SEARCH_KEYS={
 "bulb":"전등 램프 불빛 조명등 LED 엘이디 전구교체",
 "living-light":"거실전등 천장등 메인등 거실조명",
 "room-light":"방전등 침실등 방조명",
 "kitchen-light":"주방전등 식탁등 주방조명",
 "sensor-light":"센서등 자동등 현관센서",
 "downlight":"매입등 스포트라이트 할로겐 다운라이트",
 "switch":"전등스위치 벽스위치 스위치교체",
 "outlet":"콘센트 플러그 전원 소켓",
 "entrance-light":"현관전등 현관조명",
 "toilet":"변기 양변기 화장실변기 변기교체",
 "basin":"세면대 세면기 화장실세면대",
 "shower-head-hose":"샤워기 샤워헤드 샤워호스 헤드 호스",
 "shower-faucet":"샤워수전 욕실수전 수도꼭지 샤워수도꼭지",
 "basin-faucet":"세면대수전 세면대수도꼭지 수도꼭지 수전",
 "bidet":"비데 비데설치",
 "door-handle":"손잡이 문손잡이 방문손잡이 도어핸들 문고리",
 "door-leaf":"문짝 방문 문교체",
 "bath-door":"욕실문 화장실문",
 "door-closer":"도어클로저 문닫힘 클로저",
 "door-packing":"패킹 문틈 현관문패킹 고무패킹",
 "hinge":"경첩 문경첩 경첩조정",
 "wall-hole":"구멍 벽구멍 못구멍 퍼티 구멍메움",
 "ceiling-repair":"천장보수 천장구멍 퍼티",
 "silicone":"실리콘 코킹 욕실실리콘 실리콘교체",
 "floor-silicone":"바닥실리콘 실리콘",
 "sink-faucet":"싱크대수전 싱크대수도꼭지 주방수도꼭지 수도꼭지 수전",
 "hood":"후드 렌지후드 주방후드",
 "drawer-rail":"서랍레일 서랍 서랍장레일",
 "tv-bracket":"벽걸이티비 티비설치 TV설치 브라켓 벽걸이",
 "safety-handle":"안전바 안전손잡이 손잡이바",
 "drying-rack":"빨래건조대 건조대 천장건조대",
 "anti-tip":"가구고정 전도방지 가구전도",
 "smoke-detector":"화재경보기 연기감지기 감지기 경보기"
};
const normQ=s=>String(s||"").toLowerCase().replace(/[\s·・.,!?~\-_+()[\]]/g,"");
const CHO="ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const choseong=s=>[...String(s)].map(ch=>{const c=ch.charCodeAt(0);
 return c>=0xac00&&c<=0xd7a3?CHO[Math.floor((c-0xac00)/588)]:ch;}).join("");
const isChoseong=s=>/^[ㄱ-ㅎ]+$/.test(s);
function searchScore(it,q){
 const nq=normQ(q); if(!nq)return 0;
 const name=normQ(it.name), cat=normQ(it.cat),
       keys=normQ(SEARCH_KEYS[it.id]||""), desc=normQ(it.desc);
 let s=0;
 if(name===nq)s+=120; else if(name.startsWith(nq))s+=90;
 else if(name.includes(nq))s+=70;
 if(keys.split("").length&&normQ(SEARCH_KEYS[it.id]||"").includes(nq))s+=55;
 (SEARCH_KEYS[it.id]||"").split(/\s+/).forEach(k=>{
   const nk=normQ(k); if(nk&&nk===nq)s+=45; else if(nk&&nk.startsWith(nq))s+=25;});
 if(cat.includes(nq))s+=30;
 if(desc.includes(nq))s+=12;
 // 띄어 쓴 여러 단어: 전부 걸릴 때 가산
 const toks=String(q).trim().split(/\s+/).map(normQ).filter(Boolean);
 if(toks.length>1&&toks.every(t=>(name+keys+cat).includes(t)))s+=50;
 // 초성 검색 (예: ㅈㄱ → 전구)
 if(isChoseong(nq)){
   const toksCho=it.name.split(/\s+/).map(w=>choseong(w));
   if(toksCho.some(w=>w.startsWith(nq)))s+=80;
 }
 return s;
}
const searchItems=q=>ITEMS.map(it=>({it,s:searchScore(it,q)}))
 .filter(x=>x.s>0).sort((a,b)=>b.s-a.s||a.it.price-b.it.price).map(x=>x.it);
/* 연관검색어: 입력 중 보여줄 추천어 목록 */
function relatedTerms(q){
 const nq=normQ(q); if(!nq)return [];
 const terms=new Map();
 const add=(label,sub,href)=>{if(label&&!terms.has(label))terms.set(label,{label,sub,href});};
 searchItems(q).slice(0,6).forEach(it=>
   add(it.name,`${it.cat} · ${won(it.price)}부터`,`#/item/${it.id}`));
 CATEGORIES.forEach(c=>{if(normQ(c).includes(nq))
   add(c,"카테고리 전체 보기",`#/prices/${encodeURIComponent(c)}`);});
 Object.values(SEARCH_KEYS).join(" ").split(/\s+/)
  .filter(k=>k&&normQ(k).includes(nq)&&normQ(k)!==nq)
  .sort((a,b)=>(normQ(b).startsWith(nq)?1:0)-(normQ(a).startsWith(nq)?1:0))
  .forEach(k=>add(k,"연관검색어",`#/search/${encodeURIComponent(k)}`));
 return [...terms.values()].slice(0,8);
}
const saveRecent=q=>{if(!q)return;
 const r=[q,...store("suripang-recent",[]).filter(x=>x!==q)].slice(0,8);
 localStorage.setItem("suripang-recent",JSON.stringify(r));};
const goSearch=q=>{q=String(q||"").trim();
 if(!q){location.hash="#/prices";return;}
 saveRecent(q);location.hash="#/search/"+encodeURIComponent(q);};
/* 검색창 자동완성(연관검색어) 부착 */
function attachSuggest(form,input){
 form.classList.add("has-suggest");
 const box=document.createElement("div");
 box.className="suggest";box.setAttribute("role","listbox");box.hidden=true;
 form.appendChild(box);
 let rows=[],active=-1;
 const close=()=>{box.hidden=true;active=-1;};
 const open=()=>{
  const q=input.value.trim();
  let html="";
  if(!q){
   const recent=store("suripang-recent",[]);
   const popular=["전구 교체","수도꼭지","샤워기","문손잡이","경첩 조정"];
   html=`<p class="suggest-head">최근 검색어</p>`+
    (recent.length?recent.map(r=>`<button type="button" class="suggest-row" data-go="#/search/${encodeURIComponent(r)}">${ic("search")}<span>${esc(r)}</span></button>`).join("")
      :`<p class="suggest-none">최근 검색어가 없습니다.</p>`)+
    `<p class="suggest-head">많이 찾는 수리</p>`+
    popular.map(r=>`<button type="button" class="suggest-row" data-go="#/search/${encodeURIComponent(r)}">${ic("search")}<span>${esc(r)}</span></button>`).join("");
  }else{
   const rel=relatedTerms(q);
   html=`<p class="suggest-head">연관검색어</p>`+
    `<button type="button" class="suggest-row strong" data-search="${esc(q)}">${ic("search")}<span>“${esc(q)}” 검색</span></button>`+
    (rel.length?rel.map(r=>`<button type="button" class="suggest-row" data-go="${r.href}">${ic("search")}<span>${esc(r.label)}<small>${esc(r.sub)}</small></span></button>`).join("")
      :`<p class="suggest-none">연관 품목이 없어요. 다른 말로 검색해 보세요. 예: 수도꼭지, 변기, 전등</p>`);
  }
  box.innerHTML=html;box.hidden=false;active=-1;
  rows=[...box.querySelectorAll(".suggest-row")];
  rows.forEach(b=>b.addEventListener("mousedown",e=>{
   e.preventDefault();close();
   if(b.dataset.search){goSearch(b.dataset.search);return;}
   saveRecent(input.value.trim());location.hash=b.dataset.go;
   if(location.hash===b.dataset.go)route();
  }));
 };
 input.addEventListener("input",open);
 input.addEventListener("focus",open);
 input.addEventListener("blur",()=>setTimeout(close,150));
 input.addEventListener("keydown",e=>{
  if(box.hidden)return;
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){
   e.preventDefault();
   active=e.key==="ArrowDown"?Math.min(active+1,rows.length-1):Math.max(active-1,0);
   rows.forEach((r,i)=>r.classList.toggle("on",i===active));
  }else if(e.key==="Enter"&&active>=0&&rows[active]){
   e.preventDefault();rows[active].dispatchEvent(new Event("mousedown"));
  }else if(e.key==="Escape")close();
 });
}

function home(){
 app.innerHTML=`
 <section class="hero">
  <p class="slogan">일상의 문제를 더 나은 방법으로 해결한다.</p>
  <h1><span class="o">가격</span>부터 보고<br>맡기<span class="o">세요</span></h1>
  <p class="sub">못 하나, 경첩 하나도 편하게 맡기세요</p>
  <form class="searchpill" id="searchForm">${ic("search")}
   <input id="q" placeholder="어떤 수리가 필요하신가요?" aria-label="품목 검색">
   <button class="btn" type="submit">가격표 정찰제 &gt;</button></form>
  <img class="hero-char" src="${ASSETS.hero2}" alt="팡맨 캐릭터">
 </section>
 <nav class="catbar">${CATEGORIES.map(c=>`<a href="#/prices/${encodeURIComponent(c)}">${catImg(c)}<span>${c}</span></a>`).join("")}</nav>
 <section class="bundle"><img class="bundle-img" src="${ASSETS.toolbox2}" alt="공구함">
  <div><h2>묶음수리 출장비는 <span class="o">한 번만!</span></h2>
  <p>세 번째부터 시공비 <span class="o">할인</span>까지! 수리할 곳을 모아 두셨다가 한 번에 맡겨 보세요.</p>
  <div class="bundle-steps"><span>첫 번째 작업</span><span>두 번째 작업</span><span>세 번째부터 시공비 할인까지!</span></div></div>
  <a class="btn navy" href="#/prices">자세히 보기 &gt;</a><img class="bundle-house" src="${ASSETS.house}" alt="집"></section>
 <h2 class="sec-title">수리팡이 지키는 세 가지</h2>
 <section class="trust">
  <div class="card"><div class="badge navy"><span class="wonmark" aria-hidden="true">₩</span></div><b>가격 사전안내</b><p>견적 전 가격을 미리<br>알려드려요</p></div>
  <div class="card"><div class="badge orange">${ic("checkTrust")}</div><b>승인 후 진행</b><p>승인 없이는 추가<br>비용이 없어요</p></div>
  <div class="card"><div class="badge">${ic("cameraTrust")}</div><b>작업 전후 사진</b><p>사진으로 남겨요</p></div>
 </section>
 <section class="home-photo" aria-label="수리 작업 실사 사진">
  <img src="${ASSETS.work2}" alt="방문 손잡이를 수리하는 작업 사진">
  <div class="home-photo-txt">
   <span class="home-photo-tag">작업 전후 사진</span>
   <h2>작은 수리도<br><span class="o">사진으로 확인</span>하세요</h2>
   <p>작업 전후를 사진으로 남겨, 무엇을 어떻게 고쳤는지 눈으로 확인할 수 있어요.</p>
   <a class="btn" href="#/prices">가격표 보기 &gt;</a>
  </div>
 </section>
 <div class="review-head">
  <h2 class="sec-title">고객 후기</h2>
  <p>시연용 예시 구성입니다. 실제 후기가 쌓이면 실제 후기로 교체합니다.</p>
 </div>
 <section class="reviews" aria-label="고객 후기 예시">
  <article class="review"><div class="stars" aria-label="별점 5점 예시">★★★★★</div>
   <p>가격을 먼저 보고 맡길 수 있어서 좋았어요. 작업 전후 사진도 바로 확인할 수 있었습니다.</p>
   <div class="who"><span class="ava">예</span><span>예시 고객<small>전구 교체</small></span></div></article>
  <article class="review"><div class="stars" aria-label="별점 5점 예시">★★★★★</div>
   <p>추가 작업이 필요할 때 금액을 먼저 안내받고 승인한 뒤 진행해 안심됐어요.</p>
   <div class="who"><span class="ava">예</span><span>예시 고객<small>방문 손잡이 교체</small></span></div></article>
  <article class="review"><div class="stars" aria-label="별점 5점 예시">★★★★★</div>
   <p>여러 수리를 한 번에 맡기니 출장비가 한 번만 붙어 편리했어요.</p>
   <div class="who"><span class="ava">예</span><span>예시 고객<small>샤워기 헤드+호스 교체</small></span></div></article>
 </section>
`;
 const sf=document.getElementById("searchForm"),qi=document.getElementById("q");
 attachSuggest(sf,qi);
 sf.onsubmit=e=>{e.preventDefault();goSearch(qi.value);};
}

function itemCard(it){
 return `<a class="item" href="#/item/${it.id}">${thumb(it)}
  <div class="item-body"><h3>${esc(it.name)}</h3><p class="unit">${esc(it.unit)}</p>
  <div class="price"><small>부가세 별도</small><b>${won(it.price)}</b>
  <span class="vatpill">부가세 포함 ${won(vat(it.price))}</span>
  <span class="detail-link">상세·가격 보기 &gt;</span></div></div></a>`;
}
function prices(cat){
 if(!cat){
  app.innerHTML=head("가격표","수리 카테고리를 선택하세요<br>카테고리별 예상 가격을 확인할 수 있어요")+`
  <div class="catlist">${CATEGORIES.map(c=>`
   <a class="catrow" href="#/prices/${encodeURIComponent(c)}">
    ${catImg(c,"catimg-lg")}
    <span class="catrow-txt"><b>${c}</b><span>${CAT_META[c].desc}</span></span><span class="chev">›</span></a>`).join("")}
  </div>
  <div class="noticebar price-notice">${ic("shield")}<div><b>작업 전 정확한 견적을 안내해 드려요</b>
  <p>사진으로 남기는 작업 전후 기록</p></div></div>`;
  return;
 }
 const list=ITEMS.filter(i=>i.cat===cat);
 app.innerHTML=`<div class="pagehead price-head"><h1><a class="back" href="#/prices" aria-label="가격표로">‹</a>${esc(cat)}</h1>
 <p>작업마다 가격을 확인하세요.</p><img class="char" src="${ASSETS.char2}" alt="팡맨 캐릭터"></div>
 <span class="infopill">ⓘ 자재비는 별도예요</span>
 <p class="price-guide">작업마다 부가세를 뺀 가격과 부가세를 더한 가격을 함께 보여 드려요. 자재비는 품목과 규격에 따라 따로 안내해 드려요.<br>
 <b>표시 가격에 출장비 ${won(TRAVEL_FEE)}이 포함되어 있어요. 출장비를 따로 받지 않아요.</b></p>
 <div class="itemgrid">${list.map(itemCard).join("")||'<div class="empty">해당 품목이 없습니다.</div>'}</div>
 <div class="noticebar guide-notice">${ic("shield")}<div><b>안내</b>
 <ul>
  <li>표시 가격에 출장비 ${won(TRAVEL_FEE)}이 포함되어 있어요. 출장비를 따로 받지 않아요.</li>
  <li>자재비는 별도로 안내됩니다.</li>
  <li>현장 상태와 규격에 따라 추가 작업이 필요할 수 있습니다.</li>
  <li>주말·공휴일이나 19시 이후에 방문하면 시간 할증이 방문당 한 번 붙어요(부가세 별도): 주말·공휴일 10,000원, 평일 19시부터 20,000원, 주말·공휴일 19시부터 30,000원.</li>
  <li>사진은 참고 이미지예요. 실제 제품 사진이나 규격 보증이 아니고, 제품은 실측한 뒤 정해요.</li>
 </ul></div></div>`;
}

function searchPage(q){
 const recent=store("suripang-recent",[]);
 const results=q?searchItems(q):null;
 const related=q?relatedTerms(q).filter(r=>r.href.startsWith("#/search/")):[];
 const popular=["bulb","shower-faucet","hinge","tv-bracket"].map(id=>ITEMS.find(i=>i.id===id)).filter(Boolean);
 app.innerHTML=`
 <div class="pagehead"><h1><a class="back" href="#/">‹</a>검색</h1></div>
 <form class="searchpill" id="sf" style="max-width:none">${ic("search")}
  <input id="q" value="${esc(q||"")}" placeholder="어떤 수리가 필요하세요?" aria-label="품목 검색">
  <button class="btn" type="submit">검색</button></form>
 ${results?`<h2 class="sec-title">“${esc(q)}” 검색 결과 ${results.length}건</h2>
   ${related.length?`<p class="related-row"><b>연관검색어</b> ${related.map(r=>`<a class="chip" href="${r.href}">${esc(r.label)}</a>`).join("")}</p>`:""}
   <div class="itemgrid">${results.map(itemCard).join("")||`<div class="empty">“${esc(q)}” 검색 결과가 없습니다.<br>
     다른 말로 검색해 보세요. 예: 수도꼭지, 변기, 문손잡이, 전등<br>
     <a class="btn ghost" href="#/prices" style="margin-top:14px">카테고리에서 찾기</a></div>`}</div>`
 :`
 <h2 class="sec-title">최근 검색어</h2>
 ${recent.length?recent.map(r=>`<a class="chip" href="#/search/${encodeURIComponent(r)}">${esc(r)}</a>`).join("")
   :'<p style="color:var(--muted)">최근 검색어가 없습니다.</p>'}
 <h2 class="sec-title">인기 품목</h2>
 <div class="rank">${popular.map((it,i)=>`
  <a href="#/item/${it.id}"><span class="no">${i+1}</span>
  <img class="rank-thumb" src="${ASSETS[ITEM_IMG[it.id]]}" alt="${esc(it.name)} 실사 사진">
  <span><b>${esc(it.name)}</b><span>${esc(it.cat)} · ${won(it.price)}부터</span></span>
  <span class="chev">›</span></a>`).join("")}</div>
 <h2 class="sec-title">카테고리</h2>
 <div class="catgrid">${CATEGORIES.map(c=>`<a href="#/prices/${encodeURIComponent(c)}">${catImg(c,"catimg-lg")}<span>${c}</span></a>`).join("")}</div>
 <section class="navybanner"><img src="${ASSETS.char2}" alt="팡맨 캐릭터">
  <div><h2>어떤 수리가 필요할지 잘 모르겠다면<br><span class="y">카테고리로 찾아보세요!</span></h2>
  <p>원하는 항목을 선택하면 바로 견적 요청할 수 있어요</p></div></section>`}`;
 const sf=document.getElementById("sf"),qi=document.getElementById("q");
 attachSuggest(sf,qi);
 sf.onsubmit=e=>{e.preventDefault();goSearch(qi.value);};
}

// 품목 상세 보강 정보 — 확정 정책 기준(가격 사전안내·승인 후 진행·작업 전후 사진)
// 등급·할인율은 고객 화면에 표시하지 않는다.
const DETAIL_GUIDE = {
 "전기·조명":{check:["교체할 등기구·전구의 규격(소켓 종류, 크기)을 사진으로 알려주세요","천장 높이와 사다리 사용 가능 여부를 함께 적어주세요","보유한 자재가 있으면 요청 내용에 적어주세요"],
  caution:"배선 상태가 좋지 않거나 천장 보강이 필요한 경우, 현장 확인 후 금액을 먼저 안내하고 승인받은 뒤 진행합니다."},
 "수도·배관":{check:["물이 새는 위치와 정도를 사진 3장에 담아주세요","단수(물 잠그기)가 가능한 시간대를 알려주세요","교체할 제품의 규격·모델을 알면 함께 적어주세요"],
  caution:"배관 부식이나 밸브 고착처럼 현장에서만 확인되는 상태는 작업 전 사진과 함께 안내하고, 추가 비용은 승인 후에만 진행합니다."},
 "문·잠금장치":{check:["문 전체와 손잡이·경첩 부위를 각각 사진으로 올려주세요","문이 처지거나 걸리는 위치를 적어주세요","교체할 제품의 규격을 알면 함께 적어주세요"],
  caution:"문틀 변형이 함께 있는 경우 단순 교체만으로 해결되지 않을 수 있어, 현장 확인 후 범위를 먼저 안내합니다."},
 "벽·바닥·마감":{check:["손상 부위 전체와 가까이 찍은 사진을 함께 올려주세요","손상 크기를 대략이라도 적어주세요(예: 동전 크기)","주변 마감재(벽지·타일 등) 종류를 알려주세요"],
  caution:"퍼티 보수는 도배·도장 마감이 포함되지 않습니다. 마감까지 원하시면 요청 내용에 적어주시면 범위를 안내합니다."},
 "주방·생활":{check:["교체 부위 전체와 연결 부위를 사진으로 올려주세요","제품 규격·모델을 알면 함께 적어주세요","싱크대 하부처럼 작업 공간 확보가 필요한 곳은 미리 비워주세요"],
  caution:"급수·배수 연결 상태에 따라 부자재가 필요할 수 있으며, 자재비는 현장 안내·승인 후 청구됩니다."},
 "설치·기타":{check:["설치할 벽·바닥 재질(콘크리트, 석고보드 등)을 알려주세요","설치 위치와 주변 공간을 사진으로 올려주세요","보유한 제품이 있으면 규격·모델을 적어주세요"],
  caution:"벽 재질에 따라 고정 방식이 달라질 수 있어, 안전하게 고정하기 어려운 경우 현장에서 먼저 안내합니다."}
};
const DETAIL_STEPS = {
 bulb:["전원 차단 후 기존 전구 철거","신규 전구 설치","점등 확인과 작업 전후 사진 제공"],
 "living-light":["전원 차단 후 기존 등기구 철거","신규 등기구 고정·배선 연결","점등 확인과 작업 전후 사진 제공"],
 "room-light":["전원 차단 후 기존 등기구 철거","신규 등기구 고정·배선 연결","점등 확인과 작업 전후 사진 제공"],
 "kitchen-light":["전원 차단 후 기존 등기구 철거","신규 등기구 고정·배선 연결","점등 확인과 작업 전후 사진 제공"],
 "sensor-light":["전원 차단 후 기존 센서등 철거","신규 센서등 설치","감지 작동 확인과 작업 전후 사진 제공"],
 downlight:["전원 차단 후 기존 다운라이트 철거","신규 다운라이트 2개 설치","점등 확인과 작업 전후 사진 제공"],
 switch:["전원 차단 후 기존 스위치 철거","신규 스위치 설치·배선 연결","작동 확인과 작업 전후 사진 제공"],
 outlet:["전원 차단 후 기존 콘센트 철거","신규 콘센트 설치·배선 연결","작동 확인과 작업 전후 사진 제공"],
 "entrance-light":["전원 차단 후 기존 현관등 철거","신규 현관등 설치","점등 확인과 작업 전후 사진 제공"],
 toilet:["단수 후 기존 양변기 철거","신규 양변기 설치·급배수 연결","물내림·누수 확인과 작업 전후 사진 제공"],
 basin:["단수 후 기존 세면대 철거","신규 세면대 설치·급배수 연결","누수·배수 확인과 작업 전후 사진 제공"],
 "shower-head-hose":["기존 헤드·호스 분리","신규 헤드+호스 연결","수압·누수 확인과 작업 전후 사진 제공"],
 "shower-faucet":["단수 후 기존 수전 철거","신규 수전 설치·연결","온냉수·누수 확인과 작업 전후 사진 제공"],
 "basin-faucet":["단수 후 기존 수전 철거","신규 수전 설치·연결","온냉수·누수 확인과 작업 전후 사진 제공"],
 bidet:["급수 연결과 비데 본체 설치","전원 연결","작동·누수 확인과 작업 전후 사진 제공"],
 "door-handle":["기존 손잡이 철거","신규 손잡이 설치","여닫힘·잠금 확인과 작업 전후 사진 제공"],
 "door-leaf":["기존 문짝 분리·철거","신규 문짝 설치·경첩 조정","여닫힘 확인과 작업 전후 사진 제공"],
 "bath-door":["기존 욕실문 분리·철거","신규 욕실문 설치·경첩 조정","여닫힘 확인과 작업 전후 사진 제공"],
 "door-closer":["기존 도어클로저 철거","신규 도어클로저 설치","닫힘 속도 조정·확인, 작업 전후 사진 제공"],
 "door-packing":["기존 고무패킹 제거·표면 정리","신규 패킹 시공","밀착·여닫힘 확인과 작업 전후 사진 제공"],
 hinge:["문 처짐·걸림 상태 확인","경첩 조정","여닫힘 확인과 작업 전후 사진 제공"],
 "wall-hole":["구멍 주변 정리","퍼티로 구멍 메움","건조 후 마감 확인과 작업 전후 사진 제공"],
 "ceiling-repair":["손상 부위 정리","퍼티로 부분보수","건조 후 마감 확인과 작업 전후 사진 제공"],
 silicone:["기존 실리콘 제거·표면 정리","실리콘 재시공","마감 확인과 작업 전후 사진 제공"],
 "floor-silicone":["기존 실리콘 제거·표면 정리","바닥 실리콘 재시공","마감 확인과 작업 전후 사진 제공"],
 "sink-faucet":["단수 후 기존 수전 철거","신규 수전 설치·급수 연결","누수 테스트와 작업 전후 사진 제공"],
 hood:["기존 후드 철거","신규 후드 설치·연결","작동 확인과 작업 전후 사진 제공"],
 "drawer-rail":["서랍 분리 후 기존 레일 철거","신규 레일 설치·수평 조정","여닫힘 확인과 작업 전후 사진 제공"],
 "tv-bracket":["설치 위치·벽 재질 확인","브라켓 고정","TV 거치·수평 확인과 작업 전후 사진 제공"],
 "safety-handle":["설치 위치·벽 재질 확인","안전손잡이 고정","흔들림 확인과 작업 전후 사진 제공"],
 "drying-rack":["설치 위치 확인","건조대 설치·고정","작동 확인과 작업 전후 사진 제공"],
 "anti-tip":["가구·벽 상태 확인","전도방지 장치 고정","고정 상태 확인과 작업 전후 사진 제공"],
 "smoke-detector":["설치 위치 확인","감지기 설치","작동 확인과 작업 전후 사진 제공"]
};
// A/S 기간: 일반 6개월, 누수·실리콘·고정 관련 12개월(확정 정책 기준)
const AS_12 = ["toilet","basin","shower-head-hose","shower-faucet","basin-faucet","bidet","sink-faucet","silicone","floor-silicone","tv-bracket","safety-handle","drying-rack","anti-tip"];

function itemDetail(id){
 const it=ITEMS.find(i=>i.id===id);
 if(!it){app.innerHTML='<div class="empty">품목을 찾을 수 없습니다.</div>';return;}
 const hero=ASSETS[ITEM_IMG[it.id]];
 const guide=DETAIL_GUIDE[it.cat]||{check:[],caution:""};
 const steps=DETAIL_STEPS[it.id]||[it.desc,"작업 전후 사진 제공"];
 const asMonths=AS_12.includes(it.id)?12:6;
 const related=ITEMS.filter(i=>i.cat===it.cat&&i.id!==it.id).slice(0,4);
 const bundle2=it.price-TRAVEL_FEE;
 const bundle3=bundleLines([it,it,it])[2].amount;
 app.innerHTML=`
 <div class="detail-wrap">
 <div class="detail-hero-box"><span class="ref-badge">▣ 참고 이미지</span>
 <img class="detail-hero" src="${hero}" alt="${esc(it.name)} 실사 사진"></div>
 <p class="detail-crumb"><a href="#/prices">가격표</a> &gt; <a href="#/prices/${encodeURIComponent(it.cat)}">${esc(it.cat)}</a></p>
 <h1 class="detail-title">${esc(it.name)}</h1>
 <div class="pricecard">
  <div class="price-main">
   <div class="price-unit"><small>단위</small><b>${esc(it.unit)}</b></div>
   <div class="price-labels"><span>부가세 별도</span><span>부가세 포함</span></div>
   <div class="amt"><b>${won(it.price)}</b><span class="vat">${won(vat(it.price))}</span></div>
  </div>
  <div class="detail-meta">
   <div>${ic("wrench")}<span><small>출장비 ${won(TRAVEL_FEE)}</small><b>가격에 포함</b></span></div>
   <div>${ic("camera")}<span><small>작업 전후</small><b>사진 기록</b></span></div>
   <div>${ic("shield")}<span><small>추가 비용</small><b>승인 후 진행</b></span></div>
  </div>
 </div>
 <h2 class="sec-title detail-sec">포함 범위</h2>
 <div class="card"><ul class="scope check-list">
  <li>${esc(it.desc)}</li>
  <li>출장비 포함 (같은 방문에서 여러 작업을 맡기면 출장비는 한 번만)</li>
  <li>작업 전후 사진 제공</li>
  <li>추가 비용은 사전 안내·승인 후 진행</li></ul>
  <h3 class="detail-h" style="margin-top:18px">포함되지 않는 것</h3>
  <ul class="scope" style="margin:0;padding-left:20px">
  <li>부품 본품과 소모성 부자재 비용 (자재비 별도)</li>
  <li>인테리어 같은 대규모 공사</li>
  <li>요청 범위를 넘는 추가 작업 (승인 후 별도 진행)</li></ul></div>
 <div class="warnbar material-warn"><b>⚠ 자재비는 별도입니다</b>
  <p>부품 본품과 소모성 부자재는 현장 상황에 따라 별도 청구됩니다. 금액을 먼저 안내하고 승인받은 뒤 진행합니다.</p></div>
 <h2 class="sec-title detail-sec">함께 맡기면</h2>
 <div class="card bundle-card">
  <table class="detail-table bundle-table">
   <tr class="bundle-head"><td>항목</td><td>같은 방문일 때<br>추가 금액</td></tr>
   <tr><td>같은 품목 추가</td><td>품목별 추가 단가 안내</td></tr>
   <tr><td>두 번째 작업일 때</td><td>${won(bundle2)}</td></tr>
   <tr><td>세 번째 작업부터</td><td>${won(bundle3)}</td></tr>
  </table>
  <p class="detail-note">출장비는 한 번만 들어요. 세 번째 작업부터는 시공비 할인도 들어간 금액이에요. 추가 금액도 부가세·자재비 별도예요.</p>
 </div>
 <div class="card quote-card">
  <h3 class="detail-h">▤ 견적을 먼저 안내드리는 경우</h3>
  <ul class="scope quote-list">
   <li>기존 부품이 고착·파손된 경우</li>
   <li>새로 구멍을 뚫거나 배관을 바꾸는 경우</li>
   <li>구조 변경이나 높은 곳 작업이 필요한 경우</li>
  </ul>
  <p class="detail-note">위 경우, 방문 전 현장 사진으로 최종 견적을 먼저 안내드립니다.<br>
  <b>예약할 때 확인할 것</b> 제품마다 규격이 달라요. 지금 쓰시는 부품 사진을 보내 주시면 확인해 드려요.</p>
  <p class="detail-proof"><span>▣ 작업 전·후 사진 제공</span><span>⛨ 추가 비용은 사전 승인 후 진행</span></p>
  <p class="detail-note">사진은 참고 이미지예요. 실제 제품 사진이나 규격 보증이 아니고, 제품은 실측한 뒤 정해요.</p>
 </div>
 <h2 class="sec-title detail-sec">가격 구성</h2>
 <div class="card">
  <table class="detail-table">
   <tr><td>시공비 (공급가)</td><td>${won(it.price-15000)}</td></tr>
   <tr><td>출장비 (공급가, 표시 가격에 포함)</td><td>${won(15000)}</td></tr>
   <tr><td>부가세 10%</td><td>${won(vat(it.price)-it.price)}</td></tr>
   <tr class="sum"><td>부가세 포함가</td><td>${won(vat(it.price))}</td></tr>
  </table>
  <p class="detail-note">출장비는 표시 가격에 포함되어 있어 따로 받지 않습니다. 자재비(부품 본품·소모성 부자재)는 별도이며, 현장에서 안내하고 승인받은 뒤 청구됩니다.</p></div>
 <h2 class="sec-title detail-sec">작업 과정</h2>
 <div class="card"><ol class="steps-list">${steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>
  <p class="detail-note">작업 전후 사진을 제공해 드립니다. 현장 상태에 따라 순서가 달라질 수 있습니다.</p></div>
 <div class="warnbar"><b>요청 전에 확인해 주세요</b>
  <ul class="scope" style="margin:8px 0 0;padding-left:20px">${guide.check.map(c=>`<li>${esc(c)}</li>`).join("")}
  <li>사진 3장과 증상 설명은 요청 시 필수입니다</li></ul>
  <p style="margin:10px 0 0">${esc(guide.caution)}</p></div>
 <h2 class="sec-title detail-sec">묶음·할증 안내</h2>
 <div class="card"><ul class="scope" style="margin:0;padding-left:20px">
  <li><b>묶음수리:</b> 같은 방문에서 두 번째 작업부터 출장비가 중복되지 않고, 세 번째 작업부터는 추가 할인이 금액으로 안내됩니다.</li>
  <li><b>주말·공휴일</b> 방문 10,000원, <b>야간</b>(19시부터 방문 요청) 20,000원, <b>주말 야간</b> 30,000원이 방문당 한 번 추가됩니다. (공급가, 부가세 별도)</li>
  <li>같은 품목을 여러 개 맡기면 수량에 따른 세부 추가금이 안내됩니다.</li></ul></div>
 <h2 class="sec-title detail-sec">A/S·취소 안내</h2>
 <div class="card"><ul class="scope" style="margin:0;padding-left:20px">
  <li>이 품목의 A/S 기간은 <b>${asMonths}개월</b>입니다. 원래 시공한 팡맨이 먼저 책임지고 처리합니다.</li>
  <li>A/S 접수는 문의 게시판의 A/S 문의로 남겨주세요.</li>
  <li>팡맨 출발 전 취소는 전액 환불됩니다. 출발 후 도착 전 취소 16,500원, 도착 후 취소·노쇼 22,000원(부가세 포함)이 기준입니다.</li></ul></div>
 <h2 class="sec-title detail-sec">자주 묻는 질문</h2>
 <div class="faq">
  <details><summary>자재를 직접 준비해도 되나요?</summary>
   <p>보유한 자재가 있으면 요청 내용에 규격·모델을 적어주세요. 현장에서 사용 가능 여부를 확인한 뒤 진행합니다.</p></details>
  <details><summary>현장 상태가 다르면 가격이 바뀌나요?</summary>
   <p>표시 가격은 ${esc(it.unit)} 기준입니다. 현장 상태 때문에 추가 작업이 필요하면 금액을 먼저 안내하고 승인받은 뒤에만 진행합니다.</p></details>
  <details><summary>결제는 언제 하나요?</summary>
   <p>요청 접수 후 견적 확인·승인 단계에서 결제합니다. 승인 없는 추가 비용은 없습니다.</p></details>
 </div>
 ${related.length?`<h2 class="sec-title detail-sec">같은 카테고리 다른 품목</h2>
 <div class="card" style="padding:6px 18px">${related.map(r=>`
  <a class="related-row" href="#/item/${r.id}"><img class="related-thumb" src="${ASSETS[ITEM_IMG[r.id]]}" alt="${esc(r.name)} 실사 사진"><span>${esc(r.name)}<small>${esc(r.unit)}</small></span>
  <b>${won(r.price)}<small>공급가</small></b><span class="chev">›</span></a>`).join("")}</div>`:""}
 <div class="ctarow detail-cta"><button class="fav" id="fav">♡<br>찜하기</button>
 <button class="btn" id="add">요청하기 &gt;</button></div>
 </div>`;
 document.getElementById("add").onclick=()=>{const c=cart();c.push(it.id);setCart(c);location.hash="#/request";};
 document.getElementById("fav").onclick=e=>{e.currentTarget.innerHTML="♥<br>찜했어요";};
}

const SYMPTOMS=["불이 안 켜져요","깜빡거려요","물이 새요","흔들려요","소음이 있어요","기타"];
function requestPage(){
 const items=cart().map(id=>ITEMS.find(i=>i.id===id)).filter(Boolean);
 let cat=items[0]?.cat||"전기·조명";
 let picked=items.map(i=>i.id);
 const days=[...Array(5)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()+i);return d;});
 const dayName=d=>["일","월","화","수","목","금","토"][d.getDay()];
 app.innerHTML=head("수리 요청하기","필요한 수리를 선택하고 편하게 맡기세요.")+`
 <form id="reqForm">
 <section class="step"><h2><span class="num">1</span>작업 종류 선택<span class="req">필수</span></h2>
  <div class="optgrid" id="catGrid">${CATEGORIES.map(c=>`
   <button type="button" class="opt ${c===cat?"on":""}" data-cat="${c}">${catImg(c,"catimg-sm")}${c}</button>`).join("")}</div>
  <div id="itemChips" style="margin-top:14px"></div></section>
 <section class="step"><h2><span class="num">2</span>증상 선택<span class="req">필수</span></h2>
  <p style="margin:0 0 12px;color:var(--muted)">해당하는 증상을 모두 선택해 주세요.</p>
  <div id="symChips">${SYMPTOMS.map(s=>`<button type="button" class="chip" data-sym="${s}">${s}</button>`).join("")}</div>
  <textarea id="desc" rows="4" required placeholder="증상을 자세히 적어주세요."></textarea></section>
 <section class="step"><h2><span class="num">3</span>수량<span class="req">필수</span></h2>
  <div class="stepper"><button type="button" id="minus">−</button><span id="qty">1 개</span>
  <button type="button" class="plus" id="plus">+</button></div>
  <h3 style="color:var(--navy)">사진 추가 * <span class="ex">필수</span>
   <span style="float:right" id="photoCount">0 / 3</span></h3>
  <div class="photos">${[1,2,3].map(n=>`<label>${ic("camera")}사진 추가<input type="file" accept="image/*" class="photo"></label>`).join("")}
   <label>${ic("camera")}사진 추가<input type="file" accept="image/*" class="photo"></label></div></section>
 <section class="step"><h2><span class="num">4</span>희망 날짜<span class="req">필수</span></h2>
  <div class="dates">${days.map((d,i)=>`
   <button type="button" class="datebtn ${i===0?"on":""}" data-date="${d.toISOString().slice(0,10)}">
   ${i===0?"오늘":i===1?"내일":dayName(d)}<br>${d.getDate()} ${dayName(d)}</button>`).join("")}</div></section>
 <section class="step"><h2><span class="num">5</span>주소 입력<span class="req">필수</span></h2>
  <input type="text" id="addr" required placeholder="주소를 검색해 주세요">
  <p style="color:var(--muted);margin:10px 0 0">📍 상세 주소는 팡맨 배정 후 안내해 드려요</p></section>
 <section class="step"><h2><span class="num">6</span>배정 방식<span class="req">선택</span></h2>
  <div class="optgrid">
   <button type="button" class="opt on" data-assign="빠른 매칭">${ic("user")}<span>빠른 매칭<small>가까운 팡맨 우선 배정</small></span></button>
   <a class="opt" href="#/pangman">${ic("user")}<span>팡맨 선택<small>원하는 팡맨 직접 선택</small></span></a>
  </div>
  <label style="display:block;margin-top:16px;font-weight:700;color:var(--navy)">방문 시간대
  <select id="surcharge" style="margin-top:8px">
   <option value="none">평일 주간</option>
   <option value="weekend">주말·공휴일 (+${won(SURCHARGE.weekend)})</option>
   <option value="night">야간 19시부터 (+${won(SURCHARGE.night)})</option>
   <option value="weekendNight">주말 야간 (+${won(SURCHARGE.weekendNight)})</option>
  </select></label>
  <label style="display:block;margin-top:14px;font-weight:700;color:var(--navy)">연락처
  <input type="tel" id="phone" required placeholder="연락 가능한 번호" style="margin-top:8px"></label></section>
 <div class="stickybar"><div class="amt"><small>예상 금액 (부가세 포함, 자재비 별도)</small>
  <b id="est">-</b></div>
  <button class="btn" type="submit">가격 확인하기 &gt;</button></div>
 <p style="color:var(--muted)">최종 금액은 현장 확인 후 안내해요. 이 화면은 개발 중인 요청 접수 화면입니다.</p>
 </form>`;
 let qty=1, date=days[0].toISOString().slice(0,10);
 const renderChips=()=>{
  document.getElementById("itemChips").innerHTML=ITEMS.filter(i=>i.cat===cat).map(it=>
   `<button type="button" class="chip ${picked.includes(it.id)?"on":""}" data-item="${it.id}">${esc(it.name)}</button>`).join("");
  document.querySelectorAll("[data-item]").forEach(b=>b.onclick=()=>{
   picked=picked.includes(b.dataset.item)?picked.filter(x=>x!==b.dataset.item):[...picked,b.dataset.item];
   renderChips();renderEst();});
 };
 const renderEst=()=>{
  const its=picked.map(id=>ITEMS.find(i=>i.id===id)).filter(Boolean);
  const supply=its.length?bundleLines(its).reduce((s,l)=>s+l.amount,0)+(SURCHARGE[document.getElementById("surcharge").value]||0):0;
  document.getElementById("est").textContent=its.length?won(vat(supply))+" 부터":"작업을 선택해 주세요";
 };
 document.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{
  cat=b.dataset.cat;
  document.querySelectorAll("[data-cat]").forEach(x=>x.classList.toggle("on",x===b));renderChips();});
 document.querySelectorAll("[data-sym]").forEach(b=>b.onclick=()=>b.classList.toggle("on"));
 document.querySelectorAll(".datebtn").forEach(b=>b.onclick=()=>{
  date=b.dataset.date;
  document.querySelectorAll(".datebtn").forEach(x=>x.classList.toggle("on",x===b));});
 document.getElementById("minus").onclick=()=>{qty=Math.max(1,qty-1);document.getElementById("qty").textContent=qty+" 개";};
 document.getElementById("plus").onclick=()=>{qty++;document.getElementById("qty").textContent=qty+" 개";};
 document.getElementById("surcharge").onchange=renderEst;
 document.querySelectorAll(".photo").forEach(inp=>inp.onchange=()=>{
  const n=[...document.querySelectorAll(".photo")].filter(x=>x.files.length).length;
  document.getElementById("photoCount").textContent=n+" / 3";});
 renderChips();renderEst();
 document.getElementById("reqForm").onsubmit=e=>{
  e.preventDefault();
  if(!picked.length){alert("작업을 먼저 선택해주세요.");return;}
  const photos=[...document.querySelectorAll(".photo")].filter(x=>x.files.length).length;
  if(photos<3){alert("사진을 3장 올려주세요.");return;}
  setCart(picked);
  sessionStorage.setItem("suripang-draft",JSON.stringify({
   desc:document.getElementById("desc").value,date,addr:document.getElementById("addr").value,
   phone:document.getElementById("phone").value,surcharge:document.getElementById("surcharge").value,qty}));
  location.hash="#/checkout";};
}

function checkout(){
 const items=cart().map(id=>ITEMS.find(i=>i.id===id)).filter(Boolean);
 const draft=JSON.parse(sessionStorage.getItem("suripang-draft")||"{}");
 if(!items.length){app.innerHTML='<div class="empty">담긴 작업이 없습니다.<br><a class="btn" href="#/prices" style="margin-top:14px">가격표 보기</a></div>';return;}
 const lines=bundleLines(items);
 const sur=SURCHARGE[draft.surcharge]||0;
 const supply=lines.reduce((s,l)=>s+l.amount,0)+sur;
 const total=vat(supply);
 app.innerHTML=head("최종 확인·결제","요청하신 수리 내용을 확인해 주세요.",false)+`
 <div class="card"><b style="color:var(--navy);font-size:20px">${esc(items[0].cat)}${items.length>1?` 외 ${items.length-1}건`:""}</b>
  ${items.length>1?' <span class="ex">묶음수리</span>':""}
  <p style="margin:10px 0 0">희망 방문 ${esc(draft.date||"-")}<br>${esc(draft.addr||"")}<br>
  ${items.map(i=>esc(i.name)).join(" · ")}</p></div>
 <h2 class="sec-title" style="font-size:24px">품목별 금액 <small style="color:var(--muted)">(공급가, 출장비 포함)</small></h2>
 <div class="card"><table>
  ${lines.map(l=>`<tr><td>${esc(l.name)}<br><small style="color:var(--muted)">${esc(l.unit)} · ${esc(l.cat)}${l.order>1?" · 같은 방문 추가 (출장비 중복 없음)":""}</small></td><td>${won(l.amount)}</td></tr>`).join("")}
  <tr><td>할증<br><small style="color:var(--muted)">야간·주말·공휴일 해당 시</small></td><td>${won(sur)}</td></tr>
  <tr><td>공급가 합계</td><td>${won(supply)}</td></tr>
  <tr><td>부가세</td><td>${won(total-supply)}</td></tr>
 </table></div>
 <div class="totalbar"><b>총 결제 금액<br><small>부가세 포함 · 자재비 별도</small></b>
  <span class="amt">${won(total)}</span></div>
 <p style="color:var(--muted)">ⓘ 최종 금액은 작업 전 팡맨과 확인 후 확정됩니다. 추가 작업은 승인 후 진행합니다.</p>
 <h2 class="sec-title" style="font-size:24px">요청 내용 확인</h2>
 <div class="card"><table class="detail-table">
  <tr><td>작업</td><td>${items.map(i=>esc(i.name)+" ("+esc(i.unit)+")").join("<br>")}</td></tr>
  <tr><td>희망 방문일</td><td>${esc(draft.date||"-")}</td></tr>
  <tr><td>주소</td><td>${esc(draft.addr||"-")}</td></tr>
  ${draft.desc?`<tr><td>증상 설명</td><td>${esc(draft.desc)}</td></tr>`:""}
  <tr><td>자재비</td><td>별도 (현장 안내·승인 후 청구)</td></tr>
 </table></div>
 <h2 class="sec-title" style="font-size:24px">진행 순서</h2>
 <div class="card"><ol class="steps-list">
  <li>요청 접수 후 알맞은 팡맨을 배정합니다</li>
  <li>견적을 확인하고 승인하면 결제가 진행됩니다</li>
  <li>팡맨이 방문해 작업하고, 추가 작업은 승인 후에만 진행합니다</li>
  <li>작업 전후 사진으로 결과를 확인합니다</li></ol></div>
 <h2 class="sec-title" style="font-size:24px">취소·A/S 안내</h2>
 <div class="card"><ul class="scope" style="margin:0;padding-left:20px">
  <li>팡맨 출발 전 취소는 전액 환불됩니다. 출발 후 도착 전 취소 16,500원, 도착 후 취소·노쇼 22,000원(부가세 포함)이 기준입니다.</li>
  <li>A/S는 일반 6개월, 누수·실리콘·고정 관련은 12개월이며 원래 시공한 팡맨이 먼저 책임집니다. 접수는 문의 게시판 A/S 문의로 남겨주세요.</li></ul></div>
 <h2 class="sec-title" style="font-size:24px">약관 동의</h2>
 <div class="card">
  <label class="agree"><input type="checkbox" id="agreeAll"> <b>전체 동의</b></label>
  <label class="agree"><input type="checkbox" class="agree"> 수리 서비스 이용약관 <a href="#/policy" style="margin-left:auto;text-decoration:underline">보기</a></label>
  <label class="agree"><input type="checkbox" class="agree"> 개인정보 수집·이용 동의 <a href="#/policy" style="margin-left:auto;text-decoration:underline">보기</a></label>
  <label class="agree"><input type="checkbox" class="agree"> 결제 진행 및 환불 정책 동의 <a href="#/policy" style="margin-left:auto;text-decoration:underline">보기</a></label>
 </div>
 <h2 class="sec-title" style="font-size:24px">결제 수단</h2>
 <div class="paygrid">
  <button type="button" class="pay on">신용카드<small>카드 결제</small></button>
  <button type="button" class="pay">카카오페이<small>간편결제</small></button>
  <button type="button" class="pay">네이버페이<small>간편결제</small></button>
 </div>
 <div class="stickybar"><button class="btn" id="payBtn">${won(total)} 결제하기 &gt;</button></div>
 <p style="text-align:center;color:var(--muted)">가격 투명 &nbsp;|&nbsp; 승인 후 진행 &nbsp;|&nbsp; 작업 전·후 사진</p>`;
 document.querySelectorAll(".pay").forEach(b=>b.onclick=()=>{
  document.querySelectorAll(".pay").forEach(x=>x.classList.toggle("on",x===b));});
 document.getElementById("agreeAll").onchange=e=>{
  document.querySelectorAll(".agree").forEach(c=>c.checked=e.target.checked);};
 document.getElementById("payBtn").onclick=()=>{
  if(![...document.querySelectorAll(".agree")].every(c=>c.checked)){alert("약관에 동의해 주세요.");return;}
  const list=requests();
  const no="R-"+new Date().toISOString().slice(2,10).replaceAll("-","")+"-"+String(list.length+1).padStart(3,"0");
  list.unshift({no,items:cart(),desc:draft.desc||"",date:draft.date||"",addr:draft.addr||"",
   total,status:"배정 대기",done:false});
  localStorage.setItem("suripang-requests",JSON.stringify(list));setCart([]);
  app.innerHTML=`<div class="empty" style="padding:60px 22px">
   <h1 style="color:var(--navy)">요청이 접수됐어요</h1>
   <p>요청번호 ${no}<br>알맞은 팡맨을 찾고 있어요. 팡맨이 정해지면 이 화면에서 알려 드려요.<br>
   실제 결제는 PG 연결 후 견적 확인·승인 단계에서 진행됩니다.</p>
   <a class="btn" href="#/requests">내 요청 보기</a></div>`;};
}

function pangman(){
 app.innerHTML=head("팡맨 선택 요청","원하는 팡맨을 골라 요청하세요<br>경력, 지역, 가능한 작업을 확인하고 선택할 수 있어요.")+`
 <div class="empty"><img src="${ASSETS.char2}" alt="팡맨 캐릭터" style="height:140px;mix-blend-mode:multiply">
 <h2 style="color:var(--navy)">배정 가능한 팡맨을 확인 중이에요</h2>
 <p>실제 팡맨 정보가 등록되면 이곳에서 선택할 수 있습니다.<br>
 지금은 빠른 매칭으로 요청하시면 가까운 팡맨이 배정됩니다.</p>
 <a class="btn" href="#/request">빠른 매칭으로 요청하기</a></div>
 <div class="noticebar">${ic("shield")}<div><b>마음에 드는 팡맨이 없나요?</b>
 <p>검색으로 요청하면 가까운 팡맨이 직접 연락드려요.</p></div>
 <a href="#/search/" style="margin-left:auto;font-weight:800;color:var(--navy)">검색으로 요청 &gt;</a></div>`;
}

function myRequests(tab){
 const list=requests().filter(r=>tab==="done"?r.done:!r.done);
 app.innerHTML=head("내 요청","요청하신 수리 내역을 확인하고 관리하세요.",false)+`
 <div class="tabs">
  <button class="${tab!=="done"?"on":""}" onclick="location.hash='#/requests'">진행중</button>
  <button class="${tab==="done"?"on":""}" onclick="location.hash='#/requests/done'">완료</button></div>
 ${list.length?list.map(r=>`<article class="reqcard">
   <span class="status">${esc(r.status)}</span>
   <b style="color:var(--navy);font-size:19px;margin-left:8px">${r.items.map(id=>esc((ITEMS.find(i=>i.id===id)||{}).name||id)).join(", ")}</b>
   <p style="color:var(--muted);margin:10px 0">요청번호 ${esc(r.no)} · 희망일 ${esc(r.date||"-")}${r.addr?" · "+esc(r.addr):""}</p>
   <p style="margin:0">예상 금액 <b style="color:var(--navy);font-size:20px">${r.total?won(r.total):"-"}</b>
   <a class="btn ghost" href="#/inquiry" style="float:right;padding:9px 18px">문의하기</a></p>
   <p style="clear:both;color:var(--muted);margin:14px 0 0">팡맨 배정 중입니다. 곧 연락드릴게요 &gt;</p></article>`).join("")
  :`<div class="empty">${tab==="done"?"완료된 요청이 없습니다.":"진행 중인 요청이 없습니다."}<br>
    <a class="btn" href="#/prices" style="margin-top:14px">가격부터 보고 맡기세요</a></div>`}`;
}

function inquiry(){
 app.innerHTML=head("수리팡 고객지원","궁금한 점이 있으신가요?<br>게시판으로 남겨주세요.")+`
 <div class="optgrid" style="margin-top:20px">
  <button class="opt" data-kind="기타 문의">${ic("clip")}<span>기타 문의<small>게시판으로 문의해 주세요</small></span><span class="chev">›</span></button>
  <button class="opt" data-kind="A/S 문의">${ic("wrench")}<span>A/S 문의<small>작업 후 문제 접수</small></span><span class="chev">›</span></button>
 </div>
 <form id="inqForm" class="card" style="margin-top:16px">
  <label style="font-weight:800;color:var(--navy)">문의 종류
  <select id="kind" style="margin:8px 0 14px"><option>기타 문의</option><option>A/S 문의</option></select></label>
  <input type="text" id="title" required placeholder="제목" style="margin-bottom:12px">
  <textarea id="body" rows="5" required placeholder="내용을 적어주세요."></textarea>
  <button class="btn" style="margin-top:14px;width:100%">문의 남기기</button></form>
 <div id="inqList"></div>
 <h2 class="sec-title" style="font-size:26px">자주 묻는 질문</h2>
 <div class="faq">
  <details open><summary>수리 비용은 어떻게 정해지나요?</summary>
   <p>작업 전 사전 안내된 견적 기준으로 진행되며, 추가 비용이 발생하면 사전에 꼭 확인을 받고 진행합니다.</p></details>
  <details><summary>예약은 어떻게 변경하거나 취소하나요?</summary>
   <p>팡맨 출발 전 취소는 전액 환불됩니다. 출발 후·도착 후 취소 기준은 이용 안내를 확인해 주세요.</p></details>
  <details><summary>팡맨이 방문하는 데 얼마나 걸리나요?</summary>
   <p>지역과 일정에 따라 달라지며, 배정 후 희망 날짜를 기준으로 안내드립니다.</p></details>
  <details><summary>작업 후 A/S는 어떻게 받나요?</summary>
   <p>게시판 A/S 문의로 접수해 주세요. 원래 시공한 팡맨이 먼저 책임지고 처리합니다.</p></details>
  <details><summary>결제는 언제, 어떻게 하나요?</summary>
   <p>견적 확인·승인 단계에서 결제합니다. 추가 작업은 승인 후 진행합니다.</p></details>
 </div>
 <h2 class="sec-title" style="font-size:26px">취소·환불 안내</h2>
 <div class="card">
  <p>팡맨 <b>출발 전</b> 취소 시 전액 환불됩니다.</p>
  <p>출발 후 도착 전 취소 ${won(16500)}, 도착 후 노쇼·현장 단순 취소 ${won(22000)} 기준이 적용될 수 있습니다.</p>
  <p style="color:var(--muted)">자세한 취소·환불 규정은 이용 안내에서 확인하실 수 있습니다.</p></div>`;
 document.querySelectorAll("[data-kind]").forEach(b=>b.onclick=()=>{
  document.getElementById("kind").value=b.dataset.kind;
  document.getElementById("title").focus();});
 const render=()=>{const list=store("suripang-inquiries",[]);
  document.getElementById("inqList").innerHTML=list.map(x=>
   `<div class="reqcard"><b style="color:var(--navy)">[${esc(x.kind)}] ${esc(x.title)}</b><p>${esc(x.body)}</p></div>`).join("");};
 render();
 document.getElementById("inqForm").onsubmit=e=>{e.preventDefault();
  const list=store("suripang-inquiries",[]);
  list.unshift({kind:document.getElementById("kind").value,
   title:document.getElementById("title").value,body:document.getElementById("body").value});
  localStorage.setItem("suripang-inquiries",JSON.stringify(list));e.target.reset();render();};
}

function myPage(){
 const n=requests().length;
 app.innerHTML=head("내 정보","내 정보를 한눈에 관리하세요.",false)+`
 <div class="card" style="display:flex;align-items:center;gap:18px">
  <img src="${ASSETS.char2}" alt="팡맨 캐릭터" style="height:84px;mix-blend-mode:multiply">
  <div><b style="font-size:24px;color:var(--navy)">로그인이 필요해요</b>
  <p style="margin:4px 0 0;color:var(--muted)">로그인 기능은 서버 연결 후 제공됩니다.</p></div>
  <a class="btn ghost" href="#/inquiry" style="margin-left:auto">문의하기 &gt;</a></div>
 <div class="card" style="display:grid;grid-template-columns:1fr 1fr;text-align:center;margin-top:16px">
  <div>${ic("clip")} 내 요청<br><b style="font-size:26px;color:var(--navy)">${n}건</b></div>
  <div>${ic("shield")} 작업 완료<br><b style="font-size:26px;color:var(--navy)">${requests().filter(r=>r.done).length}건</b></div></div>
 <div class="card" style="margin-top:16px">
  ${[["pin","주소 관리","등록된 주소를 확인하고 관리해요","#/my"],
     ["card","결제수단","등록된 카드와 계좌를 관리해요","#/my"],
     ["bell","알림 설정","공지·진행 알림 수신 여부를 설정해요","#/my"],
     ["store","회사소개","수리팡은 이런 회사입니다","#/company"],
     ["doc","이용 안내","가격·취소·A/S 기준을 안내해요","#/policy"],
     ["doc","이용약관","수리팡 이용에 대한 약관","#/policy"],
     ["lock","개인정보 처리방침","개인정보 수집·이용·보관 안내","#/policy"],
     ["store","사업자 정보확인","사업자 등록정보를 확인해요","#/company"]]
   .map(m=>`<a class="menurow" href="${m[3]}"><span class="circle">${ic(m[0])}</span>
    <span><b>${m[1]}</b><span>${m[2]}</span></span><span class="chev">›</span></a>`).join("")}
 </div>
 <section class="navybanner"><img src="${ASSETS.char2}" alt="팡맨 캐릭터">
  <div><h2>궁금한 점이 있으신가요?</h2><p>게시판으로 문의해 주세요. 평일 09:00 - 18:00</p></div>
  <a class="btn" href="#/inquiry" style="margin-left:auto">문의하기 →</a></section>`;
}

function company(){
 app.innerHTML=head("회사소개","수리에서 시작해 사람과 이웃을 살피는 생활서비스 회사")+`
 <div class="video"><h2 style="margin:0 0 8px">수리팡</h2>
 <p style="margin:0">일상의 문제를 더 나은 방법으로 해결한다.<br>회사소개 영상은 이곳에 배치합니다.</p></div>
 <h2 class="sec-title">수리팡은 이런 회사입니다</h2>
 <p style="line-height:1.7;font-size:17px">집 안 작은 수리를 가격부터 보고 맡길 수 있게 합니다.
 정해진 가격과 투명한 승인 절차로 고객과 팡맨 모두에게 공정한 구조를 만듭니다.</p>
 <h2 class="sec-title">우리가 지키는 세 가지</h2>
 <section class="trust">
  <div class="card"><div class="badge navy"><span class="wonmark" aria-hidden="true">₩</span></div><b>가격 사전안내</b><p>맡기기 전에 품목별 가격을 먼저 안내합니다.</p></div>
  <div class="card"><div class="badge orange">${ic("checkTrust")}</div><b>승인 후 진행</b><p>추가 작업은 먼저 알리고 승인 뒤에만 진행합니다.</p></div>
  <div class="card"><div class="badge">${ic("cameraTrust")}</div><b>작업 전후 사진</b><p>작업 결과를 사진으로 확인할 수 있습니다.</p></div>
 </section>
 <h2 class="sec-title">공정 · 정직 · 살핌</h2>
 <p style="line-height:1.7;font-size:17px">수리에서 생활지원과 돌봄까지, 이웃의 일상을 살피는 방향으로 나아갑니다.</p>
 <h2 class="sec-title">가격부터 보고 맡기세요</h2>
 <p style="line-height:1.7;font-size:17px">전기·조명, 수도·배관, 문·잠금장치, 벽·바닥·마감, 주방·생활, 설치·기타까지
 품목별 가격을 먼저 확인하고 맡길 수 있습니다. 같은 방문에서 여러 작업을 맡기면 출장비는 한 번만 듭니다.</p>
 <p><a class="btn" href="#/prices">가격표 보기</a></p>
 <h2 class="sec-title">사업자 정보</h2>
 <div class="card"><p style="line-height:1.9;margin:0">상호 수리팡 · 대표자 김경남<br>
 사업자등록번호 112-24-14220<br>이메일 suripang2027@gmail.com · suripang.com</p></div>`;
}
function policy(){
 app.innerHTML=head("이용 안내","가격·취소·A/S 기준을 안내합니다.",false)+`
 <div class="card" style="margin-top:18px"><h2 style="color:var(--navy)">가격 안내</h2>
 <p>표시 가격은 공급가이며 부가세·자재비는 별도입니다. 출장비는 같은 방문에서 한 번만 듭니다.
 추가 작업은 금액을 먼저 안내하고 승인받은 뒤 진행합니다.</p></div>
 <div class="card" style="margin-top:14px"><h2 style="color:var(--navy)">취소 안내</h2>
 <p>팡맨 출발 전 취소는 전액 환불됩니다. 출발 후 도착 전 ${won(16500)},
 도착 후 노쇼·현장 단순 취소·작업 불가 ${won(22000)} 기준이 적용될 수 있습니다.</p></div>
 <div class="card" style="margin-top:14px"><h2 style="color:var(--navy)">A/S 안내</h2>
 <p>작업 하자는 원래 시공한 팡맨이 먼저 책임지고, 필요하면 다른 팡맨이 처리합니다.
 자세한 기준은 확정 약관을 따릅니다.</p></div>`;
}

function route(){
 const h=location.hash.replace(/^#\//,"");const [page,arg]=h.split("/");
 const dec=arg?decodeURIComponent(arg):"";
 if(!page)home();
 else if(page==="prices")prices(dec);
 else if(page==="search")searchPage(dec);
 else if(page==="item")itemDetail(dec);
 else if(page==="request")requestPage();
 else if(page==="checkout")checkout();
 else if(page==="pangman")pangman();
 else if(page==="requests")myRequests(dec);
 else if(page==="inquiry")inquiry();
 else if(page==="company")company();
 else if(page==="policy")policy();
 else if(page==="my")myPage();
 else home();
 const navMap={"":"home",requests:"requests",inquiry:"inquiry",my:"my"};
 document.querySelectorAll(".bottomnav a").forEach(a=>
  a.classList.toggle("on",a.dataset.nav===(navMap[page]||"home")));
 window.scrollTo(0,0);
}
addEventListener("hashchange",route);route();
