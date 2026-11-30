/* C065 phrase wrapping helper: local text formatter only (no network, no storage). */
var CAREER_PHRASES = (function () {
  var list = [
    "약 2주", "약 3일", "약 한 달", "약 일주일", "약 9개 경쟁사", "약 15개국",
    "10+년 경력의", "55+ 법인", "55+ 글로벌 법인", "3개 고객군", "주요 10여 개국",
    "중간 단계(evoke)", "중간 단계", "고려 단계", "영상 조회수", "연간 미디어 전략", "태블릿 신제품",
    "경쟁 태블릿", "프리미엄 이미지", "사용 경험", "CRM 콘텐츠", "기본 포함 S펜",
    "아버지의 날", "한 달", "실무 기준 추정", "실무 기준 추정", "브랜드 지표", "전환 흐름",
    "주요 경쟁사 2곳", "전환 동기", "투자 데이터", "SQL 일부 자동화",
    "실무 기준 추정",
    "AI 모델 개발", "AI 보고 도구", "마케팅 기획자", "디지털 마케터", "PCA 보고서"
  ];
  var seen = {}, out = [];
  for (var i = 0; i < list.length; i++) if (!seen[list[i]] && list[i].length <= 12) { seen[list[i]] = 1; out.push(list[i]); }
  out.sort(function (a, b) { return b.length - a.length; });
  return out;
})();
var CAREER_PHRASE_RE = new RegExp(CAREER_PHRASES.map(function (p) { return p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|"), "g");

function careerEscText(s) {
  return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
}

/* C066 모바일(600px 이하) 첫 화면 부제 전용 짧은 어구 목록 */
var CAREER_HERO_MOBILE_PHRASES = [
  "중간 단계(evoke)", "중간 단계", "고려 단계", "영상 조회수", "약 2주", "약 3일", "약 한 달",
  "약 일주일", "10+년 경력의", "55+ 법인", "3개 고객군", "약 15개국", "한 달",
  "태블릿 신제품", "경쟁 태블릿", "프리미엄 이미지", "마케팅 기획자"
].slice().sort(function (a, b) { return b.length - a.length; });
var CAREER_HERO_MOBILE_RE = new RegExp(CAREER_HERO_MOBILE_PHRASES.map(function (p) { return p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|"), "g");
function careerIsNarrow() {
  return typeof matchMedia === "function" && matchMedia("(max-width: 600px)").matches;
}

/* 문자열 → 이스케이프된 HTML, 승인 어구만 nowrap span으로 감쌈 (원문 글자 그대로) */
function careerPhraseHTML(text, context) {
  var s = String(text == null ? "" : text), html = "", last = 0, m;
  var re = (context === "hero" && careerIsNarrow()) ? CAREER_HERO_MOBILE_RE : CAREER_PHRASE_RE;
  re.lastIndex = 0;
  while ((m = re.exec(s))) {
    html += careerEscText(s.slice(last, m.index)) + '<span class="career-phrase">' + careerEscText(m[0]) + "</span>";
    last = m.index + m[0].length;
  }
  return html + careerEscText(s.slice(last));
}

var CAREER_SKIP = "svg,script,style,textarea,input,select,option,button,noscript,.career-phrase";
function careerWrapTextNodes(root) {
  var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), nodes = [], n;
  while ((n = walker.nextNode())) {
    var pe = n.parentElement;
    if (!pe || pe.closest(CAREER_SKIP)) continue;
    CAREER_PHRASE_RE.lastIndex = 0;
    if (CAREER_PHRASE_RE.test(n.nodeValue)) nodes.push(n);
  }
  nodes.forEach(function (node) {
    var pe = node.parentElement;
    /* 요소 전체가 한 어구면 새 span을 넣지 않고 그 요소에 클래스만 추가 (기존 "부모 span" 스타일 선택자에 걸려 크기가 바뀌는 것 방지) */
    if (pe && pe.childNodes.length === 1 && CAREER_PHRASES.indexOf(node.nodeValue) >= 0 && !/^(BODY|HTML)$/.test(pe.tagName)) {
      pe.classList.add("career-phrase"); return;
    }
    var s = node.nodeValue, frag = document.createDocumentFragment(), last = 0, m;
    CAREER_PHRASE_RE.lastIndex = 0;
    while ((m = CAREER_PHRASE_RE.exec(s))) {
      if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
      var sp = document.createElement("span"); sp.className = "career-phrase"; sp.textContent = m[0];
      frag.appendChild(sp); last = m.index + m[0].length;
    }
    if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
    /* 부모가 flex/grid면 글자 조각이 각각 별도 항목이 되지 않게 기존 익명 항목과 같은 하나의 묶음으로 유지 */
    var disp = getComputedStyle(node.parentNode).display || "";
    if (/flex|grid/.test(disp)) { var box = document.createElement("span"); box.appendChild(frag); frag = box; }
    node.parentNode.replaceChild(frag, node);
  });
}

/* 루트별 단일 관찰자: 도식 설명 재렌더 시 재적용, 자체 처리 중에는 관찰 해제 */
var careerObservers = typeof WeakMap === "function" ? new WeakMap() : null;
function careerWrapPhrases(root) {
  if (!root || !root.nodeType) return;
  var obs = careerObservers && careerObservers.get(root);
  if (obs) obs.disconnect();
  careerWrapTextNodes(root);
  if (!careerObservers || typeof MutationObserver !== "function") return;
  if (!obs) {
    obs = new MutationObserver(function () {
      obs.disconnect();
      careerWrapTextNodes(root);
      obs.takeRecords();
      obs.observe(root, { childList: true, subtree: true, characterData: true });
    });
    careerObservers.set(root, obs);
  }
  obs.observe(root, { childList: true, subtree: true, characterData: true });
}

/* 제목 줄 그룹만 조정: 어절과 순서는 그대로, 공백 위치만 바꿈 */
var CAREER_TITLE_GROUPS = {
  all: {
    brand: ["고객이 왜", "사는지 찾아서", "메시지로 옮깁니다."],
    ax: ["반복되는 분석과 보고를", "AI와 함께 자동화합니다."]
  },
  narrow: {
    all: ["광고를 직접", "집행해 본 사람이", "데이터를 읽습니다."],
    data: ["흩어진 자료를", "같은 기준으로 맞춰", "판단의 근거로", "만듭니다."],
    brand: ["고객이 왜", "사는지 찾아서", "메시지로 옮깁니다."],
    performance: ["모든 조합을", "보이게 만들고", "되는 곳에", "예산을 옮겼습니다."],
    ax: ["반복되는", "분석과 보고를", "AI와 함께", "자동화합니다."]
  }
};
function careerTitleLines(id, lines) {
  var narrow = careerIsNarrow();
  var top = typeof document !== "undefined" && document.getElementById("top");
  if (top) { if (narrow) top.setAttribute("data-mobile-lens", id); else if (top.hasAttribute("data-mobile-lens")) top.removeAttribute("data-mobile-lens"); } /* 표시용: 모바일 AX 간격 연결만 */
  var src = (lines || []).join(" ").split(/\s+/).filter(Boolean).join(" ");
  var pick = (narrow && CAREER_TITLE_GROUPS.narrow[id]) || CAREER_TITLE_GROUPS.all[id];
  if (pick && pick.join(" ") === src) return pick.slice();
  return lines;
}

/* 600/601px 경계 전환 시 현재 관점의 첫 화면만 다시 적용 (초기화 전에는 호출하지 않음) */
(function () {
  if (typeof matchMedia !== "function") return;
  var mq = matchMedia("(max-width: 600px)");
  var onChange = function () {
    try {
      if (typeof state === "object" && state && state.lens && typeof setHero === "function") setHero(state.lens, true);
    } catch (e) {}
  };
  if (mq.addEventListener) mq.addEventListener("change", onChange);
  else if (mq.addListener) mq.addListener(onChange);
})();
