const app=document.getElementById("app");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const cart=()=>JSON.parse(localStorage.getItem("suripang-cart")||"[]");
const setCart=v=>localStorage.setItem("suripang-cart",JSON.stringify(v));
const requests=()=>JSON.parse(localStorage.getItem("suripang-requests")||"[]");

function itemCard(it){
  return `<a class="item" href="#/item/${it.id}"><div><h3>${esc(it.name)}</h3><p>${esc(it.unit)} · ${esc(it.cat)}</p></div>
  <div class="price"><b>${won(it.price)}</b><span>부가세 포함 ${won(Math.round(it.price*1.1))}</span><span class="detail-link">상세·가격 보기 &gt;</span></div></a>`;
}
function home(){
  app.innerHTML=`
  <section class="hero"><div class="eyebrow">일상의 문제를 더 나은 방법으로 해결한다.</div>
  <h1>가격부터 보고<br>맡기세요.</h1><p>작은 생활수리를 정해진 가격과 투명한 승인 절차로 안내합니다.</p>
  <form class="searchrow" id="searchForm"><input id="q" placeholder="어떤 수리가 필요하세요? 예: 전구 교체" aria-label="품목 검색">
  <button class="btn" type="submit">검색</button><a class="btn secondary" href="#/prices">가격표 정찰제</a></form></section>
  <section class="grid">${CATEGORIES.map(c=>`<a class="card catcard" href="#/prices/${encodeURIComponent(c)}">${c}<span>품목·가격 보기</span></a>`).join("")}</section>
  <section class="bundle"><h2>묶음수리, <span class="accent">출장비는 한 번만!</span></h2>
  <p>같은 방문에서 작업을 추가하면 두 번째부터 출장비가 중복되지 않고, 세 번째부터는 추가 금액이 더 낮아집니다.</p>
  <a class="btn" href="#/prices">묶어서 가격 확인하기</a></section>
  <h2>수리팡이 지키는 세 가지</h2>
  <section class="trust">
    <div class="card"><b>가격 사전안내</b><p>맡기기 전에 품목별 가격을 먼저 안내합니다.</p></div>
    <div class="card"><b>승인 후 진행</b><p>추가 작업은 먼저 알리고 승인 뒤에만 진행합니다.</p></div>
    <div class="card"><b>작업 전후 사진</b><p>작업 결과를 사진으로 확인할 수 있습니다.</p></div>
  </section>
  <section class="card"><h2>수리에서 시작해 사람과 이웃을 살피는 생활서비스 회사</h2>
  <p>공정 · 정직 · 살핌</p><a class="btn ghost" href="#/company">회사소개 보기</a></section>`;
  document.getElementById("searchForm").onsubmit=e=>{e.preventDefault();location.hash="#/search/"+encodeURIComponent(document.getElementById("q").value.trim());};
}
function prices(cat){
  const list=cat?ITEMS.filter(i=>i.cat===cat):ITEMS;
  app.innerHTML=`<h1>${cat?esc(cat):"가격표"}</h1>
  <p class="notice">표시 가격은 공급가이며 부가세·자재비는 별도입니다. 출장비 ${won(TRAVEL_FEE)}이 포함되어 있어요.</p>
  <div class="chips"><a class="chip ${!cat?"on":""}" href="#/prices">전체</a>${CATEGORIES.map(c=>`<a class="chip ${c===cat?"on":""}" href="#/prices/${encodeURIComponent(c)}">${c}</a>`).join("")}</div>
  ${list.map(itemCard).join("")||"<p>해당 품목이 없습니다.</p>"}
  ${cart().length?`<p><a class="btn" href="#/request">선택한 ${cart().length}건 가격 확인 후 요청하기</a></p>`:""}`;
}
function search(q){
  const list=ITEMS.filter(i=>(i.name+i.cat).includes(q));
  app.innerHTML=`<h1>“${esc(q)}” 검색 결과</h1>${list.map(itemCard).join("")||"<p>검색 결과가 없습니다. 문의 게시판으로 남겨주세요.</p>"}`;
}
function itemDetail(id){
  const it=ITEMS.find(i=>i.id===id); if(!it){app.innerHTML="<p>품목을 찾을 수 없습니다.</p>";return;}
  app.innerHTML=`<p><a href="#/prices/${encodeURIComponent(it.cat)}">← ${esc(it.cat)}</a></p>
  <h1>${esc(it.name)}</h1><p>${esc(it.unit)}</p>
  <div class="summary"><table>
  <tr><td>공급가 (출장비 포함)</td><td>${won(it.price)}</td></tr>
  <tr><td>부가세 포함</td><td>${won(Math.round(it.price*1.1))}</td></tr>
  <tr><td>자재비</td><td>별도 (작업 전 안내·승인)</td></tr></table></div>
  <h2>포함 범위</h2><p>${esc(it.desc)}</p>
  <p class="notice">포함 범위를 넘는 작업은 작업 전에 금액을 안내하고 승인받은 뒤 진행합니다.</p>
  <p><button class="btn" id="add">이 작업 담기</button> <a class="btn ghost" href="#/prices">다른 작업도 보기</a></p>`;
  document.getElementById("add").onclick=()=>{const c=cart();c.push(it.id);setCart(c);location.hash="#/request";};
}
function summaryHtml(surchargeKey){
  const items=cart().map(id=>ITEMS.find(i=>i.id===id)).filter(Boolean);
  if(!items.length) return "<p>담긴 작업이 없습니다. 가격표에서 품목을 선택해주세요.</p>";
  const lines=bundleLines(items);
  const supply=lines.reduce((s,l)=>s+l.amount,0)+(SURCHARGE[surchargeKey]||0);
  const vat=Math.round(supply*0.1);
  return `<div class="summary"><table>
  ${lines.map(l=>`<tr><td>${esc(l.name)}${l.order>1?" (같은 방문 추가)":""}</td><td>${won(l.amount)}</td></tr>`).join("")}
  ${SURCHARGE[surchargeKey]?`<tr><td>방문 할증</td><td>${won(SURCHARGE[surchargeKey])}</td></tr>`:""}
  <tr><td>공급가 합계</td><td>${won(supply)}</td></tr>
  <tr><td>부가세</td><td>${won(vat)}</td></tr>
  <tr><td>예상 결제금액 (자재비 별도)</td><td>${won(supply+vat)}</td></tr></table></div>`;
}
function requestPage(){
  app.innerHTML=`<h1>수리 요청하기</h1><div id="sum">${summaryHtml("none")}</div>
  <form id="reqForm">
  <label>방문 시간대</label><select id="surcharge">
    <option value="none">평일 주간</option><option value="weekend">주말·공휴일 (+${won(SURCHARGE.weekend)})</option>
    <option value="night">야간 19시부터 (+${won(SURCHARGE.night)})</option>
    <option value="weekendNight">주말 야간 (+${won(SURCHARGE.weekendNight)})</option></select>
  <label>사진 3장 (필수)</label><input type="file" id="photos" accept="image/*" multiple required>
  <label>증상·요청 내용 (필수)</label><textarea id="desc" rows="5" required placeholder="어디가 어떻게 불편한지 자세히 적어주세요."></textarea>
  <label>희망 날짜</label><input type="date" id="date" required>
  <label>연락처</label><input id="phone" inputmode="tel" required placeholder="연락 가능한 번호">
  <p><button class="btn" type="submit">가격 확인하기</button></p>
  <p class="notice">이 화면은 개발 중인 요청 접수 화면입니다. 실제 결제·배정은 서버 연결 후 진행됩니다.</p></form>`;
  const sel=document.getElementById("surcharge");
  sel.onchange=()=>document.getElementById("sum").innerHTML=summaryHtml(sel.value);
  document.getElementById("reqForm").onsubmit=e=>{
    e.preventDefault();
    const photos=document.getElementById("photos").files;
    if(photos.length<3){alert("사진을 3장 올려주세요.");return;}
    if(!cart().length){alert("가격표에서 작업을 먼저 선택해주세요.");return;}
    const list=requests();
    const no="R-"+new Date().toISOString().slice(2,10).replaceAll("-","")+"-"+String(list.length+1).padStart(3,"0");
    list.push({no,items:cart(),desc:document.getElementById("desc").value,date:document.getElementById("date").value,status:"요청 접수 (개발 화면)"});
    localStorage.setItem("suripang-requests",JSON.stringify(list)); setCart([]);
    app.innerHTML=`<h1>요청이 접수됐어요</h1><p>요청번호 ${no}</p><p>알맞은 팡맨을 찾고 있어요. 팡맨이 정해지면 이 화면에서 알려 드려요.</p><a class="btn" href="#/requests">내 요청 보기</a>`;
  };
}
function myRequests(){
  const list=requests();
  app.innerHTML=`<h1>내 요청</h1>${list.length?list.map(r=>`<div class="card"><b>${esc(r.no)}</b><p>${r.items.map(id=>esc((ITEMS.find(i=>i.id===id)||{}).name||id)).join(", ")}</p><p>${esc(r.date)} · ${esc(r.status)}</p></div>`).join(""):"<p>아직 요청이 없습니다.</p>"}`;
}
function inquiry(){
  app.innerHTML=`<h1>수리팡 고객지원</h1><p>궁금한 점이 있으신가요? 게시판으로 남겨주세요.</p>
  <form id="inqForm"><label>문의 종류</label><select id="kind"><option>기타 문의</option><option>A/S 문의</option></select>
  <label>제목</label><input id="title" required><label>내용</label><textarea id="body" rows="6" required></textarea>
  <p><button class="btn">문의 남기기</button></p></form><div id="inqList"></div>`;
  const render=()=>{const list=JSON.parse(localStorage.getItem("suripang-inquiries")||"[]");
    document.getElementById("inqList").innerHTML=list.map(x=>`<div class="card"><b>[${esc(x.kind)}] ${esc(x.title)}</b><p>${esc(x.body)}</p></div>`).join("");};
  render();
  document.getElementById("inqForm").onsubmit=e=>{e.preventDefault();
    const list=JSON.parse(localStorage.getItem("suripang-inquiries")||"[]");
    list.unshift({kind:document.getElementById("kind").value,title:document.getElementById("title").value,body:document.getElementById("body").value});
    localStorage.setItem("suripang-inquiries",JSON.stringify(list));e.target.reset();render();};
}
function company(){
  app.innerHTML=`<h1>회사소개</h1>
  <div class="video"><div><h2>수리팡</h2><p>일상의 문제를 더 나은 방법으로 해결한다.</p><p>회사소개 영상은 이곳에 배치합니다.</p></div></div>
  <h2>수리팡은 이런 회사입니다</h2>
  <p>수리에서 시작해 사람과 이웃을 살피는 생활서비스 회사입니다. 집 안 작은 수리를 가격부터 보고 맡길 수 있게 합니다.</p>
  <h2>우리가 지키는 세 가지</h2>
  <section class="trust"><div class="card"><b>가격 사전안내</b><p>맡기기 전에 품목별 가격을 먼저 안내합니다.</p></div>
  <div class="card"><b>승인 후 진행</b><p>추가 작업은 먼저 알리고 승인 뒤에만 진행합니다.</p></div>
  <div class="card"><b>작업 전후 사진</b><p>작업 결과를 사진으로 확인할 수 있습니다.</p></div></section>
  <h2>공정 · 정직 · 살핌</h2>
  <p>수리에서 생활지원과 돌봄까지, 이웃의 일상을 살피는 방향으로 나아갑니다.</p>
  <p><a class="btn" href="#/prices">가격부터 보고 맡기세요</a></p>`;
}
function policy(){
  app.innerHTML=`<h1>이용 안내</h1>
  <div class="card"><h2>가격 안내</h2><p>표시 가격은 공급가이며 부가세·자재비는 별도입니다. 출장비는 같은 방문에서 한 번만 듭니다.</p></div>
  <div class="card"><h2>취소 안내</h2><p>팡맨 출발 전 취소는 전액 환불됩니다. 출발 후·도착 후 취소 기준은 확정 약관에 따라 안내합니다.</p></div>
  <div class="card"><h2>A/S 안내</h2><p>작업 하자는 원래 시공한 팡맨이 먼저 책임지고, 필요하면 다른 팡맨이 처리합니다. 자세한 기준은 확정 약관을 따릅니다.</p></div>`;
}
function myPage(){
  app.innerHTML=`<h1>내 정보</h1><div class="grid">
  <a class="card catcard" href="#/requests">내 요청<span>진행 상황 확인</span></a>
  <a class="card catcard" href="#/inquiry">문의<span>기타 문의 · A/S 문의</span></a></div>
  <p class="notice">로그인 기능은 서버 연결 후 제공됩니다.</p>`;
}
function route(){
  const h=location.hash.replace(/^#\//,""); const [page,arg]=h.split("/");
  const dec=arg?decodeURIComponent(arg):"";
  if(page===""||page===undefined) home();
  else if(page==="prices") prices(dec);
  else if(page==="search") search(dec);
  else if(page==="item") itemDetail(dec);
  else if(page==="request") requestPage();
  else if(page==="requests") myRequests();
  else if(page==="inquiry") inquiry();
  else if(page==="company") company();
  else if(page==="policy") policy();
  else if(page==="my") myPage();
  else home();
  document.querySelectorAll(".bottomnav a").forEach(a=>a.classList.toggle("on",
    (page===""&&a.dataset.nav==="home")||a.dataset.nav===page));
  window.scrollTo(0,0);
}
addEventListener("hashchange",route); route();
