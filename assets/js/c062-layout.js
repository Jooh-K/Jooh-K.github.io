/* C062W: 대표 사례 제목 렌더러. PRJ-04만 승인된 2줄 구성, 나머지는 기존 출력 그대로. */
function careerFeatureTitleHTML(id, c) {
  if (id === 'PRJ-04') {
    return '<span class="career-title-line">광고주와 협의해</span><span class="career-title-line">퍼널에 중간 단계를 적용했습니다</span>';
  }
  return esc(c.title);
}
