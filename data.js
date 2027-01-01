// 수리팡 품목 데이터 — 2026-12-30 가격 조정 반영 (공급가, 부가세·자재비 별도)
// grade는 내부 계산용이며 고객 화면에 등급·할인율을 표시하지 않는다.
const CATEGORIES = ["전기·조명","수도·배관","문·잠금장치","벽·바닥·마감","주방·생활","설치·기타"];
const ITEMS = [
 {id:"bulb",cat:"전기·조명",name:"전구 교체",unit:"1개 기준",price:45000,grade:"simple",desc:"기존 전구 철거, 신규 전구 설치와 점등 확인. 자재비 별도"},
 {id:"living-light",cat:"전기·조명",name:"거실등 교체",unit:"1개 기준",price:70000,grade:"general",desc:"기존 등기구 철거, 신규 설치와 점등 확인. 자재비 별도"},
 {id:"room-light",cat:"전기·조명",name:"방등 교체",unit:"1개 기준",price:50000,grade:"general",desc:"기존 등기구 철거, 신규 설치와 점등 확인. 자재비 별도"},
 {id:"kitchen-light",cat:"전기·조명",name:"주방등 교체",unit:"1개 기준",price:50000,grade:"general",desc:"기존 등기구 철거, 신규 설치와 점등 확인. 자재비 별도"},
 {id:"sensor-light",cat:"전기·조명",name:"센서등 교체",unit:"1개 기준",price:45000,grade:"simple",desc:"기존 센서등 철거, 신규 설치와 작동 확인. 자재비 별도"},
 {id:"downlight",cat:"전기·조명",name:"다운라이트 교체",unit:"2개 기준",price:45000,grade:"simple",desc:"다운라이트 2개 교체와 점등 확인. 자재비 별도"},
 {id:"switch",cat:"전기·조명",name:"스위치 교체",unit:"개당",price:45000,grade:"simple",desc:"기존 스위치 철거, 신규 설치와 작동 확인. 자재비 별도"},
 {id:"outlet",cat:"전기·조명",name:"콘센트 교체",unit:"개당",price:45000,grade:"simple",desc:"기존 콘센트 철거, 신규 설치와 작동 확인. 자재비 별도"},
 {id:"entrance-light",cat:"전기·조명",name:"현관등 교체",unit:"1개 기준",price:45000,grade:"simple",desc:"기존 현관등 철거, 신규 설치와 점등 확인. 자재비 별도"},
 {id:"toilet",cat:"수도·배관",name:"양변기 교체",unit:"1대 기준",price:110000,grade:"hard",desc:"단수 후 기존 양변기 철거, 신규 설치, 누수·작동 확인. 자재비 별도"},
 {id:"basin",cat:"수도·배관",name:"세면대 교체",unit:"1대 기준",price:90000,grade:"hard",desc:"단수 후 기존 세면대 철거, 신규 설치, 누수·작동 확인. 자재비 별도"},
 {id:"shower-head-hose",cat:"수도·배관",name:"샤워기 헤드+호스 교체",unit:"1세트 기준",price:45000,grade:"simple",desc:"헤드와 호스를 함께 교체하고 누수 확인. 자재비 별도"},
 {id:"shower-faucet",cat:"수도·배관",name:"샤워 수전 교체",unit:"1개 기준",price:60000,grade:"general",desc:"단수 후 기존 수전 철거, 신규 설치, 누수·작동 확인. 자재비 별도"},
 {id:"basin-faucet",cat:"수도·배관",name:"세면대 수전 교체",unit:"1개 기준",price:60000,grade:"general",desc:"단수 후 기존 수전 철거, 신규 설치, 누수·작동 확인. 자재비 별도"},
 {id:"bidet",cat:"수도·배관",name:"비데 설치",unit:"1대 기준",price:75000,grade:"general",desc:"비데 설치와 작동 확인. 자재비 별도"},
 {id:"door-handle",cat:"문·잠금장치",name:"방문 손잡이 교체",unit:"1개 기준",price:45000,grade:"simple",desc:"기존 손잡이 철거, 신규 설치와 여닫힘 확인. 자재비 별도"},
 {id:"door-leaf",cat:"문·잠금장치",name:"문짝 교체",unit:"1짝 기준",price:100000,grade:"hard",desc:"기존 문짝 철거, 신규 문짝 설치와 여닫힘 확인. 자재비 별도"},
 {id:"bath-door",cat:"문·잠금장치",name:"욕실문 교체",unit:"1짝 기준",price:70000,grade:"general",desc:"기존 욕실문 철거, 신규 설치와 여닫힘 확인. 자재비 별도"},
 {id:"door-closer",cat:"문·잠금장치",name:"도어클로저 교체",unit:"1개 기준",price:60000,grade:"general",desc:"기존 도어클로저 철거, 신규 설치와 닫힘 속도 확인. 자재비 별도"},
 {id:"door-packing",cat:"문·잠금장치",name:"현관문 고무패킹 교체",unit:"1식 기준",price:45000,grade:"simple",desc:"기존 패킹 제거, 신규 패킹 시공과 밀착 확인. 자재비 별도"},
 {id:"hinge",cat:"문·잠금장치",name:"경첩 조정",unit:"1곳 기준",price:45000,grade:"simple",desc:"문 경첩 조정과 여닫힘 확인"},
 {id:"wall-hole",cat:"벽·바닥·마감",name:"벽체 구멍메움 (퍼티)",unit:"1곳 기준",price:45000,grade:"simple",desc:"퍼티로 구멍을 메우고 마감 확인. 도배·도장은 별도 안내"},
 {id:"ceiling-repair",cat:"벽·바닥·마감",name:"천장 부분보수 (퍼티)",unit:"1곳 기준",price:45000,grade:"simple",desc:"퍼티로 부분보수하고 마감 확인. 도배·도장은 별도 안내"},
 {id:"silicone",cat:"벽·바닥·마감",name:"실리콘 제거 및 시공",unit:"1곳 기준",price:45000,grade:"simple",desc:"기존 실리콘 제거, 표면 정리, 재시공과 마감 확인. 자재비 별도"},
 {id:"floor-silicone",cat:"벽·바닥·마감",name:"바닥 실리콘 교체",unit:"1식 기준",price:78000,grade:"general",desc:"기존 실리콘 제거, 재시공과 마감 확인. 자재비 별도"},
 {id:"sink-faucet",cat:"주방·생활",name:"싱크대 수전 교체",unit:"1개 기준",price:55000,grade:"general",desc:"단수 후 기존 수전 철거, 신규 설치, 급수 연결과 누수 테스트. 자재비 별도"},
 {id:"hood",cat:"주방·생활",name:"주방 후드 교체",unit:"1대 기준",price:70000,grade:"general",desc:"기존 후드 철거, 신규 설치와 작동 확인. 자재비 별도"},
 {id:"drawer-rail",cat:"주방·생활",name:"서랍레일 교체",unit:"1조 기준",price:65000,grade:"general",desc:"기존 레일 철거, 신규 설치와 여닫힘 확인. 자재비 별도"},
 {id:"tv-bracket",cat:"설치·기타",name:"벽걸이TV 브라켓 설치",unit:"1대 기준",price:65000,grade:"general",desc:"브라켓 고정과 TV 거치 확인. 자재비 별도"},
 {id:"safety-handle",cat:"설치·기타",name:"안전손잡이 설치·교체",unit:"1개 기준",price:65000,grade:"general",desc:"안전손잡이 고정과 흔들림 확인. 자재비 별도"},
 {id:"drying-rack",cat:"설치·기타",name:"빨래건조대 설치",unit:"1대 기준",price:65000,grade:"general",desc:"건조대 설치와 작동 확인. 자재비 별도"},
 {id:"anti-tip",cat:"설치·기타",name:"가구전도방지 설치",unit:"1곳 기준",price:45000,grade:"simple",desc:"전도방지 장치 고정과 확인. 자재비 별도"},
 {id:"smoke-detector",cat:"설치·기타",name:"단독경보형 감지기 설치",unit:"1개 기준",price:45000,grade:"simple",desc:"감지기 설치와 작동 확인. 자재비 별도"}
];
const TRAVEL_FEE = 15000;
const DISCOUNT = {simple:0.10, general:0.07, hard:0.05}; // 내부 계산용, 화면 비공개
const SURCHARGE = {none:0, weekend:10000, night:20000, weekendNight:30000};
function bundleLines(items){
  const sorted=[...items].sort((a,b)=>b.price-a.price);
  return sorted.map((it,i)=>{
    let amount;
    if(i===0) amount=it.price;
    else if(i===1) amount=it.price-TRAVEL_FEE;
    else amount=Math.round((it.price-TRAVEL_FEE)*(1-DISCOUNT[it.grade]));
    return {...it, amount, order:i+1};
  });
}
const won = n => n.toLocaleString("ko-KR")+"원";
