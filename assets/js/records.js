/* 14개 경험 기록 */
const RECORDS = [
  {
    "id": "PRJ-01",
    "title": "글로벌 캠페인 사후 분석(PCA) 표준화",
    "company": "제일기획",
    "period": "2022–⁠2026",
    "context": "Samsung Electronics MX",
    "phase": "분석 표준화",
    "caps": [
      "CAP-01",
      "CAP-02"
    ],
    "lens": [
      "data",
      "strategy"
    ],
    "roleScope": [
      "공통 분류와 PCA 템플릿 설계 및 배포",
      "55+ 법인의 채널·플랫폼명·게재지면·광고 유형·타깃 등을 공통 기준으로 직접 재분류",
      "지표 일괄 재계산",
      "재분류 구조와 규칙을 설계하고 동료와 협업해 일부 자동화",
      "본사 보고와 법인 워크숍으로 결과 공유"
    ],
    "dataEnv": [
      "글로벌 캠페인 분류 데이터",
      "채널, 플랫폼명, 게재지면(placement), 광고 유형(Ad Type), 타깃 및 성과지표"
    ],
    "outputs": [
      "PCA 공통 템플릿",
      "분류 체계와 입력 가이드",
      "데이터 검증 기준"
    ],
    "evidence": [
      "55+ 법인 자료 직접 재분류와 공통 계산식 기반 지표 재계산",
      "주요 10여 개국 보고서 작성 약 한 달 → 약 일주일(실무 기준 추정)"
    ],
    "related": [
      "PRJ-02",
      "PRJ-03",
      "PRJ-04"
    ],
    "searchContext": "법인별 제출 자료의 분류 기준 차이. 55+ 법인의 채널, 플랫폼명, 게재지면(placement), 광고 유형(Ad Type), 타깃 등을 직접 공통 기준으로 재분류하고 지표 재계산. 합산 실적의 공통 상위 단위 정렬과 비교 가능한 범위 분석. 본사 보고·법인 워크숍, 주요 10여 개국 보고 기간 약 한 달→약 일주일(실무 기준 추정).",
    "stories": [
      {
        "title": "서로 다른 법인 자료를 공통 기준으로 직접 재분류했습니다",
        "parts": [
          [
            "상황",
            "법인별 제출 자료는 채널, 플랫폼명, 게재지면(placement), 광고 유형(Ad Type), 타깃 등의 분류 기준이 달랐습니다. 이 차이는 특정 채널에 한정되지 않았고, 이미 합산된 실적은 집계 단위도 달랐습니다."
          ],
          [
            "판단과 행동",
            "55개 이상 법인의 자료를 공통 기준으로 직접 재분류하고 지표를 재계산했습니다. 합산 실적은 공통 상위 단위로 맞췄고 차이가 남으면 비교 가능한 범위까지만 분석했습니다. PPT·엑셀·PDF를 대조해 수치는 엑셀 원자료로 검증했습니다. 재분류 구조와 규칙은 직접 설계하고 동료와 협업해 SQL로 일부 자동화했습니다."
          ],
          [
            "바뀐 것",
            "국가, 제품, 캠페인을 같은 기준으로 비교해 본사 보고와 법인 워크숍으로 공유했습니다. AI가 정리한 개요와 개별 파일 값을 대조하며 보고서를 작성했고, 주요 10여 개국 보고서 작성 기간은 약 한 달에서 약 일주일로 줄었습니다(실무 기준 추정)."
          ]
        ]
      }
    ]
  },
  {
    "id": "PRJ-02",
    "title": "글로벌 마케팅 데이터 거버넌스",
    "company": "제일기획",
    "period": "2025",
    "context": "Samsung Electronics / Global Governance",
    "phase": "거버넌스",
    "caps": [
      "CAP-01",
      "CAP-02",
      "CAP-04"
    ],
    "lens": [
      "data",
      "strategy",
      "ax"
    ],
    "roleScope": [
      "투자와 성과 분석 구조 기획",
      "KPI와 데이터 정합성 검증 기준 체계화",
      "투자 데이터 정의와 검증을 위한 삼성전자, 제일기획, 개발사 간 협업"
    ],
    "dataEnv": [
      "글로벌 법인과 사업부 투자 데이터",
      "성과 데이터",
      "본사 통합 분석 구조"
    ],
    "outputs": [
      "데이터 흐름과 거버넌스 구조",
      "KPI와 검증 기준",
      "본사가 같은 기준으로 확인하는 투자 현황 구조"
    ],
    "evidence": [
      "본사, 글로벌 법인, 사업부 단위 거버넌스"
    ],
    "related": [
      "PRJ-01",
      "PRJ-03",
      "PRJ-04"
    ],
    "searchContext": "법인과 사업부별 투자 데이터의 기준이 달라 본사의 통합 비교가 어려웠음. 취합, 표준화, DB화와 분석 흐름을 정의하고 KPI와 데이터 정합성 검증 기준을 설계. 삼성전자, 제일기획, 개발사와 투자 데이터 정의 및 검증을 협업해 본사가 법인 투자 현황을 같은 기준으로 볼 수 있게 정리."
  },
  {
    "id": "PRJ-03",
    "title": "법인 투자 데이터 취합과 보고 체계 전환",
    "company": "제일기획",
    "period": "2023–⁠2026",
    "context": "Dashboard → Superset → AI/HTML",
    "phase": "분석 환경",
    "caps": [
      "CAP-01",
      "CAP-04"
    ],
    "lens": [
      "data",
      "ax"
    ],
    "roleScope": [
      "대시보드 요구사항, 데이터 구조, 화면 구성 기획",
      "간단한 SQL과 Superset 직접 활용",
      "복잡한 추출은 조건과 로직을 정의해 데이터 담당자와 협업",
      "생성형 AI 기반 HTML 보고 자동화로 확장"
    ],
    "dataEnv": [
      "Samsung Electronics BigQuery",
      "Apache Superset",
      "개발사 협업 대시보드",
      "생성형 AI 기반 HTML 보고 자동화"
    ],
    "outputs": [
      "대시보드 요구사항과 화면 구조",
      "간단한 Superset 대시보드",
      "DB 입력형 HTML 분석 보고서"
    ],
    "evidence": [
      "법인 투자 데이터 취합에 약 2주 걸리던 작업을 약 3일로 단축(실무 기준 추정)"
    ],
    "related": [
      "PRJ-02",
      "PRJ-06"
    ],
    "searchContext": "법인별 엑셀을 수작업으로 취합하던 업무를 개발사와 협업한 대시보드로 전환. 요구사항, 데이터 구조, 화면 구성, 검증 기준 기획. 법인이 입력한 값에 내부 투자 데이터와 광고주 내부 산출값을 반영해 최종 값 보정. 투자 데이터 취합 약 2주 → 약 3일(실무 기준 추정). BigQuery 조회·추출, Superset 간단 대시보드 활용. 복잡한 추출은 조건과 로직을 설계해 데이터 담당자와 협업. 이후 AI/AX 자동화 확장.",
    "stories": [
      {
        "title": "엑셀을 받아 손으로 맞추던 취합을 대시보드로",
        "parts": [
          [
            "상황",
            "법인에서 엑셀을 받아 수작업으로 완성 데이터를 만드는 데 약 2주가 걸렸습니다."
          ],
          [
            "행동",
            "개발사와 협업해 대시보드의 요구사항, 데이터 구조, 화면 구성, 검증 기준을 기획했습니다."
          ],
          [
            "바뀐 것",
            "지금은 법인이 대시보드에 데이터를 올리고, 내부 투자 데이터와 광고주 내부 산출값으로 최종 값을 보정해 약 3일이면 완성 데이터가 나옵니다(실무 기준 추정)."
          ]
        ]
      }
    ]
  },
  {
    "id": "PRJ-04",
    "title": "연간 미디어 전략과 시장⁠·⁠경쟁사 분석",
    "company": "제일기획",
    "period": "2023–⁠2026",
    "context": "Samsung Electronics MX / Annual Strategy",
    "phase": "전략",
    "caps": [
      "CAP-01",
      "CAP-02"
    ],
    "lens": [
      "strategy",
      "brand"
    ],
    "roleScope": [
      "법인과 시장별 투자, 캠페인 데이터 분석",
      "경쟁사와 시장 리서치 통합",
      "채널 포트폴리오와 미디어 믹스 방향 제안"
    ],
    "dataEnv": [
      "미디어 투자",
      "캠페인 성과",
      "Starcom DB(2022 경쟁사 분석)",
      "Pathmatics(2026 경쟁사 분석)",
      "글로벌과 현지 시장 리서치"
    ],
    "outputs": [
      "연간 투자와 미디어 전략",
      "시장별 채널 포트폴리오 방향",
      "미디어 믹스 제안과 분석 과제"
    ],
    "evidence": [
      "2023–⁠2026 연간 미디어 전략 제안 및 퍼널 중간 단계 적용",
      "중간 단계 핵심 지표: 광고주와 협의한 영상 조회수",
      "광고주 임원 보고와 법인 합동 워크숍에 활용",
      "2026년 주요 경쟁사 2곳 포함 약 9개 경쟁사, 약 15개국 비교 및 대응 투자 제안"
    ],
    "related": [
      "PRJ-01",
      "PRJ-02",
      "PRJ-07"
    ],
    "searchContext": "연간 미디어 전략 시장·경쟁사 분석. 브랜드, 매출, 미디어 교차 분석에서 브랜드 지표는 올랐지만 전환으로 이어지는 흐름은 관찰하기 어려웠음. 광고주와 협의해 퍼널에 중간 단계(evoke)를 실제 적용하고 영상 조회수를 핵심 지표로 결정. 광고주 임원 보고와 법인 합동 워크숍 활용. 2022 Starcom DB와2026 Pathmatics 분석은별도. 2026년 주요 경쟁사 2곳 포함 약 9개 경쟁사, 약 15개국, 럭셔리·자동차·글로벌소비재선도브랜드비교. SOV 우위와대응투자는제안범위. 영상 중심 캠페인에서 클릭 없는 시청도 관심 신호로 판단. 인지와 고려 사이 중간 단계 실제 적용.",
    "stories": [
      {
        "title": "브랜드 지표 관찰을 퍼널 중간 단계 적용으로 연결했습니다",
        "parts": [
          [
            "상황",
            "인지 중심 집행에서 브랜드 지표는 올랐지만 전환으로 이어지는 흐름은 관찰하기 어려웠습니다."
          ],
          [
            "판단과 행동",
            "영상 중심 캠페인에서는 클릭하지 않아도 영상을 보는 행동이 관심 신호라고 판단했습니다. 광고주와 협의해 인지와 고려 사이에 중간 단계를 실제 적용하고 영상 조회수를 핵심 지표로 정했습니다. 전환에 대한 인과 효과는 따로 분석하지 않았습니다."
          ],
          [
            "활용",
            "연간 미디어 전략에 실제 적용했으며 광고주 임원 보고와 법인 합동 워크숍에 활용했습니다."
          ]
        ]
      },
      {
        "title": "경쟁사 집중 투자 시기에 맞춘 대응 투자를 제안했습니다",
        "parts": [
          [
            "범위",
            "2022년에는 Starcom DB로 경쟁사 미디어 투자와 활동을 분석했습니다. 2026년에는 Pathmatics로 주요 경쟁사 2곳을 포함한 약 9개 경쟁사, 약 15개국을 비교하고, 럭셔리, 자동차와 글로벌 소비재 선도 브랜드의 집행 방식도 확인했습니다."
          ],
          [
            "판단과 행동",
            "2026년 분석에서 채널 구성과 제품별 투자 집중 시기를 파악해 채널 비중 조정의 SOV 우위 방안과 경쟁사 집중 시기에 맞춘 대응 투자를 제안했습니다."
          ]
        ]
      }
    ]
  },
  {
    "id": "PRJ-05",
    "title": "글로벌 미디어 오딧",
    "company": "제일기획",
    "period": "2023",
    "context": "Samsung Electronics GMO",
    "phase": "검증",
    "caps": [
      "CAP-01",
      "CAP-02",
      "CAP-03"
    ],
    "lens": [
      "data",
      "strategy"
    ],
    "roleScope": [
      "오딧 범위, 일정, 체크리스트 기획",
      "TV와 디지털 운영 현황 검토",
      "성과 데이터 정합성 점검",
      "법인별 이슈와 개선 과제 구조화"
    ],
    "dataEnv": [
      "TV 캠페인",
      "디지털 캠페인",
      "운영과 성과 데이터"
    ],
    "outputs": [
      "오딧 범위와 체크리스트",
      "이슈 구조화",
      "개선 과제"
    ],
    "evidence": [
      "2023 글로벌 법인 미디어 오딧"
    ],
    "related": [
      "PRJ-01",
      "PRJ-02"
    ],
    "searchContext": "글로벌 법인별 TV, Digital 캠페인 운영 방식과 성과 관리 기준 차이로 공통 이슈와 개선 우선순위를 파악하기 어려웠음. Audit Scope와 Checklist를 정의하고 Timeline, Execution, Performance를 단계별로 검토해 Issue와 Improvement Action을 연결. Audit 일정, 체크리스트를 기획하고 운영 현황과 성과 데이터 정합성을 검토해 법인별 이슈와 개선 과제를 구조화. 법인별 운영 이슈를 동일한 프레임으로 확인하고 HQ와 법인이 공유할 실행 개선 과제를 정리. Audit Scope / 일정 / Checklist 기획 TV 및 Digital 운영 현황 검토 성과 데이터 정합성 점검 법인별 이슈와 개선 과제 구조화 TV Campaign Digital Campaign 운영 및 성과 데이터 Audit Scope / Checklist Issue 구조화 Improvement Action 2023 글로벌 법인 Media Audit"
  },
  {
    "id": "PRJ-06",
    "title": "AI/AX 기반 마케팅 분석 및 보고 자동화",
    "company": "제일기획",
    "period": "2025–⁠2026",
    "context": "Samsung Gauss / Claude / HTML Automation",
    "phase": "AX 자동화",
    "caps": [
      "CAP-01",
      "CAP-04"
    ],
    "lens": [
      "data",
      "ax"
    ],
    "roleScope": [
      "Samsung Gauss 분석 시나리오, 테스트와 QA, 답변 검증",
      "Claude를 활용한 DB 입력형 HTML 보고 자동화 도구 구축과 고도화",
      "분석 로직, 시각화, 검증 절차 설계",
      "실제 업무 적용 반복 검증"
    ],
    "dataEnv": [
      "Samsung Gauss",
      "Claude",
      "자사 데이터",
      "경쟁사 데이터",
      "법인 업로드 데이터",
      "Pathmatics DB"
    ],
    "outputs": [
      "분석 시나리오와 QA 구조",
      "DB 입력형 HTML 분석 보고 도구",
      "투자와 경쟁사 분석 자동화"
    ],
    "evidence": [
      "경쟁사 분석 장표 작성 약 2주 → 약 3일, 뉴스레터 당일 발송(실무 기준 추정)",
      "투자와 경쟁사 분석 자동화 구현",
      "정기 보고 자동화 전환 진행 중",
      "캠페인 분석은 향후 확장 범위"
    ],
    "related": [
      "PRJ-03",
      "PRJ-04"
    ],
    "searchContext": "생성형 AI 활용 DB 입력형 HTML 분석·보고 도구 구현 및 고도화. Samsung Gauss 분석 시나리오와 Test/QA·답변 검증. 투자와 경쟁사 분석 자동화 구현, 정기 보고 전환 진행 중, 캠페인 분석은 향후 확장 범위. 경쟁사 분석 장표 작성 약 2주 → 약 3일 및 뉴스레터 당일 발송(실무 기준 추정). PCA 보고 단축은 PRJ-01의 별도 보고 업무."
  },
  {
    "id": "PRJ-07",
    "title": "연간 전략 내 브랜드⁠·⁠매출⁠·⁠미디어 교차 분석",
    "company": "제일기획",
    "period": "2023–⁠2026 연간 전략 중",
    "context": "Annual Strategy Analysis Module",
    "phase": "전략 분석",
    "caps": [
      "CAP-01",
      "CAP-02"
    ],
    "lens": [
      "strategy",
      "brand",
      "data"
    ],
    "roleScope": [
      "데이터 정합성 점검",
      "공통 분석 단위와 지표 연결 구조 설계",
      "교차 분석과 결과 보고"
    ],
    "dataEnv": [
      "미디어 투자 데이터",
      "브랜드 지표",
      "매출 성과"
    ],
    "outputs": [
      "브랜드⁠·⁠매출⁠·⁠미디어 교차 분석",
      "연간 미디어 전략의 퍼널 중간 단계 적용에 활용"
    ],
    "evidence": [
      "연간 미디어 전략 안의 교차 분석 모듈",
      "퍼널 중간 단계 적용과 영상 조회수 핵심 지표 결정에 활용"
    ],
    "related": [
      "PRJ-04"
    ],
    "searchContext": "연간 미디어 전략 내 브랜드·매출·미디어 교차 분석 모듈. 서로다른데이터를정제·검증해공통분석단위로맞춤. 인지중심구성에서브랜드지표는올랐지만전환으로이어지는흐름은관찰되지않아광고주협의후퍼널에중간단계를적용하고영상조회수를핵심지표로결정. 독립상시프로젝트로확대하지않음."
  },
  {
    "id": "PRJ-08",
    "title": "태블릿 신제품 오디언스와 메시지 전략",
    "company": "제일기획",
    "period": "2026.06–⁠2026.10",
    "context": "Audience / Content / CRM Strategy",
    "phase": "오디언스 전략",
    "caps": [
      "CAP-01",
      "CAP-02"
    ],
    "lens": [
      "brand",
      "strategy"
    ],
    "roleScope": [
      "구매 전 고객군별 전환 동기 분석과 메시지 방향 제안",
      "구매 후 온보딩 메시지 방향 광고주 협의",
      "제작사 제안·제작 시안을 광고주·팀원과 함께 검수하고 수정 의견 전달"
    ],
    "dataEnv": [
      "기기 전환",
      "연계 구매율(Attach Rate)",
      "앱 사용",
      "관심사",
      "경쟁사 유입과 이탈",
      "CRM 이메일 자산"
    ],
    "outputs": [
      "고객군과 CRM 단계별 전략",
      "사용 경험 중심 메시지의 실제 CRM 콘텐츠 반영",
      "고객군 기반 출시 가이드"
    ],
    "evidence": [
      "사용 경험 중심 메시지가 실제 CRM 콘텐츠에 반영",
      "제작사 카피·시각물에 대한 공동 검수와 수정 의견 전달"
    ],
    "related": [],
    "searchContext": "태블릿 신제품 고객군별 전환 동기 분석. 프리미엄 이미지 약화 우려에 따라 사용 경험 중심 메시지를 제안해 실제 CRM 콘텐츠 반영. 구매 후 온보딩 방향은 광고주 협의. 구매 전후 제작사가 카피·시각물을 제안·제작하고 본인은 광고주·팀원과 공동 검수, 제작사 수정 의견 전달. CRM 플랫폼 직접 운영이나 카피 직접 작성 아님.",
    "stories": [
      {
        "title": "전환 요인을 분석하고 메시지에 담을 내용을 정했습니다",
        "parts": [
          [
            "상황",
            "기존 사용자와 신규 수요층에서는 디스플레이와 S펜의 개선이 주요 소구점으로 보였습니다. 경쟁사 태블릿에서 자사 제품으로 바꾼 고객의 자료에서는 상대적으로 낮은 가격이 전환 요인으로 나타났습니다."
          ],
          [
            "판단과 행동",
            "경쟁사 태블릿 사용자에게 제안할 메시지에서는 프리미엄 이미지를 고려해 가격을 뺐습니다. DeX와 기본 포함 S펜을 어떻게 활용할 수 있는지 보여 주는 방향을 제안했습니다."
          ],
          [
            "반영",
            "제안한 사용 경험 중심 메시지는 실제 CRM 콘텐츠에 반영됐습니다. 구매 후 온보딩 메시지 방향은 광고주와 협의했습니다. 구매 전후 모두 실제 카피와 시각물은 제작사가 제안·제작했고, 광고주·팀원과 함께 방향과 결과물을 검수해 제작사에 수정 의견을 전달했습니다."
          ]
        ]
      }
    ]
  },
  {
    "id": "PRJ-09",
    "title": "Gillette 퍼포먼스 마케팅",
    "company": "나스미디어",
    "period": "2020.05–⁠2022.02",
    "context": "P&G Korea / Gillette",
    "phase": "퍼포먼스",
    "caps": [
      "CAP-02",
      "CAP-03"
    ],
    "lens": [
      "performance",
      "brand",
      "media"
    ],
    "roleScope": [
      "디지털 캠페인 기획과 운영",
      "미디어 플래닝, 바잉, 운영",
      "Campaign Manager Tag 기반 전환 분석",
      "타깃, 크리에이티브 반응, 예산 최적화"
    ],
    "dataEnv": [
      "Google Analytics",
      "Campaign Manager Tag",
      "오디언스와 크리에이티브 반응",
      "미디어, 예산, 구매 전환"
    ],
    "outputs": [
      "풀퍼널 미디어 전략",
      "캠페인 운영과 성과 분석",
      "지속 최적화와 리포팅"
    ],
    "evidence": [
      "2021.02 Gillette 온라인 최고 매출 달성에 기여",
      "성과 평가를 바탕으로 P&G 홈케어 연간 캠페인 추가 수주"
    ],
    "related": [],
    "searchContext": "Gillette(질레트) 캠페인에서 매체, 타깃, 소재, 카피의 분류 기준과 태깅 절차를 정교화해 측정 URL을 생성. 조합별 구매 전환을 비교하고 전환이 좋은 조합으로 예산 비중을 옮겨 운영 최적화. 2021.02 Gillette 온라인 최고 매출 달성에 기여하고 P&G 홈케어 연간 캠페인 추가 수주로 연결. 아버지의 날 타깃 조정은 별도 캠페인의 개선 사례. 미디어 기획, 바잉, 운영과 성과 분석, Google Analytics 및 Campaign Manager 활용. 파일럿의 조합별 구매 전환 비교 결과는 광고주에게 공유하고 예산 배분을 제안. 운영 변경에 필요한 매체 협조와 결과 공유 대상은 구분.",
    "stories": [
      {
        "title": "조합별 성과가 보이도록 분류와 측정 체계를 설계했습니다",
        "parts": [
          [
            "방식",
            "파일럿부터 매체·타깃·소재·카피 조합별 측정 구조를 직접 설계했습니다. 분류 기준을 정교화하고 태깅 절차를 구축해 측정 URL을 생성했습니다. 파일럿에서 조합별 구매 전환을 비교했습니다. 결과를 광고주에게 공유하고, 전환이 높은 조합에 예산을 더 배분하자고 제안했습니다."
          ],
          [
            "운영",
            "전환이 가장 좋은 조합에 예산 비중을 높여 가며 최적화했습니다. 온라인 최고 매출을 달성한 시기에도 이 방식으로 운영해 전환과 매출이 점진적으로 늘었습니다."
          ]
        ]
      },
      {
        "title": "구매 전환을 보고 남성 타깃 비중을 높였습니다",
        "parts": [
          [
            "상황",
            "2021년 아버지의 날 캠페인에서는 선물을 사는 여성을 중심으로 타깃이 구성돼 있었습니다."
          ],
          [
            "판단과 행동",
            "실제 구매 전환은 남성 타깃에서 훨씬 높게 나타났습니다. 여성 타깃 비중을 줄이고 남성 타깃 비중을 높였습니다."
          ],
          [
            "바뀐 것",
            "구매 전환이 개선됐습니다."
          ]
        ]
      }
    ]
  },
  {
    "id": "ENG-N01",
    "title": "P&G 홈케어, Downy와 Febreze",
    "company": "나스미디어",
    "period": "2021–⁠2022.02",
    "context": "P&G Homecare / Downy / Febreze",
    "phase": "디지털 캠페인 실행",
    "caps": [
      "CAP-01",
      "CAP-02",
      "CAP-03"
    ],
    "lens": [
      "data",
      "strategy",
      "brand",
      "performance"
    ],
    "roleScope": [
      "디지털 캠페인 전반 제안",
      "미디어 플래닝과 바잉",
      "캠페인 운영",
      "분석, 최적화, 보고"
    ],
    "dataEnv": [
      "Google Ads, DV360, YouTube, SNS",
      "MOAT, Nielsen DAR",
      "이커머스와 라이브커머스",
      "네이버 크로스미디어 브랜드 검색"
    ],
    "outputs": [
      "미디어 믹스와 캠페인 제안",
      "타깃과 매체 운영, 최적화 방향",
      "성과 분석과 리포팅"
    ],
    "evidence": [
      "약 월 1~5억원 규모",
      "Gillette 성과 개선 평가 이후 홈케어 연간 캠페인 추가 수주"
    ],
    "related": [
      "PRJ-09"
    ],
    "searchContext": "P&G Homecare Downy Febreze 다우니 페브리즈 media planning buying operation analysis optimization reporting campaign proposal 디지털 캠페인 전반 제안 Media Planning / Buying Campaign Operation Analysis / Optimization / Reporting Google Ads / DV360 / YouTube / SNS MOAT / Nielsen DAR E-commerce / Live Commerce Naver Cross-media Brand Search Media Mix / Campaign Proposal 타깃 및 매체 운영 / 최적화 방향 성과 분석 및 리포팅 약 월 1~5억원 규모 Gillette 성과 개선 평가 이후 Homecare line 연간 캠페인 추가 수주",
    "stories": [
      {
        "title": "목표를 세우고, 조합별로 예산을 옮기며 운영",
        "parts": [
          [
            "목표 관리",
            "도달은 플랫폼이 제공하는 플래너로 예측했고, 전환과 ROAS는 누적 운영 데이터로 예산 기준 목표를 세워 실적과 비교했습니다."
          ],
          [
            "운영",
            "매체, 타깃, 소재, 카피 조합별로 추적해 효과가 좋은 조합은 예산을 늘리고, 목표에 못 미친 조합은 구성을 바꾸거나 예산 비중을 조정했습니다."
          ]
        ]
      }
    ]
  },
  {
    "id": "ENG-N02",
    "title": "LG전자 글로벌",
    "company": "나스미디어",
    "period": "2019.02–⁠2022.02",
    "context": "LG Electronics Global / US / France / Other Markets",
    "phase": "글로벌 디지털 캠페인",
    "caps": [
      "CAP-01",
      "CAP-02",
      "CAP-03"
    ],
    "lens": [
      "data",
      "strategy",
      "performance"
    ],
    "roleScope": [
      "캠페인 기획",
      "미디어 운영",
      "성과 최적화"
    ],
    "dataEnv": [
      "YouTube, GDN, LinkedIn, SEM, SNS",
      "Google Analytics",
      "Campaign Manager Tag"
    ],
    "outputs": [
      "글로벌 디지털 캠페인 기획과 운영",
      "성과 분석과 최적화",
      "GA와 CM Tag 기반 측정"
    ],
    "evidence": [
      "Air Solution, ThinQ, B2B Chemical, Signature, Velvet",
      "미국, 프랑스 등 글로벌 시장 운영 경험"
    ],
    "related": [],
    "searchContext": "LG Electronics Global digital campaign United States France YouTube GDN LinkedIn SEM SNS GA Campaign Manager Campaign Planning Media Operation Performance Optimization YouTube / GDN / LinkedIn / SEM / SNS Google Analytics Campaign Manager Tag 글로벌 디지털 캠페인 기획 및 운영 성과 분석 및 최적화 GA / CM Tag 기반 측정 Air Solution / ThinQ / B2B Chemical / Signature / Velvet 미국, 프랑스 등 글로벌 시장 운영 경험"
  },
  {
    "id": "ENG-N03",
    "title": "LG전자 국내",
    "company": "나스미디어",
    "period": "2016.06–⁠2022.02",
    "context": "LG Electronics Korea / TV / Gram / MiniBeam / Portable Speaker",
    "phase": "국내 디지털 캠페인",
    "caps": [
      "CAP-01",
      "CAP-02",
      "CAP-03"
    ],
    "lens": [
      "data",
      "strategy",
      "performance"
    ],
    "roleScope": [
      "캠페인 기획",
      "미디어 운영",
      "성과 최적화"
    ],
    "dataEnv": [
      "Google Analytics",
      "DMP",
      "경쟁사 데이터",
      "맞춤 관심사(Custom Affinity)"
    ],
    "outputs": [
      "국내 디지털 캠페인 기획과 운영",
      "GA 행동 데이터 기반 분석",
      "타깃 전략과 성과 최적화"
    ],
    "evidence": [
      "2016.06–⁠2022.02 장기 담당",
      "LG TV, Gram, MiniBeam TV, Portable Speaker"
    ],
    "related": [],
    "searchContext": "LG Electronics Korea TV Gram MiniBeam Portable Speaker GA DMP competitor Custom Affinity Campaign Planning Media Operation Performance Optimization Google Analytics DMP Competitor Data Custom Affinity 국내 디지털 캠페인 기획 및 운영 GA 행동 데이터 기반 분석 타깃 전략 및 성과 최적화 2016.06–2022.02 장기 담당 TV / Gram / MiniBeam TV / Portable Speaker"
  },
  {
    "id": "ENG-N04",
    "title": "아모레퍼시픽",
    "company": "나스미디어",
    "period": "2016.01–⁠2020.07",
    "context": "Amorepacific / IOPE / Hanyul / Mamonde / HERA",
    "phase": "브랜드와 퍼포먼스 캠페인",
    "caps": [
      "CAP-01",
      "CAP-02",
      "CAP-03"
    ],
    "lens": [
      "data",
      "strategy",
      "brand",
      "performance"
    ],
    "roleScope": [
      "캠페인 기획",
      "미디어 운영",
      "A/B 테스트",
      "타깃과 크리에이티브 최적화"
    ],
    "dataEnv": [
      "브랜딩, 전환, 이벤트 참여, 영상 조회 목적 캠페인",
      "타깃 반응",
      "크리에이티브 반응"
    ],
    "outputs": [
      "디지털 캠페인 기획과 운영",
      "A/B 테스트",
      "타깃과 크리에이티브 최적화"
    ],
    "evidence": [
      "IOPE, 한율, 마몽드, HERA",
      "2016.01–⁠2020.07"
    ],
    "related": [],
    "searchContext": "Amorepacific IOPE Hanyul Mamonde HERA A/B target creative optimization branding conversion 브랜드 / 퍼포먼스 캠페인 Campaign Planning Media Operation A/B Testing Target / Creative Optimization Branding / Conversion / Event / Video Objectives Target Response Creative Response 디지털 캠페인 기획 및 운영 A/B Test 타깃 및 크리에이티브 최적화 IOPE / Hanyul / Mamonde / HERA 2016.01–2020.07"
  },
  {
    "id": "ENG-N05",
    "title": "보고 대시보드 플랫폼 TF",
    "company": "나스미디어",
    "period": "2021.01–⁠2021.12",
    "context": "Reporting Dashboard Platform TF",
    "phase": "보고 프로덕트 TF",
    "caps": [
      "CAP-01",
      "CAP-04"
    ],
    "lens": [
      "data",
      "ax",
      "strategy"
    ],
    "roleScope": [
      "고객 조사",
      "보고 데이터 요구사항 기획",
      "시각화와 비교 구조 기획",
      "내부 기획, 개발 조직과 협업",
      "데모와 운영 테스트"
    ],
    "dataEnv": [
      "보고 데이터 항목",
      "시각화와 비교 구조",
      "내부 기획, 개발 협업"
    ],
    "outputs": [
      "보고 대시보드 플랫폼 TF",
      "데이터 항목과 비교 구조 요구사항",
      "데모와 운영 테스트"
    ],
    "evidence": [
      "미디어 실행 경험이 보고 프로덕트와 대시보드 기획으로 넓어진 초기 사례"
    ],
    "related": [
      "PRJ-03"
    ],
    "searchContext": "reporting dashboard platform TF customer research visualization comparison planning development demo testing Reporting Product TF Customer Research Reporting Data Requirement 기획 Visualization / Comparison Structure 기획 내부 기획 / 개발 협업 Demo / Operation Testing Reporting Data Fields Visualization / Comparison Structure Internal Planning / Development Collaboration Reporting Dashboard Platform TF 데이터 항목 및 비교 구조 요구사항 Demo / Operation Test 미디어 실행 경험에서 Reporting Product / Dashboard Planning으로 확장된 초기 사례"
  }
];
const SUPPORTING=[{"id": "ENG-N06", "title": "LINA Lead-generation Campaign", "period": "2019.04–\u20602020.02", "role": "Lead-volume campaign operation / Daily conversion analysis / Optimization"}, {"id": "ENG-N07", "title": "Citi Digital Campaigns", "period": "2016.09–\u20602017.02", "role": "Media Planning / Campaign Operation"}, {"id": "ENG-N08", "title": "BMW Premium Selection Campaign", "period": "2017.05–\u20602017.06", "role": "Media Planning / Campaign Operation"}];
