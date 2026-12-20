# 모바일 청첩장

React와 TypeScript로 만든 모바일 청첩장입니다. 예식 정보와 계좌 정보를 `src/data.json`에서 바꾸고, 사진은 `src/assets/images/`에 넣은 뒤 `src/layout/Gallery/Images.ts`에서 연결합니다.

## 실행

```sh
npm install
npm run dev
```

정적 사이트 배포용 파일은 `npm run build`로 `dist/`에 생성됩니다.

`main`에 push하면 GitHub Actions가 자동으로 빌드하고 GitHub Pages에 배포합니다. 저장소 설정의 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 한 번 지정해 주세요.

## 먼저 바꿀 항목

- `src/data.json`: 신랑·신부 이름, 부모님 성함, 예식 날짜와 장소, 주소, 교통 안내, 지도 링크
- `src/assets/images/` 및 `src/layout/Gallery/Images.ts`: 본인 사진으로 교체
- `public/thumbnail.jpg`: 카카오톡 등에서 공유할 대표 이미지
- `index.html`: 페이지 제목과 공유 미리보기 정보

로컬 설정은 `.env.example`을 `.env`로 복사해 채웁니다. GitHub Pages 배포에는 아래 값을 저장소의 **Settings → Secrets and variables → Actions → Variables** 또는 **Secrets**에 같은 이름으로 추가합니다. 이 Vite 앱 설정은 빌드 결과에 들어가므로 Firebase 웹 설정과 EmailJS 공개 키는 웹에서 볼 수 있습니다. EmailJS의 비공개 키는 사용하지 마세요.

```dotenv
VITE_APP_KAKAOMAP_JAVASCRIPT_KEY=
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_DATABASE_URL=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_APP_ID=
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

## 방명록 설정

방명록은 Firebase Realtime Database에 저장하고 모든 방문자가 읽습니다. 등록에는 Firebase 익명 인증을 사용합니다.

1. Firebase 프로젝트의 **Authentication → Sign-in method**에서 **Anonymous** 로그인을 켭니다. **Authentication → Settings → Authorized domains**에도 `weddinginvitationletter.github.io`를 등록합니다.
2. Realtime Database를 만들고 **Rules** 탭에 `firebase.database.rules.json` 내용을 게시합니다. 규칙은 공개 읽기를 허용하고 익명 로그인 사용자만 새 메시지를 추가하도록 합니다.
3. Firebase **Project settings → General → Your apps**에서 웹 앱 설정의 API key, Auth domain, Project ID, App ID를 가져옵니다. Realtime Database 화면에서 Database URL도 복사해 위의 변수에 입력합니다.
4. EmailJS에서 메일 서비스를 연결하고 템플릿을 만듭니다. 템플릿의 **To Email**을 알림을 받을 주소로 고정하고 본문에는 `{{from_name}}`, `{{message}}`, `{{sent_at}}` 변수를 사용합니다.
5. EmailJS의 Service ID, Template ID, Account Public Key를 해당 변수에 설정합니다.

등록된 메시지는 공개되어 모든 방문자에게 표시됩니다. Firebase와 EmailJS 쪽에서 메시지 쓰기 권한, 허용 도메인과 발송 제한을 함께 확인해 주세요.

카카오 지도가 계속 실패하면 JavaScript 키를 사용하고, Kakao Developers에서 **카카오맵 사용 설정**을 켠 뒤 해당 키의 **JavaScript SDK 도메인**에 `https://weddinginvitationletter.github.io`를 등록했는지 확인합니다. 지도 오류가 나면 페이지에 인증 설정 안내가 표시됩니다.

마음 전하실 곳은 `src/data.json`의 `hostInfo`에 계좌 정보를 추가하면 표시됩니다. 하트 버튼은 축하 컨페티를 표시합니다.

이 프로젝트에는 [원본 프로젝트](https://github.com/heejin-hwang/mobile-wedding-invitation)의 MIT 라이선스 코드가 포함되어 있으며, 라이선스 전문은 `LICENSE`에 있습니다.
