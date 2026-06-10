# Todo List 마이그레이션 (React)

Vanilla JS로 작성되었던 Todo List 애플리케이션을 React와 Vite 환경으로 마이그레이션한 프로젝트입니다. 컴포넌트 기반 아키텍처를 적용하여 상태 관리를 최적화하고 유지보수성을 높였습니다.

## 🛠 기술 스택
- **Framework:** React
- **Build Tool:** Vite
- **Data Storage:** Browser LocalStorage

## 📌 주요 기능
1. **Todo CRUD (인라인 수정)**
   - 할 일 추가, 조회, 삭제 기능
   - `prompt()` 대신 각 Todo 항목 내에서 직접 텍스트를 수정할 수 있는 인라인 수정 UI 구현

2. **상태별 필터링**
   - 전체 / 진행 중 / 완료 상태에 따른 Todo 필터링 렌더링 기능

3. **일간 및 주간 뷰 연동**
   - **일간 뷰:** 선택된 날짜에 해당하는 Todo만 표시 및 해당 날짜로 새 Todo 저장
   - **주간 뷰:** 해당 주차의 요일별 Todo 개수 표시 및 클릭 시 일간 뷰와 상태 동기화

4. **데이터 영속성 (Local Storage)**
   - `useEffect`를 활용하여 Todo 데이터 및 현재 선택된 날짜(일간/주간) 상태를 Local Storage에 동기화
   - 새로고침 및 재접속 시에도 기존 데이터와 뷰 상태 유지

## 📂 프로젝트 구조
컴포넌트의 역할과 책임을 분리하여 구성했습니다.

- `src/App.jsx`: 전역 상태(`todos`, `currentDate` 등) 관리 및 최상위 제어
- `src/components/WeeklyCalendar.jsx`: 주간 달력 UI 및 주차 이동 기능
- `src/components/TodoInput.jsx`: 신규 할 일 입력 및 추가 기능
- `src/components/TodoList.jsx`: 필터링된 Todo 목록 렌더링 컨테이너
- `src/components/TodoItem.jsx`: 개별 할 일 항목 렌더링 및 개별 수정 상태(`isEditing`) 관리

## 🚀 실행 방법

1. 프로젝트 패키지 설치
\`\`\`bash
npm install
\`\`\`

2. 로컬 개발 서버 실행
\`\`\`bash
npm run dev
\`\`\`

3. 브라우저에서 `http://localhost:5173` 접속