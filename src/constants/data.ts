export interface Problem {
  title: string;
  problem: string;
  solution: string;
}

export interface CaseStudy {
  title: string;
  overview?: string;
  problem: string;
  contributions?: string[];
  execution: string[];
  results: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tags: string[];
  description: string;
  problems: Problem[];
  period?: string;
  role?: string;
  caseStudies?: CaseStudy[];
  demo?: string;
  links?: {
    label: string;
    href: string;
    icon: "github" | "youtube" | "apple" | "googlePlay" | "globe" | "team";
  }[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const projects: Project[] = [
  {
    id: "finders",
    title: "Finders",
    subtitle: "필름 카메라 사용자를 위한 통합 플랫폼",
    tags: [
      "React 19",
      "TypeScript",
      "Vite",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS v4",
      "Capacitor 8",
      "Spring Boot",
    ],
    description:
      "React로 손상 부위를 표시하는 편집 화면을 만들고, Spring Boot로 복원 요청부터 결과 저장까지 구현했습니다. \n손상 부위 밖의 장면까지 바뀌는 문제를 발견해 모델을 교체하고 원본과 복원본을 비교했습니다.",
    period: "2025.12 - 진행 중 / 웹 프론트엔드 4인",
    role: "메인 페이지 / AI 사진 복원(React, Spring Boot) / Capacitor iOS 패키징",
    problems: [],
    links: [
      {
        label: "GitHub",
        icon: "github",
        href: "https://github.com/Finders-Official/FE",
      },
      {
        label: "시연영상",
        icon: "youtube",
        href: "https://youtu.be/qSl4fJkRPK4",
      },
      {
        label: "iOS App Store",
        icon: "apple",
        href: "https://apps.apple.com/kr/app/finders/id6775152930",
      },
      {
        label: "Google Play Store",
        icon: "googlePlay",
        href: "https://play.google.com/store/apps/details?id=com.finders",
      },
    ],
    caseStudies: [
      {
        title: "사진 복원 편집 화면과 마스크 좌표 변환",
        problem:
          "화면에서 손가락으로 칠한 부위와 원본 사진에서 복원할 부위가 정확히 일치해야 했습니다.",
        execution: [
          "화면 표시 크기는 유지하고 캔버스 내부 해상도를 기기 픽셀 비율(DPR)에 맞췄습니다. 예를 들어 표시 폭이 300px이고 DPR이 2이면 내부 버퍼를 600px로 설정하고, 그리기 좌표계에도 2배 변환을 적용해 터치 좌표를 그대로 사용했습니다.",
          "사진은 object-fit: contain으로 비율을 유지해 표시했습니다. 마스크를 만들 때는 이미지와 캔버스의 시작 위치 차이를 보정한 뒤, 화면에서 그린 경로를 출력 크기에 맞춰 변환했습니다. 원본 해상도 기준 마스크의 긴 변은 최대 4096px로 제한했습니다.",
        ],
        results: [
          "사진 비율이 달라도 편집 화면에서 사용자가 칠한 영역이 원본 사진의 같은 위치에 복원용 마스크로 표시되도록 했습니다.",
        ],
      },
      {
        title: "모바일 사진 복원 오류 해결과 서비스 기능 개발",
        problem:
          "Android에서는 ‘생성하기’ 버튼을 눌러도 원본 사진과 마스크 이미지를 업로드할 준비 단계에서 오류가 발생해 복원을 시작할 수 없었습니다. iOS Safari에서는 저장 완료 화면에 복원한 사진이 표시되지 않는 경우가 있었습니다. 노치가 있는 iPhone에서는 같은 화면의 뒤로가기·공유 버튼이 상태 표시줄과 겹쳐 누를 수 없었습니다.",
        execution: [
          "‘생성하기’ 버튼을 눌렀을 때 갤러리 원본을 다시 읽지 못하는 문제를 해결하기 위해, 사진을 선택하는 즉시 파일 데이터를 읽어 Blob으로 복사했습니다.",
          "원본과 마스크를 병렬로 업로드할 때 같은 폴더를 동시에 생성하려다 충돌했습니다. 두 임시 파일을 기존 캐시 폴더에 바로 저장하도록 수정했습니다.",
          "iOS Safari에서 저장 완료 화면에 복원본이 표시되지 않는 문제를 해결하기 위해, 이미지 데이터를 받아 미리보기용 Blob URL로 표시했습니다.",
          "노치가 있는 iPhone에서 뒤로가기·공유 버튼이 상태 표시줄과 겹치는 문제를 확인했습니다. 저장 완료 화면에 기기의 상단 안전 영역만큼 여백을 적용해 두 버튼을 누를 수 있도록 했습니다.",
        ],
        results: [
          "Android에서는 Pixel 8 에뮬레이터에서 사진 선택부터 원본·마스크 업로드, 복원 완료까지 정상 동작을 확인했습니다.",
          "iOS에서는 저장 완료 화면에 복원본이 표시되고, 상단의 뒤로가기·공유 버튼을 누를 수 있게 됐습니다.",
        ],
        contributions: [
          "인기 현상소 조회를 훅으로 분리하고 현상소 공지를 매장 상세로 연결했습니다. 상세 화면에서 돌아오면 MutationObserver로 갤러리 카드가 DOM에 추가되는 시점을 감지하고, 저장해 둔 카드 ID와 카드 내 오프셋을 기준으로 scrollLeft를 조정해 이전 위치를 복원했습니다.",
          "커뮤니티 상세에서 누른 좋아요가 메인 미리보기에도 반영되도록 두 화면의 캐시를 갱신했습니다.",
          "탭바 높이에 기기별 하단 안전 영역을 반영하고 토스트와 플로팅 버튼의 위치를 맞췄습니다.",
          "Capacitor iOS 프로젝트를 초기화하고 카카오 네이티브 로그인 SDK와 FCM 등록 토큰 브리지를 연동했습니다.",
        ],
      },
      {
        title: "AI 사진 복원 요청부터 결과 저장까지",
        overview:
          "회원별 요청 저장 → Replicate 호출 → Webhook 수신 → 상태·경로 갱신\n서버는 외부 AI의 완료 알림을 받으면 회원별 복원 요청의 상태와 결과 이미지 경로를 저장했습니다. 편집 화면에서는 요청 ID로 상태를 조회하고, 복원이 끝나면 사용자가 원본과 복원본을 비교할 수 있도록 했습니다.",
        problem:
          "개발 환경에서 SUPIR로 복원한 사진을 원본과 비교하니 손상된 영역 밖의 장면까지 달라졌습니다. 결과 주소가 문자열로 오면 목록만 처리하던 서버가 HTTP 400을 반환해 복원본이 표시되지 않았습니다.",
        execution: [
          "복원할 부분과 보존할 부분을 문장으로 지정할 수 있는 FLUX Kontext Pro로 모델을 교체했습니다.",
          "편집 화면의 API 형식은 유지하고 서버에서 모델 입력값과 호출 경로를 변경했습니다.",
          "결과 주소가 목록이면 첫 번째 항목을, 문자열이면 해당 값을 읽어 저장하도록 수정했습니다.",
        ],
        results: [
          "교체 후 원본과 복원본을 다시 비교해 하얗게 번진 부분이 줄고 원래 장면과 분위기가 유지되는 것을 확인했습니다.",
          "결과 주소가 문자열과 목록 중 어느 형식으로 와도 편집 화면에 복원본이 표시됐습니다.",
        ],
      },
    ],
  },
  {
    id: "umc-product",
    title: "UMC Product",
    subtitle: "약 700명의 UMC 회원을 위한 동아리 운영 플랫폼",
    tags: [
      "React 19",
      "TypeScript",
      "TanStack Router/Query",
      "Zustand",
      "Tailwind CSS v4",
      "Vitest",
    ],
    description:
      "코드 의존성 규칙 위반을 155건에서 15건으로 줄이고, 새 역방향 참조를 검사하는 CI를 도입했습니다.\n소개 페이지의 초기 전송량을 1,440KB에서 423KB로 줄여 Lighthouse 모바일 점수를 57점에서 80점으로 높였습니다.",
    period: "2026.03 - 2026.08 / 웹 프론트엔드 4인",
    role: "지원 현황 / 매칭 현황 / 매칭 기간 설정 페이지, 소개 랜딩페이지,\n코드베이스 FSD 재구조화 주도",
    problems: [],
    links: [
      {
        label: "GitHub",
        icon: "github",
        href: "https://github.com/UMC-PRODUCT/umc-product-web-v2",
      },
      {
        label: "UMC 소개",
        icon: "globe",
        href: "https://university.neordinary.com/",
      },
      {
        label: "2기 Web팀",
        icon: "team",
        href: "https://university.neordinary.com/about/umc-product?generation=2&team=web",
      },
    ],
    caseStudies: [
      {
        title: "공용 코드의 의존 방향 정리와 CI 검사 자동화",
        problem:
          "여러 기능이 함께 쓰는 HTTP 모듈이 로그인 기능의 인증 저장소를 직접 참조했습니다. 인증 방식이 바뀌면 공용 코드까지 수정해야 했고, 여러 화면에서 쓰는 회원 정보도 로그인 기능에 섞여 있었습니다.",
        execution: [
          "eslint-plugin-boundaries로 기존 위반 155건을 확인하고 공용 코드의 인증 의존성을 분리했습니다.",
          "팀원의 리뷰를 반영해 역방향 참조와 같은 레이어 간 참조를 나눠 집계하는 스크립트를 CI에 연결했습니다.",
        ],
        results: [
          "전체 위반을 155건에서 15건으로 줄였습니다. 남은 15건은 모두 같은 레이어 간 참조였습니다. 레이어 간 역방향 참조는 0건이었습니다.",
          "역방향 참조가 한 건이라도 생기면 전체 건수가 줄어도 병합 전에 CI 검사가 실패하도록 했습니다.",
        ],
      },
      {
        title: "소개 페이지 초기 로딩 성능 최적화",
        problem:
          "신규 회원 모집을 앞두고 소개 페이지의 초기 로딩 속도를 측정했습니다. 초기 전송량은 1,440KB였고 Lighthouse 모바일 성능 점수는 57점이었습니다.",
        execution: [
          "SUIT 폰트를 624KB에서 17KB로 줄이고 학교 로고 21개에 지연 로딩을 적용했습니다.",
          "WebP 로고가 JS에 포함되면서 전송량이 423KB에서 598KB로 늘어, 로고만 인라인 대상에서 제외했습니다.",
          "소개 페이지 주소 변경에 맞춰 사이트맵과 공개 페이지 프리렌더 대상 경로도 수정했습니다.",
        ],
        results: [
          "첫 콘텐츠 표시(FCP)는 8.41초에서 3.76초로, 최대 콘텐츠 표시(LCP)는 9.18초에서 3.76초로 단축했습니다.",
          "로컬 프리뷰에서 Lighthouse 모바일 설정으로 3회 측정한 결과, 초기 전송량은 1,440KB에서 423KB로 줄었고 성능 점수는 57점에서 80점으로 올랐습니다.",
        ],
      },
    ],
  },
  {
    id: "vitacheck",
    title: "VitaCheck",
    subtitle: "영양제 추천 서비스",
    tags: [
      "React",
      "TypeScript",
      "Firebase Cloud Messaging",
      "GitHub Actions",
      "S3 + CloudFront",
    ],
    description:
      "OAuth 인증과 토큰 재발급을 구현하고 AWS 배포를 자동화했습니다.\niOS PWA와 Android, 데스크톱 환경에서 웹푸시 수신을 확인했습니다.",
    period: "2025.05 - 2026.01 / 웹 프론트엔드 5인",
    role: "인증(자체 로그인, 소셜 로그인, 약관 동의), 웹푸시 알림,\nPWA, 배포 파이프라인",
    problems: [],
    links: [
      {
        label: "GitHub",
        icon: "github",
        href: "https://github.com/VitaCheck/vitacheck-fe",
      },
    ],
    caseStudies: [
      {
        title: "iOS 웹푸시",
        problem:
          "조합 결과를 푸시로 알려야 했지만 iOS Safari는 브라우저 탭에서 웹푸시를 지원하지 않았습니다. 홈 화면에 추가된 PWA 상태에서만 권한 요청이 가능해 플랫폼별 진입 경로가 달랐습니다.",
        execution: [
          "iOS는 navigator.standalone 또는 display-mode: standalone으로 홈 화면에서 독립 실행했는지 확인했습니다.",
          "푸시 지원과 알림 권한을 확인한 뒤 서비스 워커를 등록하고, 구독 주소와 키를 서버에 전달했습니다.",
          "Android·데스크톱은 FCM 토큰을 등록하고 알림 클릭 시 목적지로 이동하도록 했습니다.",
        ],
        results: [
          "iOS PWA, Android, 데스크톱에서 푸시 알림 수신을 확인했습니다.",
          "iOS에서는 홈 화면에서 PWA로 실행했는지에 따라 홈 화면 추가 안내와 알림 권한 요청을 구분했습니다.",
        ],
      },
      {
        title: "소셜 인증, 토큰 재발급과 배포",
        problem:
          "자체 가입과 소셜 가입의 인증 수단·필수 정보는 달랐지만, 완료 후 로그인 상태와 후속 동작은 같아야 했습니다. 브랜치 push 이후 빌드와 배포를 일관되게 실행할 자동화도 필요했습니다.",
        execution: [
          "OAuth 콜백에서 회원 상태를 구분하고, 401 응답 시 토큰을 재발급했습니다.",
          "GitHub Actions Secrets의 AWS 자격 증명으로 S3 업로드와 CloudFront 캐시 갱신을 수행했습니다.",
          "클라이언트에서 참조한 VITE_ 값은 배포 JS에서 읽을 수 있어 서버 비밀 키를 담을 수 없습니다.",
        ],
        results: [
          "회원 가입 완료 후 토큰 저장과 푸시 토큰 동기화를 연결하고, dev 브랜치 배포를 자동화했습니다.",
        ],
      },
    ],
  },
  {
    id: "notalone-market",
    title: "나 혼자 안 산다 (NotAlone Market)",
    subtitle: "게시글부터 채팅과 거래 완료까지 연결한 공동구매 서비스",
    tags: ["React", "Java", "Spring Boot", "Oracle", "MyBatis"],
    description:
      "React 화면과 Spring Boot API를 함께 개발했습니다. 게시글 작성, 채팅, 거래 완료, 구매 내역 확인이 이어지는 흐름을 구현했습니다.",
    period: "2025.03 - 2025.06",
    role: "게시글·채팅·구매 내역 API, 검색·이미지 업로드, React 화면 연동",
    problems: [],
    links: [
      {
        label: "Backend GitHub",
        icon: "github",
        href: "https://github.com/NotAloneMarket/notalone-market-be",
      },
      {
        label: "Frontend GitHub",
        icon: "github",
        href: "https://github.com/NotAloneMarket/notalone-market-fe",
      },
    ],
    caseStudies: [
      {
        title: "카테고리 선택과 검색 결과의 불일치 해결",
        problem:
          "화면에서 선택한 카테고리와 서버의 조회 조건이 일치하지 않아 선택한 조건과 다른 검색 결과가 표시됐습니다.",
        execution: [
          "React에서 카테고리 이름 대신 ID를 보내도록 요청 형식을 바꾸고, Spring Boot API도 같은 ID를 받도록 수정했습니다.",
          "MyBatis가 전달받은 카테고리 ID를 기준으로 게시글을 조회하도록 검색 조건을 수정했습니다.",
        ],
        results: [
          "사용자가 선택한 카테고리에 해당하는 게시글만 검색 결과에 표시되도록 했습니다.",
        ],
      },
      {
        title: "공동구매 게시글 작성부터 구매 내역 조회까지",
        problem:
          "사용자가 사진을 첨부해 공동구매 글을 올리고, 참여자와 채팅한 뒤 거래가 끝나면 구매 내역을 확인할 수 있어야 했습니다.",
        execution: [
          "Cloudinary를 이용한 이미지 업로드 서비스를 게시글 작성 API에 연결했습니다.",
          "Spring Boot로 게시글·채팅방·구매 내역 API를 개발하고 각 API의 응답에 맞춰 React 화면을 구현했습니다.",
          "Spring Security의 JWT 인증 설정을 확인하고 로그인한 사용자가 거래를 완료한 뒤 구매 내역을 조회하는 과정을 점검했습니다.",
        ],
        results: [
          "사진이 포함된 게시글에서 채팅으로 이어지고, 거래 완료 후 구매 내역 화면에서 거래를 확인할 수 있도록 했습니다.",
        ],
      },
    ],
  },
  {
    id: "kiero",
    title: "Kiero",
    subtitle: "초등학생의 일정 관리와 습관 형성을 돕는 iOS 앱",
    tags: ["Swift", "UIKit", "MVVM", "Combine", "SSE"],
    description:
      "일정과 미션, 보상을 연결한 게이미피케이션 서비스입니다. \n iOS 앱에서 오늘의 여정과 실시간 알림, 금화 미션, 소원의 우물 기능을 맡았습니다.",
    period: "2025.12 - 진행 중 / iOS 개발 4인",
    role: "오늘의 여정(카메라), 알림(SSE), 금화 미션, 소원의 우물, 로그아웃",
    problems: [],
    links: [
      {
        label: "GitHub",
        icon: "github",
        href: "https://github.com/Team-Kiero/Kiero-iOS",
      },
    ],
    caseStudies: [
      {
        title: "SSE 이벤트 구독 누락과 중복 판정 오류 해결",
        problem:
          "SSE가 이미 연결된 상태에서 오늘의 현황 화면에 진입하면 이벤트 구독을 건너뛰는 경우가 있었습니다. 서로 다른 상태 변경도 내용이 같으면 중복으로 판단해 화면 갱신이 누락될 수 있었습니다.",
        execution: [
          "Combine으로 화면의 이벤트 구독을 먼저 등록하고, SSE 연결이 없을 때만 새 연결을 시작하도록 순서를 바꿨습니다.",
          "피드 항목 ID와 발생 시각이 모두 없는 이벤트는 내용만으로 구분할 수 없어 중복 검사에서 제외했습니다.",
          "SSE 토큰 재발급 요청이 동시에 들어오면 진행 중인 Swift Task의 결과를 공유하도록 했습니다.",
        ],
        results: [
          "기존 SSE 연결을 유지하면서 새로 진입한 화면에서도 이벤트를 수신하고, 식별 정보가 없는 연속 이벤트도 화면 갱신 대상으로 처리하도록 했습니다.",
        ],
      },
      {
        title: "사진 촬영 후 미션 인증 화면으로 넘어가지 않는 오류 해결",
        problem:
          "카메라에서 돌아올 때 일정을 다시 조회하면서 화면 상태가 바뀌면 사진을 찍고도 미션 인증 화면으로 넘어갈 수 없었습니다.",
        execution: [
          "카메라를 열기 전에 인증할 일정의 ID와 보상 종류, 촬영 시작 시각을 저장했습니다.",
          "촬영 후에는 미리 저장한 일정 정보를 사진과 함께 인증 화면에 전달했습니다.",
          "촬영 중 한국 시간 기준으로 날짜가 바뀌면 전날 일정의 인증을 진행하지 않도록 했습니다.",
        ],
        results: [
          "일정을 다시 조회하는 중에도 촬영을 시작한 일정의 정보로 인증 화면을 열 수 있도록 했습니다.",
        ],
      },
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    category: "Frontend",
    items: [
      "React 19",
      "TypeScript",
      "Next.js",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS",
    ],
  },
  {
    category: "Mobile",
    items: ["Swift", "UIKit", "SwiftUI", "Combine", "MVVM"],
  },
  {
    category: "Infra & Auth",
    items: ["JWT", "OAuth", "SSE", "S3/GCS", "Axios"],
  },
  {
    category: "Foundation",
    items: ["C", "Data Structures", "Algorithms", "Git"],
  },
];

export const stats = [
  {
    num: "5+",
    label: "팀 프로젝트",
    desc: projects.map(({ title }) => title.split(" (")[0]).join(", "),
  },
  {
    num: "6+",
    label: "기술적 문제 해결",
    desc: "FSD, 성능 최적화, Capacitor\nOAuth, 웹 푸시 등",
  },
  {
    num: "700+",
    label: "서비스 사용자",
    desc: "전국 UMC 회원을 위한\n동아리 운영 플랫폼",
  },
];

export const contactLinks = [
  { label: "GitHub", href: "https://github.com/hyunseo-han", icon: "🐈‍⬛" },
  { label: "Blog", href: "https://velog.io/@hhs1210/posts", icon: "📝" },
  { label: "Email", href: "mailto:ols3040015@gmail.com", icon: "💌" },
];

export const navLinks = ["About", "Projects", "Skills", "Contact"];

export const typingTexts = [
  "개발자",
  "주니어중에 실행력이 가장 빠른",
  "한현서입니다",
];
