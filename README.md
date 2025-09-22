# DOTODO - Figma Design Implementation

이 프로젝트는 피그마에서 디자인된 DOTODO 앱을 React + TypeScript + Tailwind CSS로 구현한 것입니다.

## 🎨 디자인 특징

- **현대적인 UI**: 깔끔하고 직관적인 사용자 인터페이스
- **컬러 시스템**: 보라색(#6e61f3)을 메인 컬러로 사용한 일관된 디자인
- **카테고리별 색상 구분**: 각 할 일 항목마다 다른 색상의 세로 막대로 카테고리 구분
- **반응형 레이아웃**: 다양한 화면 크기에 대응

## 🚀 시작하기

### 필수 요구사항

- Node.js (v16 이상)
- npm 또는 yarn

### 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 빌드
npm run build
```

## 📁 프로젝트 구조

```
figma-dotodo-app/
├── src/
│   ├── App.tsx          # 메인 애플리케이션 컴포넌트
│   ├── main.tsx         # 애플리케이션 진입점
│   └── index.css        # 글로벌 스타일
├── index.html           # HTML 템플릿
├── package.json         # 프로젝트 설정
├── tailwind.config.js   # Tailwind CSS 설정
└── vite.config.ts       # Vite 설정
```

## 🎯 주요 기능

- **할 일 관리**: Today, Tomorrow 섹션으로 할 일을 날짜별로 구분
- **진행률 표시**: 사용자 성과를 퍼센트로 표시하는 진행률 바
- **카테고리 시스템**: 색상으로 구분되는 다양한 카테고리
- **태그 시스템**: 각 할 일에 태그를 추가하여 분류
- **시간 표시**: 각 할 일의 시간 정보 표시

## 🎨 디자인 시스템

### 컬러 팔레트

- **Primary**: #6e61f3 (보라색)
- **Background**: #f5f7fa (연한 회색)
- **Card Background**: #f5f7fa
- **Achievement Background**: #f0effe

### 태스크 카테고리 컬러

- **Blue**: #50b1e6
- **Cyan**: #55e2e7
- **Purple**: #4a56e4
- **Light Blue**: #9db7e6

### 폰트

- **Logo**: Funnel Display
- **Headings**: Manrope (SemiBold, ExtraBold)
- **Body**: Inter (Medium)

## 🔧 기술 스택

- **React 18**: 사용자 인터페이스 라이브러리
- **TypeScript**: 타입 안전성을 위한 JavaScript 확장
- **Tailwind CSS**: 유틸리티 퍼스트 CSS 프레임워크
- **Vite**: 빠른 빌드 도구

## 📝 피그마 연동

이 프로젝트는 피그마 MCP(Model Context Protocol)를 통해 디자인을 직접 가져와 구현되었습니다. 

### 피그마에서 가져온 요소들:

- 레이아웃 구조
- 색상 시스템
- 타이포그래피
- 컴포넌트 디자인
- 아이콘 및 이미지

## 🚀 향후 개발 계획

- [ ] 할 일 추가/편집/삭제 기능
- [ ] 진행률 계산 로직
- [ ] 로컬 스토리지 연동
- [ ] 반응형 디자인 개선
- [ ] 다크 모드 지원
- [ ] 애니메이션 효과 추가

## 📄 라이선스

MIT License
