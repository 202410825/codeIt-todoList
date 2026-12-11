# Todo List

Next.js와 TypeScript로 구현한 할 일 관리 웹 서비스입니다. 할 일을 추가하고 진행 상태를 변경하며, 상세 페이지에서 이름, 메모, 이미지를 수정하고 삭제할 수 있습니다.

## 주요 기능

- 할 일 목록 조회 및 진행/완료 상태별 분류
- 할 일 추가 및 엔터 키로 빠른 등록
- 체크박스를 통한 진행/완료 상태 변경
- 할 일 이름, 메모, 상태 수정
- 이미지 첨부 및 미리보기 (최대 1개)
- 할 일 삭제
- 모바일, 태블릿, 데스크탑 반응형 레이아웃

## 기술 스택

- Next.js
- TypeScript
- React
- Tailwind CSS
- Todo List REST API

## 프로젝트 실행 방법

### 요구 사항

- Node.js 18 이상 권장
- npm 또는 yarn

### 설치 및 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

### 빌드 및 실행

```bash
npm run build
npm run start
```

## API

기본 API 주소:

```text
https://assignment-todolist-api.vercel.app/api
```

각 요청에는 본인 식별자인 `tenantId`를 포함합니다.

```text
https://assignment-todolist-api.vercel.app/api/{tenantId}
```

예시:

```text
https://assignment-todolist-api.vercel.app/api/202410825
```

API 명세는 [Swagger 문서](https://assignment-todolist-api.vercel.app/docs/)에서 확인할 수 있습니다.

## 환경 변수

프로젝트에서 환경 변수를 사용하는 경우 루트 디렉토리에 `.env.local` 파일을 생성하고 필요한 값을 설정합니다.

```env
NEXT_PUBLIC_TENANT_ID=your_tenant_id
NEXT_PUBLIC_API_BASE_URL=https://assignment-todolist-api.vercel.app/api
```

실제 코드에서 사용하는 환경 변수 이름은 프로젝트 설정에 맞게 변경할 수 있습니다.

## 페이지 구성

| 경로 | 설명 |
| --- | --- |
| `/` | 할 일 목록 조회, 추가, 완료 상태 변경 |
| `/items/{itemId}` | 할 일 이름, 상태, 메모, 이미지 수정 및 삭제 |

## 이미지 업로드 제한

- 최대 1개 파일 첨부 가능
- 파일 크기 5MB 이하
- 파일 이름은 영문으로만 작성 권장

## 배포

프로젝트 루트에서 Vercel에 배포할 수 있습니다.

1. GitHub 레포지토리를 Vercel 프로젝트와 연결합니다.
2. Framework Preset을 `Next.js`로 설정합니다.
3. 필요한 환경 변수를 등록합니다.
4. 배포 후 공개 링크에 접속하여 기능을 확인합니다.

배포 링크:

```text
https://code-it-todo-list-zeta.vercel.app/
```

## 디자인 시안

- [Figma 디자인 시안](https://www.figma.com/design/zcM3VfCNbtiqt5aLhlv4sV/%5BKDT-%EB%8B%A8%EA%B8%B0%EC%8B%AC%ED%99%94%5D-%EC%A7%80%EC%9B%90%EC%9E%90-%EA%B3%BC%EC%A0%9C?node-id=53-2&t=Elsxy4p3kboqNWB-1)

## 과제 체크리스트

- [x] 컬러 시스템 적용
- [x] 재사용 가능한 공용 컴포넌트 구성
- [x] 모바일 레이아웃 구현
- [x] 태블릿 레이아웃 구현
- [x] 데스크탑 레이아웃 구현
- [x] 할 일 목록 조회 및 분류
- [x] 할 일 추가
- [x] 진행/완료 상태 변경
- [x] 할 일 이름, 상태, 메모 및 이미지 수정
- [x] 할 일 삭제
- [x] 배포 및 외부 접근 확인
