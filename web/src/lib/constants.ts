import { StepFrontmatter } from "./types";

export const ALL_STEPS: StepFrontmatter[] = [
  { step: 1, title: "AI 연구도구의 이해", part: 1, partTitle: "기초 - AI와의 소통법 익히기" },
  { step: 2, title: "동조 편향 실험 - AI의 가장 위험한 특성을 체험하기", part: 1, partTitle: "기초 - AI와의 소통법 익히기" },
  { step: 3, title: "명확한 요청의 기술", part: 1, partTitle: "기초 - AI와의 소통법 익히기" },
  { step: 4, title: "AI 응답의 비판적 평가", part: 1, partTitle: "기초 - AI와의 소통법 익히기" },
  { step: 5, title: "연구 프로젝트 워크스페이스 구성", part: 2, partTitle: "핵심 역량 - 연구 환경 구축하기" },
  { step: 6, title: "출력물 품질 제어", part: 2, partTitle: "핵심 역량 - 연구 환경 구축하기" },
  { step: 7, title: "정보 검색과 검증 체계", part: 2, partTitle: "핵심 역량 - 연구 환경 구축하기" },
  { step: 8, title: "문헌 조사와 연구동향 분석", part: 3, partTitle: "연구 적용 - 실전 연구 과업 수행" },
  { step: 9, title: "문서 분석, 요약, 번역", part: 3, partTitle: "연구 적용 - 실전 연구 과업 수행" },
  { step: 10, title: "학술 문서 작성과 출력물 제작", part: 3, partTitle: "연구 적용 - 실전 연구 과업 수행" },
  { step: 11, title: "데이터 분석과 시각화", part: 3, partTitle: "연구 적용 - 실전 연구 과업 수행" },
  { step: 12, title: "고급 기능 활용", part: 4, partTitle: "심화 - 고급 활용과 자기 워크플로우 설계" },
  { step: 13, title: "나만의 연구 워크플로우 설계", part: 4, partTitle: "심화 - 고급 활용과 자기 워크플로우 설계" },
];

export const PART_LABELS: Record<number, string> = {
  1: "기초",
  2: "핵심 역량",
  3: "연구 적용",
  4: "심화",
};

export const STORAGE_KEY = "hyunju-progress";
