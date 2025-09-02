# eGovFrame Template Scaffolder 테스트 가이드

## 🚀 기본 테스트 절차

### 1. Extension Development Host 실행

- VS Code에서 `F5` 키 누르기
- 새 창이 열리면 플러그인이 활성화됨

### 2. 명령어 테스트

`Ctrl/Cmd + Shift + P`로 Command Palette를 열고 다음 명령어들을 테스트:

#### ✅ `eGovFrame: 사용 가능한 템플릿 보기`

- GitHub에서 템플릿 목록을 가져와 표시
- 카테고리별로 분류된 템플릿들 확인

#### ✅ `eGovFrame: 템플릿 새로고침`

- GitHub 저장소에서 최신 템플릿 목록 갱신
- 성공 메시지 확인

#### ✅ `eGovFrame: 새 프로젝트 생성`

- 템플릿 선택 → 프로젝트 설정 → 프로젝트 생성
- 테스트 입력값:
  - 프로젝트명: `test-egov-project`
  - 패키지명: `kr.go.egov.test`
  - Java 버전: `11`

### 3. TreeView 테스트

- Explorer 패널에서 `eGovFrame 템플릿` 섹션 확인
- 카테고리별 템플릿 목록 확인
- 템플릿 클릭하여 프로젝트 생성 테스트

### 4. 우클릭 메뉴 테스트

- Explorer에서 폴더 우클릭
- `eGovFrame: 새 프로젝트 생성` 메뉴 확인

## 🐛 예상 가능한 문제점

### 네트워크 오류

- GitHub API 호출 실패 시 오류 메시지 확인
- 인터넷 연결 상태 점검

### 템플릿 다운로드 실패

- GitHub 저장소 접근 권한 문제
- 브랜치명 또는 URL 오류

### 프로젝트 생성 실패

- 대상 폴더 권한 문제
- 디스크 공간 부족

## 📝 테스트 체크리스트

- [ ] Extension 활성화 확인
- [ ] 명령어 팔레트에서 명령어 표시 확인
- [ ] 템플릿 목록 조회 성공
- [ ] 템플릿 새로고침 성공
- [ ] TreeView에 템플릿 표시 확인
- [ ] 프로젝트 생성 성공
- [ ] 생성된 프로젝트 구조 확인
- [ ] README.md 및 .gitignore 생성 확인
- [ ] 에러 핸들링 확인

## 💡 고급 테스트

### 설정 변경 테스트

VS Code 설정에서 다음 값들을 변경하여 테스트:

- `egovTemplate.githubRepository`
- `egovTemplate.defaultBranch`
- `egovTemplate.cacheTemplates`

### 로그 확인

- `View > Output` 패널에서 `eGovFrame Template Scaffolder` 선택
- 플러그인 동작 로그 확인
