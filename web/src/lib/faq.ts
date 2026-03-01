export interface FaqItem {
  id: number;
  problem: string;
  solution: string;
  relatedSteps: number[];
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    problem: "AI가 내용을 자꾸 늘려서 중복이 생김",
    solution: `핵심 내용만 간결하게 작성해줘.
부연 설명, 반복, 유사 표현 금지.
각 항목은 이전 항목과 중복되지 않는 고유한 정보만 포함.`,
    relatedSteps: [6, 3],
  },
  {
    id: 2,
    problem: "존재하지 않는 논문을 인용함",
    solution: `구체적 논문 정보를 요청하지 않거나,
요청 시 "확인 가능한 정보만 제공하고, 불확실하면 '미확인'으로 표시해줘" 명시.
궁극적으로, AI가 제시한 논문 정보는 반드시 직접 확인 후 사용.`,
    relatedSteps: [4, 7],
  },
  {
    id: 3,
    problem: "요약이 원문과 다름",
    solution: `첨부한 문서의 내용만을 근거로 작성해줘.
문서에 없는 내용을 추가하거나 해석하지 마.
요약 후, 각 문장이 원문의 어느 섹션에 해당하는지 표시해줘.`,
    relatedSteps: [9, 4],
  },
  {
    id: 4,
    problem: "번역이 부정확함",
    solution: `웹페이지 URL 대신 텍스트를 직접 복사하여 제공.
"직역 원칙으로 번역해줘. 의역하지 마.
모호한 부분은 [원문 확인 필요]로 표시."`,
    relatedSteps: [9],
  },
  {
    id: 5,
    problem: "원하는 분량에 맞지 않음",
    solution: `약 500~600자(한글, 공백 제외) 이내로 작성해줘.
작성 후 글자 수를 세어 알려줘.
범위를 벗어나면 조정하여 다시 작성해줘.`,
    relatedSteps: [6, 3],
  },
  {
    id: 6,
    problem: "개조식으로 작성해달라고 했는데 서술체가 섞임",
    solution: `모든 문장의 종결어미를 '~임', '~함', '~필요', '~예정'으로 통일.
'~이다', '~한다', '~있다'와 같은 서술형 종결 사용 금지.
작성 후, 서술형 종결어미가 남아있으면 스스로 수정해줘.`,
    relatedSteps: [6, 10],
  },
];
