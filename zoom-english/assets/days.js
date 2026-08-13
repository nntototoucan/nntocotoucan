window.ZOOM_DAYS = [
  {
    day: 1,
    title: "짧고 완결된 즉흥 업데이트",
    objective: "Update → What we’re doing → Why, 세 문장으로 끝내기",
    structure: "Quick update → Action → Reason",
    chunks: [
      "Just a quick update from our side.",
      "We’ve been reaching out to…",
      "We’re mainly focusing on…",
      "The main issue we’re seeing is…",
      "That’s all from my side."
    ],
    model: [
      "Just a quick update from KoSIF.",
      "We’ve been reaching out to Korean companies that haven’t activated their dashboards yet.",
      "We’re trying to understand what’s holding them back and encourage them to respond."
    ],
    substitutions: [
      ["Pan Ocean", "They raised a concern about the 2027 deadline.", "We’re checking how the issue will be addressed."],
      ["SK hynix", "The supplier response rate is currently around 52%.", "We’re planning additional engagement."],
      ["Dashboard", "Some companies still haven’t activated their questionnaires.", "We’re checking their current status."]
    ],
    prompts: [
      ["KoSIF 1:1 아웃리치", "무엇을 하는지 → 왜 하는지"],
      ["Pan Ocean 일정 이슈", "문제 → 후속조치"],
      ["SK hynix 응답률", "현재 수치 → 다음 행동"],
      ["Dashboard 미활성화", "현황 → 확인 목적"]
    ],
    finalQuestion: "What has KoSIF been doing to engage Korean companies recently?",
    finalHint: "Quick update / What we’re doing / Why",
    checks: ["메인포인트를 첫 문장에 말했다.", "한 문장에 정보 하나만 넣었다.", "I mean / so / and로 문장을 늘이지 않았다.", "세 문장 안에 끝냈다.", "15–20초 안에 마쳤다."]
  },
  {
    day: 2,
    title: "후속 질문을 한 번에 하나씩",
    objective: "배경 설명을 질문 안에 넣지 않고, 짧은 질문 하나로 확인하기",
    structure: "One context sentence → One question",
    chunks: [
      "Could you check whether the case has been assigned?",
      "Do you have any updates on the Help Center case?",
      "Have you received the company’s request?",
      "Could you get back to us on that?"
    ],
    model: [
      "Pan Ocean submitted a case through the Help Center.",
      "Could you check whether your team has received it?"
    ],
    substitutions: [
      ["Help Center", "The company submitted a support case.", "Do you have any updates on it?"],
      ["Scoring", "The response was reopened.", "Could you check whether it is still eligible for scoring?"],
      ["Email", "The company completed its submission.", "Have they received the confirmation email?"]
    ],
    prompts: [
      ["Pan Ocean 케이스 접수 여부", "Could you check whether…?"],
      ["제출 확인 이메일", "Have you received…?"],
      ["Excel Export 출시", "Do you have any updates on…?"],
      ["Dashboard 회사 누락", "한 질문만 말하기"]
    ],
    finalQuestion: "Ask one concise follow-up question about Pan Ocean’s Help Center case.",
    finalHint: "Context one sentence / Question one sentence",
    checks: ["질문 목적이 바로 들렸다.", "한 번에 질문 하나만 했다.", "배경은 한 문장으로 제한했다.", "Could / Do / Have 중 하나를 정확히 썼다.", "상대가 바로 답할 수 있는 질문이었다."]
  },
  {
    day: 3,
    title: "이해한 내용을 짧게 확인하기",
    objective: "내 해석 한 문장 + 확인 질문 한 문장으로 오해 막기",
    structure: "My understanding → Confirmation",
    chunks: [
      "Just to make sure I understood correctly,…",
      "So does that mean…?",
      "If I understand correctly,…",
      "Is that correct?"
    ],
    model: [
      "Just to make sure I understood correctly, the last submitted version before the deadline will be scored.",
      "Is that correct?"
    ],
    substitutions: [
      ["Scoring deadline", "The last submitted version will be used.", "Is that correct?"],
      ["Reopened response", "A reopened response remains valid if an earlier version was submitted.", "So does that mean it still counts toward the response rate?"],
      ["Parent reporting", "The blue columns show the reporting organization.", "Is that how we identify parent-company reporting?"]
    ],
    prompts: [
      ["마감 전 마지막 제출본 채점", "Just to make sure…"],
      ["재오픈 후 미제출", "So does that mean…?"],
      ["모회사 대리 보고", "If I understand correctly…"],
      ["submission confirmation 지연", "내 이해 → 맞는지 확인"]
    ],
    finalQuestion: "Confirm your understanding of which response version will be scored.",
    finalHint: "Interpretation / Is that correct?",
    checks: ["내 이해를 먼저 한 문장으로 말했다.", "사실을 임의로 추가하지 않았다.", "확인 질문을 분리했다.", "두 문장 안에 끝냈다.", "상대가 Yes/No로 먼저 답할 수 있었다."]
  },
  {
    day: 4,
    title: "이슈를 Problem–Impact–Ask로",
    objective: "설명보다 문제를 먼저 말하고, 영향과 요청을 분리하기",
    structure: "Problem → Impact → Ask / Next step",
    chunks: [
      "The issue is that…",
      "This could make it difficult for the company to…",
      "Could you confirm whether…?",
      "The next step is to…"
    ],
    model: [
      "The issue is that the CDP deadline may come before the IMO DCS verification is complete.",
      "This could make it difficult for the company to submit verified data.",
      "Could you confirm whether any mitigation is being considered?"
    ],
    substitutions: [
      ["Excel Export", "The rollout is delayed by additional QA.", "Teams cannot export all questions yet."],
      ["Dashboard", "Several companies disappeared from the filtered view.", "We cannot confirm their current status."],
      ["Confirmation email", "The email can be delayed for up to 24 hours.", "Companies may think the submission failed."]
    ],
    prompts: [
      ["IMO DCS 검증 vs CDP 마감", "Problem → Impact → Ask"],
      ["Excel Export QA 지연", "기능 지연 → 업무 영향 → 일정 질문"],
      ["Dashboard 회사 사라짐", "현상 → 확인 불가 → 조사 요청"],
      ["제출 확인 메일 지연", "문제 → 회사 혼선 → 안내 요청"]
    ],
    finalQuestion: "Explain the Excel Export delay and ask for the next update.",
    finalHint: "Problem / Impact / Ask",
    checks: ["The issue is…로 바로 시작했다.", "원인과 영향을 구분했다.", "요청이나 다음 단계를 넣었다.", "세 문장으로 제한했다.", "부연 설명 없이도 이슈가 이해됐다."]
  },
  {
    day: 5,
    title: "업무 노력을 전문적으로 보이기",
    objective: "변명 없이 Action–Scale–Value로 팀의 기여를 드러내기",
    structure: "Action → Scale / effort → Value / insight",
    chunks: [
      "Our team has been actively reaching out to…",
      "We’re doing this on a one-to-one basis.",
      "This is helping us understand…",
      "We’re sharing those insights with…"
    ],
    model: [
      "Our team has been reaching out to non-responding Korean companies individually.",
      "This takes significant follow-up across different company situations.",
      "The conversations help us identify barriers and share useful market insights."
    ],
    substitutions: [
      ["KoSIF outreach", "Individual calls and emails", "Reasons for non-response"],
      ["SK hynix", "Supplier reminders and a Q3 check-in", "Higher response visibility"],
      ["Investor letters", "Checking an internal tracker", "Clearer engagement visibility"]
    ],
    prompts: [
      ["미응답 기업 개별 접촉", "Action → effort → insight"],
      ["응답 포기 사유 파악", "조사 행동 → 시장 가치"],
      ["SK hynix 공급망 지원", "지원 범위 → 기대 가치"],
      ["글로벌 동료에게 팀 기여 공유", "방어적으로 들리지 않게"]
    ],
    finalQuestion: "Make KoSIF’s company-engagement work visible in three professional sentences.",
    finalHint: "Action / Scale / Value",
    checks: ["업무 행동을 구체적으로 말했다.", "노력을 과장하지 않았다.", "회사 수보다 방식이나 범위를 설명했다.", "업무의 가치로 마무리했다.", "변명하거나 방어적으로 들리지 않았다."]
  },
  {
    day: 6,
    title: "꼬인 문장을 빨리 버리고 다시 말하기",
    objective: "문장 안에서 수리하지 않고 10–15초짜리 새 문장으로 재시작하기",
    structure: "Stop → Repair phrase → Clean restart",
    chunks: [
      "Let me rephrase that.",
      "What I mean is…",
      "More simply,…",
      "The main point is…"
    ],
    model: [
      "We’re reaching out— I mean, the companies are—",
      "Let me rephrase that.",
      "Our team is contacting companies that have not activated their dashboards. We want to understand what is blocking them."
    ],
    substitutions: [
      ["긴 업데이트", "첫 문장이 꼬이면 즉시 중단", "The main point is…"],
      ["주어 교체", "I / we / company를 섞지 않기", "Let me rephrase that."],
      ["정보 과다", "한 가지 정보만 다시 선택", "More simply,…"]
    ],
    prompts: [
      ["KoSIF 업데이트 중 주어가 꼬임", "중단 → Let me rephrase that."],
      ["Pan Ocean 배경을 너무 길게 말함", "More simply…"],
      ["SK hynix 수치와 행동이 섞임", "The main point is…"],
      ["Dashboard 이슈에서 and 반복", "새 문장 두 개로"]
    ],
    finalQuestion: "Start a KoSIF update, stop once, then finish a clean restart in 15–20 seconds.",
    finalHint: "Stop / Let me rephrase that / Two clean sentences in 15–20 seconds",
    checks: ["꼬인 문장을 빨리 멈췄다.", "수리 표현 뒤 처음부터 다시 말했다.", "같은 오류 문장을 반복하지 않았다.", "재시작 답변이 더 짧았다.", "전체 발화를 15–20초 안에 끝냈다."]
  },
  {
    day: 7,
    title: "Week 1 통합 · 즉흥 20초 재시험",
    objective: "준비된 발화와 즉흥 발화의 차이를 체크하며 1주차 구조 통합하기",
    structure: "Choose one structure → Speak → Review first 20 sec",
    chunks: [
      "Just a quick update…",
      "Could you check whether…?",
      "Just to make sure I understood correctly,…",
      "The issue is that…",
      "Let me rephrase that."
    ],
    model: [
      "The issue is that some companies are missing from the dashboard view.",
      "This makes it hard to confirm their response status.",
      "Could you check whether their requests were removed?"
    ],
    substitutions: [
      ["Update", "KoSIF outreach", "Quick update → action → reason"],
      ["Question", "Pan Ocean case", "Context → one question"],
      ["Issue", "Dashboard disappearance", "Problem → impact → ask"]
    ],
    prompts: [
      ["준비: Pan Ocean 질문", "먼저 10초 준비 후 말하기"],
      ["즉흥: KoSIF 노력 공유", "준비 없이 바로 말하기"],
      ["즉흥: Excel Export 지연", "Problem → Impact → Ask"],
      ["즉흥: scoring 이해 확인", "Understanding → confirmation"]
    ],
    finalQuestion: "Give a 20-second spontaneous update on Korean company engagement, then review your first 20 seconds.",
    finalHint: "Record / Count sentences / Mark restarts and repeated ideas",
    checks: ["첫 문장에 핵심이 있었다.", "완결 문장 수를 셌다.", "재시작 횟수를 셌다.", "필러와 반복 의미를 표시했다.", "준비 발화와 즉흥 발화 차이를 메모했다."]
  },
  {
    day: 8,
    title: "자연스럽게 발언권 잡기",
    objective: "회의 흐름을 끊지 않고 짧은 전환문으로 한 포인트 추가하기",
    structure: "Transition → One point → Why now",
    chunks: [
      "Before we move on,…",
      "Before we wrap up,…",
      "Can I add one quick point?",
      "I just wanted to flag…"
    ],
    model: [
      "Before we wrap up, can I add one quick point?",
      "Several Korean companies still have not activated their dashboards.",
      "Our team is following up with them individually."
    ],
    substitutions: [
      ["Agenda transition", "Before we move on,…", "Scoring clarification"],
      ["Closing", "Before we wrap up,…", "KoSIF update"],
      ["Interruption", "Can I add one quick point?", "Company impact"]
    ],
    prompts: [
      ["다음 안건 전 scoring 확인", "Before we move on…"],
      ["회의 종료 전 KoSIF 공유", "Before we wrap up…"],
      ["상대 설명 중 중요한 영향", "Can I add one quick point?"],
      ["Dashboard 위험 신호", "I just wanted to flag…"]
    ],
    finalQuestion: "Take the floor near the end of a meeting and add one KoSIF update.",
    finalHint: "Transition / One update / One reason",
    checks: ["전환 표현으로 먼저 신호를 줬다.", "quick이라고 한 만큼 짧게 말했다.", "포인트를 하나만 추가했다.", "회의 흐름과 연결했다.", "20초 안에 발언권을 돌려줬다."]
  },
  {
    day: 9,
    title: "행동·담당자·시점을 명확히 요청하기",
    objective: "요청과 이유를 분리하고 상대가 다음 행동을 바로 알게 하기",
    structure: "Request → Reason / Owner / Timing",
    chunks: [
      "Could you follow up on…?",
      "Who would be the best person to check this with?",
      "When do you expect an update?",
      "Could you get back to us on this?"
    ],
    model: [
      "Could you follow up with the support team on Pan Ocean’s case?",
      "The company is waiting for guidance on the 2027 timeline.",
      "When do you expect an update?"
    ],
    substitutions: [
      ["Pan Ocean", "Follow up with support", "Expected update"],
      ["Excel Export", "Ask product team", "Rollout timing"],
      ["Investor tracker", "Identify owner", "Confirm letter status"]
    ],
    prompts: [
      ["Pan Ocean 지원팀 후속조치", "Action → reason → timing"],
      ["Excel Export 담당자", "Who would be…?"],
      ["Dashboard 조사 결과 시점", "When do you expect…?"],
      ["투자자 레터 확인 회신", "Could you get back…?"]
    ],
    finalQuestion: "Ask for an owner and expected timing for the Excel Export update.",
    finalHint: "Clear action / Owner / Timing",
    checks: ["요청 동사가 명확했다.", "이유를 별도 문장으로 말했다.", "담당자 또는 시점을 확인했다.", "요청을 중복하지 않았다.", "상대의 다음 행동이 분명했다."]
  },
  {
    day: 10,
    title: "우려와 이견을 정중하게 제기하기",
    objective: "사람이 아니라 업무 영향을 중심으로 우려를 말하기",
    structure: "Concern → Perspective / impact → Alternative",
    chunks: [
      "My concern is that…",
      "From the company’s perspective,…",
      "The challenge we’re seeing is…",
      "I’m not sure that would fully address…"
    ],
    model: [
      "My concern is that the current deadline may not align with the verification timeline.",
      "From the company’s perspective, verified data may not be available in time.",
      "Could we consider interim guidance?"
    ],
    substitutions: [
      ["Shipping deadline", "Verification not complete", "Interim guidance"],
      ["Scoring", "Reopened response creates uncertainty", "Written confirmation"],
      ["Engagement", "Generic reminders miss local barriers", "Targeted follow-up"]
    ],
    prompts: [
      ["해운사 검증 일정 불일치", "My concern is…"],
      ["재오픈 응답 채점 불확실", "From the company’s perspective…"],
      ["일괄 리마인더 한계", "The challenge we’re seeing…"],
      ["제안이 문제를 다 못 푸는 상황", "I’m not sure that would fully address…"]
    ],
    finalQuestion: "Raise a concern about the shipping-company deadline and suggest one next step.",
    finalHint: "Concern / Company impact / Alternative",
    checks: ["My concern is…로 논점을 열었다.", "사람을 탓하지 않았다.", "회사 관점의 영향을 말했다.", "우려를 한 가지로 제한했다.", "대안이나 확인 요청으로 끝냈다."]
  },
  {
    day: 11,
    title: "결론부터 말하고 근거 붙이기",
    objective: "맥락을 쌓은 뒤 결론내지 않고 Point–Evidence–Implication 순서로 말하기",
    structure: "Point → Evidence / example → Implication",
    chunks: [
      "The main point is that…",
      "For example,…",
      "As of yesterday,…",
      "This means we need to…"
    ],
    model: [
      "The supplier response rate still needs attention.",
      "As of yesterday, it was around 52%, against a target of 80%.",
      "This means we need additional reminders before the deadline."
    ],
    substitutions: [
      ["Response rate", "52% vs 80%", "More engagement"],
      ["Submission timing", "One month remains", "Prioritize inactive suppliers"],
      ["Dashboard", "Several companies not activated", "Direct outreach"]
    ],
    prompts: [
      ["SK hynix 52% / 목표 80%", "Point → number → implication"],
      ["마감 한 달 남음", "핵심 → 시간 근거 → 우선순위"],
      ["미활성 기업 다수", "현황 → 예시 → 조치"],
      ["QA 일정 미확정", "결론 먼저 → 증거 → 영향"]
    ],
    finalQuestion: "Give a response-rate update with one number and one implication.",
    finalHint: "Point / Evidence / Implication",
    checks: ["첫 문장이 결론이었다.", "근거를 하나만 선택했다.", "숫자의 의미를 설명했다.", "맥락을 결론 앞에 쌓지 않았다.", "다음 행동으로 연결했다."]
  },
  {
    day: 12,
    title: "논의를 세 문장으로 정리하고 닫기",
    objective: "흩어진 대화를 요약하고 양쪽 다음 행동을 분명히 하기",
    structure: "Summary → Our action → Their action / follow-up",
    chunks: [
      "So just to summarize,…",
      "The next step on our side is…",
      "We’ll follow up with…",
      "Could you confirm…?"
    ],
    model: [
      "So just to summarize, Pan Ocean’s deadline concern has been escalated.",
      "The next step on our side is to keep the company informed.",
      "Could you update us when the leadership team confirms the guidance?"
    ],
    substitutions: [
      ["Pan Ocean", "Keep company informed", "Leadership guidance"],
      ["SK hynix", "Send reminder materials", "Confirm Q3 call"],
      ["Dashboard", "Share company examples", "Investigate missing requests"]
    ],
    prompts: [
      ["Pan Ocean 에스컬레이션 정리", "Summary → our side → their side"],
      ["SK hynix 리마인더/Q3 call", "세 액션 문장"],
      ["Dashboard 누락 조사", "증거 공유 → 조사 → 회신"],
      ["Excel Export QA", "현재 상태 → 다음 업데이트"]
    ],
    finalQuestion: "Close a discussion about Pan Ocean with three clear action sentences.",
    finalHint: "Summary / Our next step / Requested follow-up",
    checks: ["So just to summarize…로 시작했다.", "결정된 내용만 요약했다.", "우리 측 행동을 말했다.", "상대 측 후속조치를 말했다.", "세 문장으로 회의를 닫았다."]
  },
  {
    day: 13,
    title: "5–7분 미니 Zoom 시뮬레이션",
    objective: "일곱 가지 회의 기능을 각 20초 이내로 연결하기",
    structure: "Transition → Update → Question → Clarify → Concern → Ask → Close",
    chunks: [
      "Can I add one quick point?",
      "Just a quick update from our side.",
      "Just to make sure I understood correctly,…",
      "My concern is that…",
      "So just to summarize,…"
    ],
    model: [
      "Before we move on, can I add one quick point?",
      "Some Korean companies still have not activated their dashboards.",
      "We’re following up with them individually."
    ],
    substitutions: [
      ["Opening", "Greet + transition", "Take the floor"],
      ["Middle", "Update + question + clarify", "Three separate turns"],
      ["Close", "Concern + action request + summary", "Three separate turns"]
    ],
    prompts: [
      ["1 · 인사와 전환", "Before we move on…"],
      ["2 · KoSIF 즉흥 업데이트", "세 문장 / 20초"],
      ["3 · Pan Ocean 후속 질문", "한 질문"],
      ["4 · scoring 이해 확인", "해석 → 확인"],
      ["5 · deadline 우려", "Concern → impact"],
      ["6 · 담당자/시점 요청", "Owner → timing"],
      ["7 · 액션 요약", "세 문장으로 종료"]
    ],
    finalQuestion: "Close the mini meeting with one 15–20 second action summary.",
    finalHint: "One decision / Our next step / Requested follow-up",
    checks: ["연습에서 일곱 기능을 모두 수행했다.", "각 연습 발화가 20초 이하였다.", "최종 요약에 메인포인트가 하나였다.", "필요할 때 repair phrase를 썼다.", "최종 액션 요약을 15–20초 안에 마쳤다."]
  },
  {
    day: 14,
    title: "최종 테스트와 14일 비교",
    objective: "원래 미팅의 업무 기능을 새 즉흥 답변으로 수행하고 유지 루틴 만들기",
    structure: "Record → Compare → Maintain",
    chunks: [
      "The main point is…",
      "Could you check whether…?",
      "Just to make sure I understood correctly,…",
      "My concern is that…",
      "Let me rephrase that."
    ],
    model: [
      "Just a quick update from KoSIF.",
      "We’re contacting companies that have not activated their dashboards.",
      "The goal is to understand the barriers and support disclosure."
    ],
    substitutions: [
      ["Update", "KoSIF outreach", "Three complete sentences"],
      ["Question", "Pan Ocean case", "One concise follow-up"],
      ["Concern", "Deadline and verification", "Impact + next step"]
    ],
    prompts: [
      ["A · KoSIF 즉흥 업데이트", "15–20초 녹음"],
      ["B · Pan Ocean 지원 케이스", "후속 질문 한 개"],
      ["C · scoring 이해 확인", "두 문장"],
      ["D · 해운사 마감 우려", "Concern → impact → ask"],
      ["E · 회의 액션 요약", "세 문장"]
    ],
    finalQuestion: "Record a final 20-second KoSIF update without reading, then compare it with your Day 1 baseline.",
    finalHint: "Restarts / fillers / repeated meaning / complete sentences / time to main point",
    checks: ["문장 재시작 횟수가 줄었다.", "필러 기반 수리가 줄었다.", "같은 의미 반복이 줄었다.", "완결 문장 수가 늘었다.", "업데이트나 요청이 한 번에 이해됐다."]
  }
];

window.ZOOM_GLOBAL_RULES = [
  "One idea = one sentence.",
  "첫 답변은 최대 3문장.",
  "목표 시간은 15–20초.",
  "꼬이면 “Let me rephrase that.” 후 깨끗하게 재시작.",
  "Simple usable words > impressive vocabulary.",
  "대본 암기가 아니라 Zoom 업무 전달이 목표."
];
