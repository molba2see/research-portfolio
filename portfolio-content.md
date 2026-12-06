# 이은진 · Research Portfolio — 콘텐츠 (편집용)

> 홈페이지 전체 콘텐츠를 Markdown으로 내보낸 문서입니다. 자유롭게 편집한 뒤 알려주시면
> `index.html`(정적 섹션) 또는 `data/projects.json`(프로젝트·연구)에 반영해 드립니다.
>
> **표기 규칙**
> - 목록 항목 `제목 | 설명` 형식은 그대로 유지해 주세요(파이프 `|`로 구분).
> - `성과·결과`가 비면 사이트에 **X**로, `팀 구성·문제·사회기여·트러블슈팅`이 비면 **보완 필요**로 표시됩니다.
> - `(key)`는 데이터 필드 이름입니다. 라벨 텍스트는 바꾸지 말고 값만 편집해 주세요.

---

## 사이트 메타
- 제목(title): 이은진 · Research Portfolio
- 설명(description): 이은진의 연구 포트폴리오. 추천시스템, 언어모델과 한국수어 AI 프로젝트 및 실험 기록을 소개합니다.
- 테마색(theme-color): #7c001a (크림슨 + 크림 톤)
- 이메일: molba2see@gmail.com · GitHub: https://github.com/molba2see

## 헤더 / 내비게이션
- 상단 라인(별도): Tistory ↗ (https://galaxyou.tistory.com/) · GitHub ↗ (https://github.com/molba2see)
- 워드마크: EUNJIN LEE — RESEARCH PORTFOLIO
- 메뉴: Projects · Research · Activities · Contact · 테마 전환 버튼(다크/라이트)

## 히어로 (Home)
- Eyebrow: AI ENGINEER · ASPIRING RESEARCHER
- 이름: 이은진 (Eunjin Lee)
- 한 줄 문장: 가능성을 연구하고, **기술로 증명해냅니다.**
- 소개: AI와 데이터로 여러 문제를 직접 구현하고 검증해 왔습니다. 이제 기술의 활용을 넘어 그 원리와 한계를 탐구하는 예비 AI 연구자로 나아가고자 합니다.
- 버튼: 프로젝트 살펴보기 / CV 다운로드
- 메타1: AI빅데이터융합경영학과 — **소프트웨어융합전공 복수전공**
- 메타2: Undergraduate — **2027.02 졸업 예정**
- 포트레이트 패널: AI Agents · LLM & RAG · Recommendation · Accessibility

## 하이라이트 바
- RECOGNITION: 2026 캡스톤 디자인 **금상** — 국민대학교 소프트웨어융합대학 · Pickple 팀
- PAPERS: 연구 논문 **2편** — MDAE 심사 중 · FedUF 작성 중 (클릭 시 Research 탭으로 이동)
- EXPERIENCE: 모델 학습에서 **서비스 배포까지** — LLM 파인튜닝 · 추천 로직 · AWS 운영
- (기존 BLOG·CODE 링크는 상단 별도 라인으로 이동 → 위 "헤더 / 내비게이션" 참고)

## 01 / RESEARCH INTERESTS — 지금 탐구하는 질문들
부제: 서비스에서 만난 문제를 검증 가능한 연구 질문으로 연결합니다.

1. **추천과 표현학습** — 희소한 행동 로그에서 텍스트와 그래프를 결합하면, 새로운 사용자와 아이템에도 유효한 추천을 만들 수 있을까요? _[Multi-behavior, Graph Learning, Cold-start]_
2. **언어모델의 신뢰성** — 검색과 파인튜닝은 각각 어떤 오류를 줄일까요? 근거 일치와 생성 정확도를 분리해 모델의 동작을 이해하고 싶습니다. _[RAG, SFT & DPO, Evaluation]_
3. **접근성을 위한 AI** — 한국어의 의미를 수어 글로스와 동작으로 연결하는 과정에서, 언어와 모션의 표현을 어떻게 검증할 수 있을까요? _[Korean Sign Language, Motion]_

## 02 / PROJECTS & RESEARCH — 프로젝트와 연구
부제: 구분·성과·팀 구성과 내 역할, 핵심 기능과 트러블슈팅까지 정리했습니다.

탭: 프로젝트 16 · 연구·논문 2 (Research 탭은 "연구" 세그먼트와 "논문 리뷰" 세그먼트로 구분)
카테고리 필터: CS · 프론트엔드 · 백엔드 · 인프라 · 데이터분석 · 머신러닝 · NLP · LLM · CV · 추천시스템 · AI에이전트 · 오디오 (대분류 세그먼트는 제거하고 카테고리 필터만 유지)

### 프로젝트 (16)

#### 1. Link:D Match
- 구분(category): 캡스톤 · 팀 프로젝트
- 대분류(major): AI, 개발
- 세부 분류(detail): 추천시스템, 머신러닝, 백엔드, 인프라
- 기간(date): 2026 봄
- 상태(status): 캡스톤 금상 · 팀 성과
- 기능적 이점 한 줄(benefitName): Link:D Match — 상품에 맞는 인플루언서를 자동으로 찾아 잇는 매칭
- 부제(subtitle): 상품과 인플루언서를 연결하는 추천 서비스
- 내 역할(role): 추천 점수 · 로그 수집 · AWS 배포
- 팀 구성(teamSize): 5인 팀 (Pickple)
- 성과·결과(result): 2026 국민대학교 소프트웨어융합대학 캡스톤 디자인 금상 · 공개 팀 지표 프로필 5,488 / 게시물 65,612 · 평균 추천 응답 약 1.8초
- 기술 스킬(tags): BGE-M3, LightFM, FastAPI, AWS
- 저장소(repo): https://github.com/kookmin-sw/2026-capstone-21
- 이미지(image): assets/projects/match.jpg
- 문제 제시(problem): 쇼핑몰은 상품에 맞는 인플루언서를 일일이 탐색하고 비교해야 합니다. 상품의 특성과 인플루언서 콘텐츠의 적합도를 연결해 이 탐색 부담을 줄이는 서비스를 만들었습니다.
- 사회 기여·경제적 이득(impact): 쇼핑몰이 인플루언서를 찾는 탐색·비교 시간을 줄여 마케팅 매칭 비용을 낮추는 방향입니다. 의미적 적합도·영향력·사용자 선호를 함께 반영해 소규모 셀러도 맞는 인플루언서를 찾도록 돕는 것을 목표로 했습니다. (구체 비용 절감 수치는 미측정)
- 핵심 기능(features):
  - 의미 기반 매칭 | 상품 설명을 BGE-M3로 임베딩하고 인플루언서 콘텐츠와의 의미적 유사도를 계산합니다.
  - 점수 결합 랭킹 | 영향력·벡터 유사도·LightFM 개인화 점수를 가중합하고, 밴딧 기반으로 가중치를 조정해 추천 API로 제공합니다.
  - 행동 로그 반영 | 클릭 등 행동 로그를 수집해 추천 가중합에 반영하는 경로를 구성했습니다.
- 트러블슈팅(troubleshooting):
  - 임베딩 모델 OOM 대응 | 임베딩 모델이 메모리 부족(OOM)으로 중단되는 문제에 스왑, 배치 축소, 경량화와 저장 경로 조정을 검토해 서버 배포를 완료했습니다.
  - 배포·도메인 구성 | 비공개 후속 저장소에서 HTTPS 인증서·도메인 연결과 프로젝트 구조 문서화를 진행했습니다.
- 비고(note): 데이터 규모와 지연은 팀 공개 지표입니다. 데이터 분류와 프론트엔드는 각 담당 팀원이 수행했으며, 개인 기여와 팀 성과를 구분했습니다.
- 링크(links):
  - 프로젝트 코드 | https://github.com/kookmin-sw/2026-capstone-21
  - 프로젝트 소개 | https://kookmin-sw.github.io/2026-capstone-21/
  - 후속 크롤링 코드 · 비공개 | https://github.com/yujalabs-dev/lafd-data-processing
- 카드 성과 종류(outcome_kind): 팀 수상 · 서비스 구현
- 카드 성과 한 줄(outcome): 캡스톤 금상 · 공개 팀 지표 기준 평균 추천 응답 약 1.8초

#### 2. 도둠런 · AI 러닝 인솔
- 구분(category): 창업 · 팀 프로젝트
- 대분류(major): 개발, AI
- 세부 분류(detail): 백엔드, 데이터분석
- 기간(date): 2026 · 진행 중
- 상태(status): AI 인솔 스타트업 · 진행 중
- 기능적 이점 한 줄(benefitName): 도둠런 — 1초 만에 러닝 자세를 분석하는 AI 인솔 (백엔드·마케팅 팀원)
- 부제(subtitle): AI 러닝 인솔 스타트업의 백엔드·마케팅 팀원
- 내 역할(role): 백엔드 개발 · 마케팅 (팀원)
- 팀 구성(teamSize): 창업 팀 (대표 박상규 · 팀원 다수), 본인은 백엔드·마케팅 팀원
- 성과·결과(result): Hi-5 AI 2026 페스티벌(모두의 창업 주관) 제품 시연 평가 2위 · 현재 권역 오디션 파이널 준비 중 (팀 성과)
- 기술 스킬(tags): Backend, API, 러닝 데이터, 마케팅
- 저장소(repo): (없음 → "프로젝트 기록")
- 이미지(image): (없음)
- 문제 제시(problem): 러너 인구가 급증했지만 기존 스마트 인솔은 무겁고 두껍고 비싸 러닝에 상용화되지 못했습니다. 자체 개발 압력센서와 AI로 가볍고(15g)·얇고(1mm)·저렴한 실시간 러닝 자세 분석 인솔을 만드는 창업 프로젝트입니다.
- 사회 기여·경제적 이득(impact): 합리적인 가격의 AI 러닝 분석으로 올바른 운동 습관과 생활체육 접근성을 넓히는 방향입니다. (제품 출시·투자 등 사업 성과는 진행 중)
- 핵심 기능(features):
  - 제품 개요 · 팀 | 통신모듈+센서 인솔로 여러 러닝화에 탈부착하고, 앱·스마트워치 연동으로 실시간 발 압력 분포와 러닝 자세를 분석·교정 피드백합니다.
  - 본인 역할 · 백엔드·마케팅 | 창업 팀의 백엔드 개발과 마케팅을 팀원으로 담당했습니다. 센서·AI·하드웨어 기술과 특허는 대표 및 기술팀의 성과입니다.
- 트러블슈팅(troubleshooting):
  - (없음)
- 비고(note): 주식회사 도둠판(대표 박상규)의 창업 프로젝트에 백엔드·마케팅 팀원으로 참여한 기록입니다. 센서·AI·하드웨어 기술과 특허는 회사·대표의 성과이며 개인 성과로 주장하지 않습니다. 회사의 재무·투자·로드맵 등 비공개 정보와 발표자료 이미지는 제외했습니다. 권역 오디션 파이널을 앞둔 진행 중 프로젝트입니다.
- 링크(links):
  - 언론 보도 · 동아일보 (「도둠판」) | https://www.donga.com/news/article/all/20251105/132711095/1
- 카드 성과 종류(outcome_kind): 창업 팀 · 수상
- 카드 성과 한 줄(outcome): Hi-5 AI 2026 제품 시연 평가 2위 · 백엔드·마케팅 팀원으로 참여 (파이널 진행 중)

#### 3. 페르소나 파인튜닝
- 구분(category): 팀 프로젝트 · 학회
- 대분류(major): AI
- 세부 분류(detail): NLP, LLM
- 기간(date): 2025.06–08
- 상태(status): 5인 팀 · 최종 발표
- 기능적 이점 한 줄(benefitName): 페르소나 파인튜닝 — 대화 내내 캐릭터를 일관되게 유지하는 모델
- 부제(subtitle): 서로 다른 대화 페르소나를 유지하는 모델
- 내 역할(role): 일부 페르소나 학습 전담 · 최종 발표
- 팀 구성(teamSize): 5인 팀
- 성과·결과(result): 학회 프로젝트 최종 발표 · 팀 내부 평가서 최종 채택 모델이 최고 총점·평균 순위 (외부 수상·사용자 지표 없음)
- 기술 스킬(tags): Ko-gemma, LoRA, SFT, DPO
- 저장소(repo): (없음 → "프로젝트 기록")
- 이미지(image): (없음)
- 문제 제시(problem): 멀티턴 대화에서 모델이 서로 다른 두 페르소나를 일관되게 유지하도록, 프롬프트와 SFT·DPO 학습 조건을 비교했습니다.
- 사회 기여·경제적 이득(impact): (보완 필요)
- 핵심 기능(features):
  - 선호쌍 데이터 구성 | AI Hub 한국어 대화를 정제하고 GPT-4o mini로 페르소나별 응답을 생성해 chosen/rejected 선호쌍을 만들었습니다.
  - 6개 모델 비교 | Ko-gemma 기반 두 페르소나 × 세 학습 조건(프롬프트·SFT·DPO)을 조합한 6개 모델을 비교했습니다.
  - 평가 설계 | 8:1:1 분할·1,500개 평가 사례에 GPT-4o mini 평가(문맥·논리 30%, 문법 10%, 컨셉 유지 60%)와 사람 순위 평가를 적용했습니다.
- 트러블슈팅(troubleshooting):
  - 데이터 적합도 문제의식 | 데이터의 과제 적합도가 결과를 좌우한다는 점을 확인했고, 후속으로 평가자 편향·응답 길이·제시 순서 효과와 긴 대화 일반화를 검증 과제로 남겼습니다.
- 비고(note): 평가 설계와 결과는 팀의 기록입니다. 사람 평가의 응답자 수와 원점수에 대한 확인 없이 개선율을 제시하지 않았습니다.
- 링크(links):
  - 발표 영상 · 6th ADV 최종 발표 (에겐 테토 모델) | https://youtu.be/4EfPbqHBqwo
  - 발표 및 학습 기록 | https://app.notion.com/p/e389082a41fc8357ad3201fa4a604413
- 카드 성과 종류(outcome_kind): 팀 비교 실험
- 카드 성과 한 줄(outcome): 두 페르소나 × 세 학습 조건의 6개 모델 비교 · 일부 모델 학습과 최종 발표 담당

#### 4. Personal Port Color
- 구분(category): 팀 프로젝트 · 학회 컨퍼런스
- 대분류(major): AI, 개발
- 세부 분류(detail): LLM, NLP, 백엔드
- 기간(date): 2025
- 상태(status): 4인 팀장 · 컨퍼런스
- 기능적 이점 한 줄(benefitName): Personal Port Color — 투자 성향에 맞춰 종목 보고서를 만들어 주는 서비스
- 부제(subtitle): 사용자 성향에 따른 금융 보고서 생성
- 내 역할(role): 크롤링 · 파인튜닝 · 시연 · 발표 주도
- 팀 구성(teamSize): 4인 팀 (팀장)
- 성과·결과(result): D&A·X:AI·WINK 연합 컨퍼런스 발표 · 안정형·중립형·공격형 보고서 시연 (수상·사용자 지표 없음)
- 기술 스킬(tags): LLaMA, PEFT, RAG, Crawling
- 저장소(repo): https://github.com/molba2see/Personal-Port-Color
- 이미지(image): (없음)
- 문제 제시(problem): 보유 종목과 수량으로 투자 성향을 분류하고, 뉴스·재무 정보를 연결해 종목별 보고서를 생성하는 서비스를 만들었습니다.
- 사회 기여·경제적 이득(impact): 개인 투자자가 종목별 뉴스·재무 정보를 일일이 찾아 해석하는 부담을 줄이는 방향입니다. (투자 수익·판단 정확도는 검증하지 않음)
- 핵심 기능(features):
  - 데이터 수집·요약 | Nasdaq100 티커 기반 Yahoo Finance 뉴스·재무 정보를 수집하고 뉴스 본문을 GPT API로 요약해 벡터 DB에 저장했습니다.
  - 성향 분류 | 변동성·최대 낙폭·시장 민감도·산업 집중도 지표로 투자 성향을 분류했습니다.
  - 보고서 생성 | Llama-3-8B-Instruct에 성향·기업 정보·뉴스를 입력하고 보고서 구조를 지정해 생성했습니다.
- 트러블슈팅(troubleshooting):
  - 근거 일치 검증 과제 | 수치·인용 근거의 일치, 성향 조건 준수, 뉴스 시점 적절성을 따로 평가하고, 베이스/파인튜닝/검색결합 모델을 같은 조건에서 비교하는 것을 후속 과제로 정리했습니다.
- 비고(note): 제한된 기업 범위의 보고서 생성에 집중한 프로젝트이며, 투자 수익률 개선이나 금융 판단의 정확도를 검증한 결과는 아닙니다.
- 링크(links):
  - 프로젝트 코드 | https://github.com/molba2see/Personal-Port-Color
  - 최종 발표 PDF | https://drive.google.com/file/d/1_7gyQNyCLge4HwthdG3da3VPoyUkFMX1/view
  - 발표 영상 · 2025 D&X:W 컨퍼런스 | https://youtu.be/WF4iKWyuRB0
- 카드 성과 종류(outcome_kind): 서비스 시연 · 발표
- 카드 성과 한 줄(outcome): 성향별 종목 보고서 생성 시연 · 4인 팀장으로 연합 컨퍼런스 발표

#### 5. 한국수어 AI
- 구분(category): 팀 프로젝트 · 진행 중
- 대분류(major): AI
- 세부 분류(detail): NLP, CV, 머신러닝
- 기간(date): 2026
- 상태(status): 진행 중
- 기능적 이점 한 줄(benefitName): 한국수어 AI — 한국어를 수어 글로스와 동작으로 잇는 접근성 파이프라인
- 부제(subtitle): 한국어에서 글로스로, 글로스에서 동작으로
- 내 역할(role): 언어·모션 실험 파이프라인 구축
- 팀 구성(teamSize): (보완 필요)
- 성과·결과(result): (비움 → X)
- 기술 스킬(tags): ke-t5, LoRA, VQ-VAE, KSL
- 저장소(repo): https://github.com/molba2see/adv-pj-a
- 이미지(image): (없음)
- 문제 제시(problem): 한국어의 의미를 수어 글로스와 동작으로 연결하되, 언어 단계(단어 선택·어순)와 모션 단계(신체·손 표현)를 각각 검증할 수 있도록 파이프라인을 나눴습니다.
- 사회 기여·경제적 이득(impact): 청각장애인을 위한 수어 접근성을 높이는 방향입니다. (완성된 아바타 서비스·정확도 성과는 아직 아님)
- 핵심 기능(features):
  - 언어 모듈 | KETI-AIR/ke-t5-small 전체 SFT·LoRA 경로와 사전·유사 예시·문법서 RAG, 문법 자질 기반 검색과 유사 예시 제외 조건을 구성했습니다.
  - 모션 모듈 | 수어용 VQ-VAE와 T5 LoRA 학습·추론 경로를 두고, 신체·양손 67개 키포인트의 2D/3D 좌표를 출력합니다.
- 트러블슈팅(troubleshooting):
  - 검증 계획 | WER·Exact Match·token-F1으로 글로스 오류를 분석하고 검색 조건(없음·사전·예시·문법·전체)을 비교하며, 수어 사용자 검토로 동작 전달을 평가하는 것을 과제로 두었습니다.
- 비고(note): 코드와 실험 파이프라인을 구축하는 단계입니다. 글로스 정확도 향상이나 완성된 수어 아바타 서비스의 성과로 제시하지 않습니다.
- 링크(links):
  - 언어 파이프라인 | https://github.com/molba2see/adv-pj-a/blob/main/llm/README.md
  - 모션 학습 경로 | https://github.com/molba2see/adv-pj-a/blob/main/avatar/SIGN_MOTION_LORA.md
- 카드 성과 종류(outcome_kind): 파이프라인 구축 · 진행 중
- 카드 성과 한 줄(outcome): 글로스 SFT·LoRA·RAG 및 모션 학습 경로 구축 · 성능 검증 진행 전

#### 6. HS코드 분류 챗봇
- 구분(category): 대회·공모전
- 대분류(major): AI
- 세부 분류(detail): NLP, LLM
- 기간(date): 2025.04–07
- 상태(status): 경진대회 프로젝트
- 기능적 이점 한 줄(benefitName): HS코드 분류 챗봇 — 자연어 설명만으로 품목 HS코드를 찾아 주는 도우미
- 부제(subtitle): 관세 도메인 데이터를 활용한 분류 지원
- 내 역할(role): LLM 파인튜닝 · UX 설계
- 팀 구성(teamSize): (보완 필요)
- 성과·결과(result): (비움 → X)
- 기술 스킬(tags): Fine-tuning, Domain Data, UX
- 저장소(repo): (없음 → "프로젝트 기록")
- 이미지(image): (없음)
- 문제 제시(problem): 품목 분류에는 방대한 법 조항·판례 참고가 필요합니다. 사용자의 자연어 설명으로 HS코드 분류를 돕는 챗봇을 기획·구현했습니다.
- 사회 기여·경제적 이득(impact): 수출입 실무자·비전공자가 복잡한 관세 분류를 쉽게 접근하도록 돕는 방향입니다.
- 핵심 기능(features):
  - 도메인 파인튜닝 | 법 조항·판례를 활용해 LLM을 파인튜닝하고 비전공자용 입력·UX를 설계했습니다.
  - 공공데이터 설계 | 관세청 HS 부호·환율·품목별 수출입 수량·금액을 연결해 HS코드 추정, 예상 원가, 수입 추세 비교를 기획했습니다(원가·추세 비교는 기획 범위).
- 트러블슈팅(troubleshooting):
  - 불충분 입력 처리 과제 | HS코드 계층별 분류 정확도와 근거 문서 일치 평가, 입력이 불충분할 때 추가 질문을 생성하거나 판단을 유보하는 절차를 후속 과제로 정리했습니다.
- 비고(note): 프로젝트 참여와 구현 경험을 소개합니다. 확인되지 않은 정량 성능이나 경진대회 수상 실적은 추가하지 않았습니다.
- 링크(links):
  - 기획 및 데이터 검토 기록 | https://app.notion.com/p/1cb9082a41fc80188c2ef70021208e59
  - 공공데이터 서비스 설계 | https://app.notion.com/p/a119082a41fc82cc8da3016e825dbb72
- 카드 성과 종류(outcome_kind): 챗봇 구현
- 카드 성과 한 줄(outcome): HS코드 분류 지원 챗봇 완성 · 파인튜닝과 UX 담당

#### 7. Portfolio OS
- 구분(category): 개인 프로젝트
- 대분류(major): 개발
- 세부 분류(detail): 백엔드, CS
- 기간(date): 개인 프로젝트
- 상태(status): 개발 중
- 기능적 이점 한 줄(benefitName): Portfolio OS — 프로젝트·활동을 한 번 입력해 여러 문서로 재사용하는 데이터 API
- 부제(subtitle): 프로젝트와 활동을 재사용 가능한 데이터로
- 내 역할(role): 포트폴리오 데이터 모델 · API
- 팀 구성(teamSize): 개인 (1인)
- 성과·결과(result): (비움 → X)
- 기술 스킬(tags): FastAPI, SQLAlchemy, SQLite
- 저장소(repo): https://github.com/molba2see/portfolio-os
- 이미지(image): (없음)
- 문제 제시(problem): 포트폴리오 정보를 구조화해 README·CV 등 여러 출력에서 같은 데이터를 재사용하기 위한 개인 개발 프로젝트입니다.
- 사회 기여·경제적 이득(impact): (보완 필요)
- 핵심 기능(features):
  - CRUD API | FastAPI·SQLAlchemy 2·SQLite로 프로젝트·활동·교육·스킬 CRUD API와 공통 태그·타임스탬프, 상태 확인·대시보드 요약 엔드포인트를 구현했습니다.
  - 계층 분리 설계 | 데이터 모델과 서비스 계층을 분리해 여러 출력 형식이 같은 정보를 재사용하도록 설계했습니다.
- 트러블슈팅(troubleshooting):
  - (없음)
- 비고(note): 구현된 API와 예정된 연동·생성 기능을 구분한 개발 프로젝트입니다.
- 링크(links):
  - 프로젝트 코드 | https://github.com/molba2see/portfolio-os
- 카드 성과 종류(outcome_kind): API 구현
- 카드 성과 한 줄(outcome): 프로젝트·활동·교육 데이터 CRUD와 대시보드 요약 API 구현

#### 8. 날씨 빅데이터 콘테스트
- 구분(category): 대회·공모전
- 대분류(major): 빅데이터, AI
- 세부 분류(detail): 데이터분석, 머신러닝
- 기간(date): 2025.05–06
- 상태(status): 대회 참여 · 팀 모델 채택
- 기능적 이점 한 줄(benefitName): 날씨 빅데이터 콘테스트 — 기상 데이터로 일별 119 신고 수요를 예측
- 부제(subtitle): 기상 데이터로 일별 119 신고 수요 예측
- 내 역할(role): LightGBM 실험 · 튜닝 · 분석 방법 정리
- 팀 구성(teamSize): (보완 필요)
- 성과·결과(result): 본인 LightGBM 튜닝 기록 RMSE 0.77 · 팀 최종 공모안 RMSE 0.76 (최종 순위·수상 미확인)
- 기술 스킬(tags): LightGBM, Feature Selection, Tuning, RMSE
- 저장소(repo): (없음 → "프로젝트 기록")
- 이미지(image): (없음)
- 문제 제시(problem): 기상청 기상 데이터와 부산 119 신고 데이터를 결합해 일별 신고 수요를 예측하고 소방 자원 배치에 활용할 분석을 목표로 했습니다.
- 사회 기여·경제적 이득(impact): 소방 자원을 수요에 맞게 미리 배치하도록 돕는 공공 안전 방향입니다.
- 핵심 기능(features):
  - 모델 실험 | Random Forest·딥러닝·LightGBM 튜닝을 실험하고 변수 선택과 하이퍼파라미터 탐색, 최종 LightGBM 학습을 정리했습니다.
- 트러블슈팅(troubleshooting):
  - 검증 누수 점검 | 무작위 검증과 미래 시점 예측의 차이, 범주형 인코딩·변수 선택의 누수 여부를 점검해야 함을 확인했고, 인코딩 단계는 추가 확인이 필요해 일반화를 단정하지 않았습니다.
- 비고(note): RMSE는 노션에 저장된 실험 기록입니다. 최종 순위·수상과 공식 평가 점수는 확인되지 않았습니다.
- 링크(links):
  - 대회 작업 공간 | https://app.notion.com/p/1fd9082a41fc8071beb5e16cb2684cf5
  - 본인 LightGBM 실험 | https://app.notion.com/p/20e9082a41fc80ad8e3cd814644430ed
- 카드 성과 종류(outcome_kind): 저장된 실험 · 팀 채택
- 카드 성과 한 줄(outcome): 본인 LightGBM 튜닝 기록 RMSE 0.77 · 팀 채택 표시

#### 9. 스마트 해운물류 AI 챌린지
- 구분(category): 대회·공모전
- 대분류(major): 빅데이터, AI
- 세부 분류(detail): 데이터분석, 머신러닝
- 기간(date): 2025.09
- 상태(status): 대회 참여 · 4인 팀
- 기능적 이점 한 줄(benefitName): 스마트 해운물류 AI 챌린지 — 센서 신호로 설비의 비정상 작동을 진단
- 부제(subtitle): 이상신호 감지 기반 비정상 작동 진단
- 내 역할(role): RF·MLP·TabNet·FT-Transformer 실험
- 팀 구성(teamSize): 4인 팀
- 성과·결과(result): 본인 MLP 기록 public 0.81058 · TabNet 단일 폴드 public 0.80127 (검증·공개 평가 기록, 최종 성적 아님)
- 기술 스킬(tags): Tabular ML, Macro-F1, TabNet, FT-Transformer
- 저장소(repo): (없음 → "프로젝트 기록")
- 이미지(image): (없음)
- 문제 제시(problem): 센서 특성으로 21개 작동 상태를 분류하는 문제에서 트리 모델과 신경망의 검증·제출 결과를 비교했습니다.
- 사회 기여·경제적 이득(impact): (보완 필요)
- 핵심 기능(features):
  - 모델 비교 실험 | RF·Grid Search, MLP 튜닝, TabNet 폴드 선택, FT-Transformer 시드 변경 실험을 기록했습니다.
- 트러블슈팅(troubleshooting):
  - 검증-공개 점수 괴리 | 검증 점수가 높은 단일 폴드를 제출해도 공개 점수는 낮아질 수 있어, 폴드 선택·앙상블·시드 변화가 일반화에 미치는 영향을 비교했습니다.
- 비고(note): 팀원의 모델과 피처 설계를 모두 개인 성과로 계산하지 않았습니다. 일부 노션 첨부 블록은 읽을 수 없어 해당 구현의 세부 사항은 확정하지 않았습니다.
- 링크(links):
  - 대회 작업 공간 | https://app.notion.com/p/2679082a41fc80b39633feb961498dd3
  - 본인 MLP 기록 | https://app.notion.com/p/2719082a41fc80e79345d070ad79930a
  - 본인 TabNet 기록 | https://app.notion.com/p/2739082a41fc8027af57fcb74a78952e
- 카드 성과 종류(outcome_kind): 저장된 제출 실험
- 카드 성과 한 줄(outcome): 본인 MLP 기록 public 0.81058 · 폴드·시드별 검증과 제출 점수 비교

#### 10. KOPIS 빅데이터 공모전
- 구분(category): 대회·공모전
- 대분류(major): 빅데이터, AI
- 세부 분류(detail): 데이터분석, 추천시스템
- 기간(date): 2025.07
- 상태(status): 제5회 공모전 · 제안 설계
- 기능적 이점 한 줄(benefitName): KOPIS 빅데이터 공모전 — 대형 공연과 소규모 공연을 잇는 문화예술 패스권
- 부제(subtitle): 대형 공연과 소규모 공연을 연결하는 패스권
- 내 역할(role): 배경·필요성 · 데이터 활용·분석 방법 설계
- 팀 구성(teamSize): (보완 필요)
- 성과·결과(result): (비움 → X)
- 기술 스킬(tags): KOPIS, Text Embedding, Clustering, Service Design
- 저장소(repo): (없음 → "프로젝트 기록")
- 이미지(image): (없음)
- 문제 제시(problem): 공연예술통합전산망 데이터로 앵커 공연과 인근 서브 공연을 묶는 문화예술 패스 서비스를 제안했습니다.
- 사회 기여·경제적 이득(impact): 인기 공연의 수요를 소규모 공연으로 연결해 문화 접근성과 소규모 공연 매출을 함께 높이는 방향입니다.
- 핵심 기능(features):
  - 서비스 설계 | 공연명·장르·출연진을 임베딩하고 KMeans로 테마를, DBSCAN으로 위치 제약을 고려해 앵커 전후 3일·반경 40km로 서브 공연을 연결하는 구조를 제안했습니다.
- 트러블슈팅(troubleshooting):
  - (없음)
- 비고(note): 최종 회의의 제안 문서를 근거로 합니다. 완성된 서비스, 매출 개선이나 수상 결과는 확인되지 않았습니다.
- 링크(links):
  - 공모전 기록 | https://app.notion.com/p/22d9082a41fc80339519c256a93cd5f6
  - 최종 제안·개인 담당 부분 | https://app.notion.com/p/23a9082a41fc80beb740c3db7db429fd
- 카드 성과 종류(outcome_kind): 서비스 제안
- 카드 성과 한 줄(outcome): 공연 패스권 제안서의 배경·필요성과 분석 방법 설계 · 구현 성과와 구분

#### 11. 라프디 AI 에이전트
- 구분(category): 회사 프로젝트
- 대분류(major): AI, 개발
- 세부 분류(detail): AI에이전트, LLM, 백엔드
- 기간(date): 2026.08
- 상태(status): 구현 기록 · 코드 비공개
- 기능적 이점 한 줄(benefitName): 라프디 AI 에이전트 — 추천·문서 검색·제안서 생성을 잇는 업무 워크플로우
- 부제(subtitle): 추천·문서 검색·제안서 생성의 워크플로우
- 내 역할(role): 추천 추론 통합 · 에이전트 워크플로우
- 팀 구성(teamSize): (보완 필요)
- 성과·결과(result): (비움 → X)
- 기술 스킬(tags): Django, RAG, Recommendation, Workflow
- 저장소(repo): https://github.com/molba2see/lafd
- 이미지(image): assets/projects/agent.png
- 문제 제시(problem): 상품 추천과 브랜드 문서 검색, 제안서 생성이 연결되는 AI 워크플로우를 구성했습니다.
- 사회 기여·경제적 이득(impact): 제안서 작성과 상품 추천을 한 흐름으로 묶어 영업·마케팅 업무 시간을 줄이는 방향입니다.
- 핵심 기능(features):
  - 워크플로우 실행 | 플래너, 추천·제안서 서비스, 브랜드 문서 검색과 실행 경로를 Django ORM·분리 DB 라우터, React 화면·배포 구성으로 문서화했습니다.
  - 추천-생성 연결 | 기존 예측 점수 조회와 신규 상품 임베딩·유사도 검색을 두고, 선택한 추천 결과를 제안서 생성으로 연결했습니다.
- 트러블슈팅(troubleshooting):
  - 상태 관리·설명가능성 과제 | 추천 품질과 생성 문서의 근거 일치, 실행 실패·승인 흐름을 각각 평가하고, 연구 모델을 서비스에 넣을 때의 상태 관리·설명 가능성을 과제로 정리했습니다.
- 비고(note): 비공개 코드의 구조와 커밋을 근거로 기능을 요약했습니다. 고객 데이터·내부 문서·메일 내용은 포함하지 않았으며 운영 성능은 검증하지 않았습니다.
- 링크(links):
  - 개인 개발 코드 · 비공개 | https://github.com/molba2see/lafd
  - 조직 프로젝트 · 비공개 | https://github.com/yujalabs-dev/lafd-ai-agent
- 카드 성과 종류(outcome_kind): 워크플로우 구현
- 카드 성과 한 줄(outcome): 추천·브랜드 문서 검색·제안서 생성과 실행 상태 관리 경로 통합

#### 12. 모여락 · 음악 분석과 추천
- 구분(category): 팀 프로젝트
- 대분류(major): AI, 빅데이터
- 세부 분류(detail): 오디오, 추천시스템, 데이터분석
- 기간(date): 2026.08–11
- 상태(status): 팀 프로젝트 · 코드 비공개
- 기능적 이점 한 줄(benefitName): 모여락 — 곡 분석·합주 피드백과 곡·팀원 추천을 잇는 밴드 음악 AI
- 부제(subtitle): 곡 특징·합주 피드백부터 곡·팀원 추천까지
- 내 역할(role): 보컬·베이스 분석 · 통합·피드백 · 추천 로직 구현 기록
- 팀 구성(teamSize): (보완 필요)
- 성과·결과(result): 한 곡 전처리 132→35.4초 · 보지 않은 3곡 인위적 변화 11/11 탐지 · 동일 음원 3/3 후보 없음 (통제 평가, 실제 합주 정확도 아님)
- 기술 스킬(tags): Demucs, librosa, DTW, CLAP, MDAE
- 저장소(repo): https://github.com/D-X-W-Service-2/moyeorock-ai
- 이미지(image): (없음)
- 문제 제시(problem): 밴드의 곡 선택과 합주 연습을 연결하기 위해, 곡의 악기별 특징·난이도 후보를 추천 입력으로 제공하고 합주 뒤 다시 들어볼 구간과 근거를 제시합니다.
- 사회 기여·경제적 이득(impact): (보완 필요)
- 핵심 기능(features):
  - 다섯 악기 통합 전처리 | 보컬·베이스·드럼·건반·기타 결과를 JSON으로 통합하고, Demucs 6-stem 분리를 한 번 수행해 공유하며 독립 분석을 병렬 실행합니다.
  - 합주 피드백 | chroma·DTW로 원곡과 합주를 정렬하고 MFCC·RMS·onset·stem 에너지로 음 구성·누락·박자·밸런스 차이 후보를 찾아 근거 수치와 함께 제시합니다.
  - 곡·팀원 추천 | 곡 특성과 멤버의 장르·악기 선호를 연결해 개인 곡·팀 곡·팀원을 추천합니다. 기본 순위는 규칙 방식, MDAE(마스킹 듀얼타워)는 실험 경로로 분리했습니다. (2,000명 프로필·행동은 합성 데이터)
- 트러블슈팅(troubleshooting):
  - 정렬 실패 보류 | 라이브 비교에서 시간 정렬이 한 지점에 몰려 후보 28개가 생긴 사례에 정렬 품질 조건을 더해 review_required로 보류하고, 피아노 음표 오탐에는 독립 음향 차이가 같은 구간일 때만 후보를 표시하도록 했습니다.
  - 속도 최적화 | 동일 2분 14초 음원 처리 시간을 132초에서 35.4초로 줄였습니다(특정 환경 1회 측정). 4→6 stem 변경으로 특징값 차이가 생겨 별도 검증이 필요합니다.
- 비고(note): 통제 평가는 인위적 변화 기준이며 실제 합주 정확도가 아닙니다. 추천의 합성 데이터 결과를 실사용 성능으로 쓰지 않았고, 드럼·건반 등 다른 팀원 파트까지 개인 구현으로 합산하지 않았습니다. 작업 브랜치 문서 기준이며 main 병합·운영 배포로 간주하지 않습니다.
- 링크(links):
  - 본인 음악 분석 코드 · 비공개 | https://github.com/D-X-W-Service-2/moyeorock-ai/tree/main/eunjin
  - 추천 작업 브랜치 | https://github.com/D-X-W-Service-2/moyeorock-ai/tree/codex/backend-ai-api-20261111
  - 발표 영상 · 2026 D&X:W 컨퍼런스 | https://youtu.be/J99mc-nt1m4
- 카드 성과 종류(outcome_kind): 실측·통제 평가 · 추천
- 카드 성과 한 줄(outcome): 한 곡 전처리 132→35.4초, 인위적 변화 11/11 탐지 · 곡·팀원 추천 API 구성

#### 13. 모아 · 파일 라이프사이클 에이전트
- 구분(category): 팀 프로젝트
- 대분류(major): AI, 개발
- 세부 분류(detail): AI에이전트, CV, 백엔드
- 기간(date): 2026 가을
- 상태(status): 팀 프로젝트 · 시연 구현
- 기능적 이점 한 줄(benefitName): 모아 — 아이폰 캡처·강의자료를 맥에서 알아서 정리하는 로컬 에이전트
- 부제(subtitle): 아이폰 캡처와 강의자료를 맥에서 정리하는 로컬 에이전트
- 내 역할(role): 파일 분류 흐름 · Mac 에이전트와 웹 연동
- 팀 구성(teamSize): (보완 필요)
- 성과·결과(result): (비움 → X)
- 기술 스킬(tags): Qwen3-1.7B, macOS Vision, Django, iCloud Drive
- 저장소(repo): https://github.com/molba2see/KCC_agent
- 이미지(image): assets/projects/moa.png
- 문제 제시(problem): 다운로드·바탕화면에 쌓이는 강의자료·캡처·설치 파일을 매번 확인해 정리하는 반복 작업을 줄이려 했습니다.
- 사회 기여·경제적 이득(impact): (보완 필요)
- 핵심 기능(features):
  - 내용 기반 분류 | iCloud 캡처를 macOS Vision OCR·Qwen3-1.7B로 이름 짓고, 폴더 지침·문서 본문·다운로드 출처로 분류하며 처음 보는 강의실은 목적 폴더를 물어 규칙으로 기억합니다.
  - 승인·복구 | 애매한 파일은 모아 물어보고, 이동·설치 파일 보관은 기록을 남겨 되돌릴 수 있게 했습니다. Django API·Mac 브리지로 분류 대기·명령 기록·복구 상태를 보여 줍니다.
- 트러블슈팅(troubleshooting):
  - 권한·입력 검증 | 파일 속 지시문을 실행 지침으로 받아들이지 않도록 입력을 검증하고, 모델이 직접 삭제·셸 명령을 못 하게 권한을 나눴습니다.
- 비고(note): 저장소의 구현 및 시연 문서를 기준으로 정리했습니다. 실제 Mac 폴더와 iCloud 계정은 연결·권한 설정이 필요하며, 서비스 규모의 운영 성능은 주장하지 않습니다.
- 링크(links):
  - 프로젝트 코드와 시연 | https://github.com/molba2see/KCC_agent
- 카드 성과 종류(outcome_kind): 에이전트 시연
- 카드 성과 한 줄(outcome): 캡처·강의자료 분류, 사용자 승인과 되돌리기, 웹 상태 연결

#### 14. Hy! mate · 초보운전 동승 코치
- 구분(category): 팀 프로젝트
- 대분류(major): 개발
- 세부 분류(detail): 프론트엔드, CS
- 기간(date): 2026.11
- 상태(status): 5인 팀 · 차량용 앱 구현
- 기능적 이점 한 줄(benefitName): Hy! mate — 차량 신호로 초보운전을 조용히 코치하는 동승 앱
- 부제(subtitle): 차량 신호와 실도로 경로를 이용한 운전 연습 앱
- 내 역할(role): 앱 개발 · 차량 신호 기반 판정과 화면 구현
- 팀 구성(teamSize): 5인 팀
- 성과·결과(result): (비움 → X)
- 기술 스킬(tags): Kotlin, Jetpack Compose, Pleos Vehicle SDK, OSRM
- 저장소(repo): https://github.com/molba2see/Hymate
- 이미지(image): assets/projects/hymate.png
- 문제 제시(problem): 혼자 운전 연습을 하면 어떤 조작을 잘했는지 놓쳤는지 알기 어렵습니다. 주행 중 화면 조작을 요구하지 않고 차량 데이터로 연습을 돕는 방식을 택했습니다.
- 사회 기여·경제적 이득(impact): 초보운전자의 사고 위험을 줄이고 안전한 운전 습관을 돕는 방향입니다.
- 핵심 기능(features):
  - 실도로 판정·피드백 | OSRM·OpenStreetMap으로 실제 도로 경로를 탐색하고 회전·합류 지점을 판정에 연결합니다. 방향지시등·전조등·와이퍼·차속 등 신호를 읽어 정차 중 음성 피드백과 주차 후 리포트를 제공합니다.
- 트러블슈팅(troubleshooting):
  - 알 수 없는 신호 처리 | 차량이 모르는 상황이나 지원하지 않는 신호를 추측해 실패로 판정하지 않도록, 자가 확인으로 넘기고 오판에 이의를 제기할 수 있는 흐름을 설계했습니다.
  - 주행 중 개입 제한 | 주행 중에는 화면·음성 개입을 제한하고 정차 중 한 건의 피드백·주차 후 리포트로 학습을 돕도록 안전 범위를 나눴습니다.
- 비고(note): Pleos Connect Emulator에서 차량 신호를 조작하며 시연하는 프로젝트입니다. 실제 도로 주행이나 운전자 행동 개선 효과를 검증한 결과로 소개하지 않습니다.
- 링크(links):
  - 앱 코드와 화면 | https://github.com/molba2see/Hymate
- 카드 성과 종류(outcome_kind): 차량용 앱 구현
- 카드 성과 한 줄(outcome): 실도로 경로, 차량 신호 판정, 정차 피드백과 주행 리포트 구현

#### 15. 라프디 다중 플랫폼 크롤링
- 구분(category): 회사 프로젝트
- 대분류(major): 개발, 빅데이터
- 세부 분류(detail): 백엔드, 데이터분석
- 기간(date): 2026 · 회사 프로젝트
- 상태(status): 코드 비공개
- 기능적 이점 한 줄(benefitName): 라프디 다중 플랫폼 크롤링 — 인스타·유튜브·네이버 블로그를 한 스키마로 수집
- 부제(subtitle): 인스타·유튜브·네이버 블로그를 한 스키마로 수집
- 내 역할(role): 플랫폼별 수집기 · URL 정규화 · 공통 스키마 · 재개 처리
- 팀 구성(teamSize): (보완 필요)
- 성과·결과(result): (비움 → X)
- 기술 스킬(tags): Python, Apify, YouTube API, Playwright
- 저장소(repo): (없음 → "프로젝트 기록")
- 이미지(image): (없음)
- 문제 제시(problem): Instagram·YouTube·네이버 블로그의 프로필·최근 게시물을 같은 구조로 수집해 추천 데이터로 쓰는 파이프라인이 필요했습니다.
- 사회 기여·경제적 이득(impact): (보완 필요)
- 핵심 기능(features):
  - 플랫폼별 수집기 | crawling.py·common.py로 공통 흐름을 두고 instagram·youtube·naver_blog 수집기를 분리했습니다.
  - 정규화·재개 | URL 정규화와 공통 결과 스키마, 중간 저장과 done·error 출력 경로로 재개 가능하게 구성했습니다.
- 트러블슈팅(troubleshooting):
  - (없음)
- 비고(note): 비공개 회사 저장소의 구조와 문서를 근거로 요약했습니다. 고객 데이터·키·운영 성능은 포함·검증하지 않았습니다.
- 링크(links):
  - 수집·전처리 코드 · 비공개 | https://github.com/yujalabs-dev/lafd-data-processing
- 카드 성과 종류(outcome_kind): 데이터 파이프라인
- 카드 성과 한 줄(outcome): 3개 플랫폼 수집기, URL 정규화·공통 스키마·재개 처리와 오류 출력 경로 구성

#### 16. Chiikawa Todo · 먼작귀 할 일 노트
- 구분(category): 개인 프로젝트
- 대분류(major): 개발, AI
- 세부 분류(detail): 프론트엔드, 백엔드, 인프라, LLM
- 기간(date): 2026.11 · 개인 웹 앱
- 상태(status): 풀스택 웹 앱
- 기능적 이점 한 줄(benefitName): Chiikawa Todo — 폴더별 할 일을 자연어로 정리하는 먼작귀 테마 노트
- 부제(subtitle): Google 로그인·자연어 정리·토벌/제초 달력이 있는 할 일 앱
- 내 역할(role): 기획·프론트엔드·백엔드·배포 (개인)
- 팀 구성(teamSize): 개인 (1인)
- 성과·결과(result): (비움 → X)
- 기술 스킬(tags): Next.js, TypeScript, Drizzle ORM, Cloudflare Workers, Google OAuth, OpenAI
- 저장소(repo): (없음 → "프로젝트 기록")
- 이미지(image): (없음)
- 문제 제시(problem): 할 일을 폴더로 나눠 관리하고 싶지만 매번 수동으로 분류·정리하는 게 번거롭습니다. 자연어로 적으면 폴더별로 정리되고, 반복 활동은 달력으로 보여 주는 먼작귀 테마 할 일 노트를 만들었습니다.
- 사회 기여·경제적 이득(impact): (보완 필요)
- 핵심 기능(features):
  - 폴더별 할 일 노트 | 할 일을 폴더로 나눠 관리하고, 폴더별 에이전트로 항목을 정리합니다.
  - 자연어 정리 | 자연어로 적은 내용을 AI(OpenAI)로 할 일 항목으로 정리합니다.
  - Google 로그인 | Google OAuth로 로그인해 사용자별 데이터를 관리합니다.
  - 토벌·제초 달력 | 먼작귀 세계관의 토벌·제초 같은 반복 활동을 달력으로 보여 줍니다.
- 트러블슈팅(troubleshooting):
  - (없음)
- 비고(note): 비공개 저장소의 구성·파일을 근거로 요약했습니다. Next.js·Drizzle ORM·Cloudflare Workers/EC2 배포 경로가 있으며, 이번에 앱 실행·동작 검증을 새로 수행하지는 않았습니다. 개인 토이 프로젝트입니다.
- 링크(links):
  - 앱 코드 · 비공개 | https://github.com/molba2see/chiikawa-todo
- 카드 성과 종류(outcome_kind): 풀스택 웹 앱 구현
- 카드 성과 한 줄(outcome): 폴더별 할 일·자연어 정리·Google 로그인·토벌/제초 달력을 갖춘 먼작귀 테마 할 일 앱 구현

### 연구·논문 (2)

#### 1. MDAE · 양측 콜드스타트 추천 논문
- 대분류(major): AI
- 세부 분류(detail): 추천시스템, 머신러닝
- 기간(date): 2026 · 심사 중
- 상태(status): ESWA 투고 · 심사 중 (Under Review)
- 부제(subtitle): 마스킹 듀얼타워 오토엔코더와 선행연구 재현
- 내 역할(role): 원고·평가 검토 · 모델 재현 · 공통 실행기·임베딩 추론 · 발표와 Figure
- 기술 스킬(tags): Masked Autoencoder, Two-Tower, BGE-M3, HGIB, RecBole-PJF, Cold-start
- 저장소(repo): https://github.com/molba2see/hgib
- 이미지(image): assets/projects/mdae.png
- 요약(summary): 인플루언서와 제품 양측이 모두 신규인 콜드스타트 상황에서 마스킹 듀얼타워 오토엔코더로 공유 표현을 학습해 매칭하는 추천 논문 작업과, 그 선행연구로서 행동 그래프·텍스트 기반 추천모델을 매칭 도메인에 재현·비교한 기록입니다.
- 섹션(sections):
  - 연구 질문 | 행동 로그가 거의 없는 신규 인플루언서와 신규 제품에도 텍스트·범주·수치 특성과 공유 투영으로 유효한 매칭 점수를 만들 수 있는지를 다룹니다.
  - 제안 개요 · 원고 기준 | 수치·범주·텍스트 특성을 인코딩하는 듀얼타워에 마스킹 오토인코더를 결합하고, 두 개의 공유 projection과 양방향 BPR로 인플루언서↔제품 선호를 함께 학습하는 구조입니다.
  - 개인 기여 | 한·영 원고 검토와 문단별 정리, 전처리·마스킹·공유 투영·양방향 BPR·평가 조건 설명, 모델 구조·결과표 Figure 제작과 발표·패널토크 준비를 맡았습니다. 선행연구 재현에서는 HGIB 도메인 적용, 공통 실행기와 임베딩 추론 경로 구성을 담당했습니다.
  - 선행연구 재현 · 베이스라인 | 조회·상세 확인·지원·홍보·주문 등 여러 행동을 보조 그래프로, 승인된 지원을 목표 신호로 두는 매칭 문제에 HGIB를 적용했습니다. link_d 로더가 쇼핑몰을 사용자 노드, 인플루언서를 아이템 노드로 구성하고 소개·카테고리·제목·캡션·해시태그를 BGE-M3로 인코딩합니다. RecBole-PJF 기반으로 BPR·NeuMF·LightGCN을 비교했고, 2026-08-10 단일 실행 Test Recall@5는 BPR 0.2653 / NeuMF 0.2097 / LightGCN 0.2283으로 기록됐습니다.
  - 공통 실행 · 추론 경로 | HGIB·MBCGCN·RecBole을 공통 run.py에서 실행하도록 구성하고, MBCGCN 입력 변환과 RecBole atomic 파일 생성 경로를 정리했습니다. 별도 추론 모듈은 인플루언서·상품의 수치·범주·텍스트 특성을 결합해 MaskedAEEncoder 임베딩을 산출합니다.
  - 산출물 | 영어·한국어 원고, 그림 후보 19개와 편집용 자료, 고유 참고 논문 67편의 조사 기록을 정리했습니다. Cold–Cold 평가와 공유 projection은 현재 원고 기준으로 구분해 과거 초안 수치와 합산하지 않았습니다.
  - 평가의 범위 | 재현 저장소 기본 설정은 사용자별 80/10/10 무작위 분할, uni20 샘플링, seed 2020, Recall@5 기반 모델 선택입니다. 실행 시 설정이 덮어써질 수 있어 단일 실행 결과를 다른 조건이나 전체 후보 랭킹과 직접 비교하지 않았습니다.
  - 남은 연구 질문 | 신규 인플루언서와 시간 순서 분할에서도 텍스트·그래프 결합의 이득이 유지되는지 검증하고 싶습니다. 행동 채널·특성을 각각 제거하는 실험과 반복 시드의 평균·분산 보고를 계획하고 있습니다.
- 비고(note): 현재 Expert Systems with Applications(ESWA)에 투고되어 심사 중(under review)입니다. 게재 확정 전이며 최종 저자 순서·게재 여부는 확정되지 않았습니다. HGIB·MBCGCN은 선행연구 코드 기반 재현·적용이며 원 논문의 모델 제안이나 게재 실적을 개인 성과로 주장하지 않습니다. 수치는 저장된 단일 실행 기록으로 재실행·재검증하지 않았습니다.
- 링크(links):
  - 언론 보도 · 전자신문 (오랩실 세미나 발표) | https://www.etnews.com/20261106000047
  - HGIB 코드 | https://github.com/molba2see/hgib
  - 베이스라인 결과 CSV | https://github.com/molba2see/RecBole/blob/main/results/full_run_retry/model_results.csv
  - 기본 평가 설정 | https://github.com/molba2see/RecBole/blob/main/recbole_pjf/properties/overall.yaml
  - 통합 모델 실행 코드 · 비공개 | https://github.com/molba2see/model_inference
  - 임베딩 추론 모듈 · 비공개 | https://github.com/molba2see/inference
  - 연구·Figure 작업 자료 · 비공개 | https://github.com/molba2see/lafd2
- 성과 종류(outcome_kind): 원고 투고·심사 중 · 선행연구 재현
- 성과 한 줄(outcome): 한·영 원고·그림 후보 19개·참고 논문 67편 · HGIB 도메인 적용과 3개 베이스라인 비교·공통 실행·추론 경로 구성 (ESWA 투고 후 심사 중)

#### 2. FedUF · 연합 순차추천 언러닝 논문
- 대분류(major): AI
- 세부 분류(detail): 추천시스템, 머신러닝
- 기간(date): 2026.10–11 · 작성 중
- 상태(status): 원고 작성 중 · 실험·선행연구 검토
- 부제(subtitle): 탈퇴 사용자·삭제 구매의 흔적을 지우는 언러닝
- 내 역할(role): 연구 자료·실험 결과 검토 · 문헌 조사 · 평가 해석
- 기술 스킬(tags): Federated Learning, SASRec, Machine Unlearning, Membership Inference
- 저장소(repo): (없음)
- 이미지(image): (없음)
- 요약(summary): 연합 순차추천 모델에서 탈퇴한 사용자나 삭제된 구매의 흔적을 줄이는 언러닝(FedUF, Federated Uprooting of Footprints) 연구입니다. 삭제 사용자의 기울기로 고른 아이템 임베딩과 시퀀스 인코더를 함께 편집하고 남은 사용자로 보수 학습합니다.
- 섹션(sections):
  - 연구 질문 | 중앙 서버가 원본 데이터를 보지 못하는 연합 환경에서, 특정 사용자·구매 흔적을 전체 재학습 없이 제거하면서 남은 사용자 성능을 지킬 수 있는지를 다룹니다.
  - 제안 개요 · 원고 기준 | 삭제 사용자의 기울기로 영향이 큰 아이템 임베딩 행을 고르고 시퀀스 인코더와 함께 편집한 뒤 남은 사용자로 보수적으로 재학습하는 흔적 기반 언러닝 절차입니다. 초기 원고 제목은 ‘Where Do Deleted Users Hide? …’이며 최종 제목은 미확정입니다.
  - 개인 기여 | 제안서·사전등록·MAIN/MAIN2 실험과 추가 공격·대조 자료를 검토하고, 타깃 외 선행연구 조사, 연합학습 라운드·epoch, 공격 AUC 해석 등 평가 해석을 정리했습니다.
  - 평가 축 · 수치 비공개 | 사용자 삭제 성공률, 망각까지의 정지 라운드, U-LiRA 같은 멤버십 추론 공격 AUC로 ‘잊었는지’를 측정하는 실험·분석이 있습니다. 구체 수치는 초안별로 달라 비공개 기록으로 두었고, 저장된 분석 보고서 기준이며 재실행하지 않았습니다.
  - 남은 쟁점 | 약한 망각 기준의 빠른 회복과 재학습 모델과의 구별 불가능성은 다릅니다. 강한 공격·추가 학습 후 재부상, 로컬 다중 스텝, 구매 한 건 삭제에서의 한계가 남아 있습니다.
- 비고(note): 작성 중인 논문입니다. 코드 작성 분담·저자 등재·순서·투고 여부는 확정하지 않았고, 과거 초안의 저자 표기를 현재 저자 명단으로 간주하지 않았습니다. 저장된 분석·원고 자료 기준 요약입니다.
- 링크(links):
  - (없음)
- 성과 종류(outcome_kind): 원고·실험 검토
- 성과 한 줄(outcome): 제안·사전등록·실험·선행연구로 이어지는 자료 검토와 평가 해석 · 저장된 분석 기준, 투고·게재 미확정

### 논문 리뷰 (Research 탭 · "논문 리뷰" 세그먼트)
> 데이터 출처: `data/reviews.json` (사이트에서 영상/글 칩으로 자동 렌더링).

- **논문 리뷰 · 영상 & 블로그** (X:AI · galaxyou.tistory.com) — 학회에서 읽고 발표한 논문 22편 (발표 영상 7편, 블로그 정리 글 20편)
  - CV·검출: ResNet · Inception · U-Net · SPPNet · Fast R-CNN · YOLO · Faster R-CNN · RetinaNet · Mask R-CNN
  - 생성·표현: VAE · GAN
  - NLP·LLM: Transformer · GPT · BERT · Seq2Seq · T5 · ELECTRA · BART · GPT-3 · RAG · DSPy · Alpaca

> 학회 세션 강의(발표자) 영상은 → 05 활동 섹션의 해당 학회(X:AI·D&A) 카드로, 컨퍼런스·프로젝트 발표 영상은 → 02 해당 프로젝트(페르소나·Personal Port Color·모여락) 링크로 이동했습니다. FedUF 선행연구 리뷰 그룹은 제외했습니다.

## 03 / EXPERIMENT NOTE — 결과를 기록하고, 조건을 함께 읽습니다.
부제: 추천 베이스라인의 저장된 단일 실행 기록. 수치의 차이와 실험의 범위를 함께 살펴봅니다.

- 라벨: LINKD_DATA · 2026.08.10
- 제목: 추천 베이스라인 비교
- 본문: 이 실행에서는 BPR의 Recall@5와 NDCG@5가 다른 두 모델보다 높았습니다. 특정 실행의 관찰이며, 모델의 일반적인 우열을 의미하지 않습니다.
- 기본 분할 설정: 사용자별 80 / 10 / 10
- 기본 평가 설정: uni20 · seed 2020
- 모델 선택 지표: Recall@5
- 주의: 저장소 기본 설정 기준이며 실행 시 변경될 수 있습니다. 반복 시드 평균이나 전체 후보 랭킹 결과와 직접 비교하지 않습니다.
- 원본 결과 CSV: https://github.com/molba2see/RecBole/blob/main/results/full_run_retry/model_results.csv
- 차트 값 (Recall@5 / NDCG@5 / MRR@5):
  - BPR: 0.2653 / 0.2099 / 0.2149
  - NeuMF: 0.2097 / 0.1690 / 0.1786
  - LightGCN: 0.2283 / 0.1883 / 0.2017

## 04 / JOURNEY — 배우고, 만들고, 함께 성장해 왔습니다.
인트로: AI빅데이터융합경영학과와 소프트웨어 복수전공을 바탕으로, 학회 프로젝트에서 산학협력과 연구 실험까지 경험을 넓혔습니다.

- **2026 · 산학협력에서 연구 실험으로** — Pickple 캡스톤 금상 팀 참여. 라프디 현장실습과 추천모델 재현·추론 모듈, AI 에이전트 개발. 모여락 음악 특징 분석과 한국수어 AI 파이프라인 구축. _(RECOMMENDATION · DEPLOYMENT · ACCESSIBILITY)_
- **2025 · 언어모델을 직접 학습하고 발표하다** — 페르소나 파인튜닝, HS코드 챗봇, 날씨·해운물류·KOPIS 대회 참여, Personal Port Color 팀장. 손말사랑회 부회장 취임. X:AI Base·ADV 수강 후 운영진 기획 운영. _(LLM · RESEARCH STUDY · TEAM LEAD)_
- **2024 · 데이터 분석과 학회 운영** — 손말사랑회 활동 시작. D&A Basic Session 수강과 Python 게임 구현 스터디. 2024년 11월부터 2025년 11월까지 홍보 팀장으로 활동. _(DATA ANALYSIS · COMMUNITY)_
- **2023 · 국민대학교 입학** — AI빅데이터융합경영학과 입학. 국민대학교 입학처 드림멘토 10기 활동을 2025년 2월까지 이어갔습니다. _(EDUCATION · MENTORING)_

## 05 / ACTIVITIES & CERTIFICATIONS — 함께 배우는 커뮤니티, 꾸준히 쌓은 기초 역량.
부제: 학회 운영과 대외 활동, 데이터와 SQL의 기초를 다진 자격 이력입니다.

### 활동
- **손말사랑회** (수어동아리) — 부회장 · 2년 임기 · 2024년부터 활동 · 2025년부터 부회장
  - 수어동아리 활동을 꾸준히 이어오며 부회장을 맡고 있습니다. 한국수어 AI 프로젝트와 함께 수어에 대한 관심과 대학생활을 소개합니다. _[수어, 동아리 부회장]_
- **X:AI** (국민대학교 인공지능 학회) — 운영진 · 기획 운영 · 2025.11.16 – 현재
  - Base·ADV 세션 참여에 이어 운영진으로 기획 운영을 맡고 있습니다. 학회 프로젝트에서는 페르소나 파인튜닝과 최종 발표를 경험했습니다. _[학회 운영, AI 프로젝트]_
  - 강의 영상(발표자): Computer Vision — 7기 DEEP PREVIEW 2주차 | https://youtu.be/Zb6VLXjArog
- **D&A** (국민대학교 빅데이터 분석 학회) — 운영진 · 홍보 팀장 · 2024.11.18 – 2025.11.15
  - Basic 세션을 수강한 뒤 홍보 팀장으로 활동했습니다. D&A·X:AI·WINK 연합 컨퍼런스에서는 Personal Port Color의 LLM 팀장으로 개발과 발표를 주도했습니다. _[홍보 팀장, 연합 컨퍼런스]_
  - 강의 영상(발표자): ResNet·GoogLeNet 리뷰 (Deep 6차시) | https://youtu.be/A5_XWvtZouY
  - 강의 영상(발표자): Python 객체지향·클래스·모듈 (Basic 3차시) | https://youtu.be/jujD8GTh4Qg
- **드림멘토 10기** (국민대학교 입학처) — 드림멘토 · 2023.03.28 – 2025.02.12
  - 입학 후 국민대학교 입학처 드림멘토 10기로 활동하며 학업과 대외 활동을 함께 이어갔습니다. _[대외 활동, 드림멘토]_

### 학회 교육 이력
- D&A Basic Session — 2024.03.05 – 2024.06.10
- X:AI Base · ADV Session — 2025.03.05 – 2025.08.20

### 자격증 (한국데이터산업진흥원)
- **ADsP** 데이터분석 준전문가 — 제40회 · 2024.03.22 취득
- **SQLD** SQL 개발자 — 제56회 · 2025.04.04 취득

## 06 / DOCUMENTS — 자세한 기록은 문서로
설명: 프로젝트별 연구 질문과 기여를 담은 포트폴리오, 학력과 경험을 정리한 CV를 내려받을 수 있습니다.
_연구 포트폴리오 PDF는 10월 10일 갱신본, CV와 Word 파일은 10월 9일 작성본._

- 연구 포트폴리오 — 15쪽 · PDF 2026.10.10 / Word 2026.10.09 (assets/research-portfolio.pdf, .docx)
- 연구 CV — 2쪽 · 2026.10.09 작성본 (assets/research-cv.pdf, .docx)

## CONTACT — 연구에 관한 대화를 기다립니다.
- 설명: 추천시스템, 언어모델, 접근성을 위한 AI에 관심이 있습니다.
- 이메일: molba2see@gmail.com
- GitHub: https://github.com/molba2see

## 푸터
- EUNJIN LEE · Research Portfolio · 2026.11
