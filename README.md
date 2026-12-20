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

카카오 지도를 로컬에서 표시하려면 `.env` 파일을 만들고 다음 값을 설정하세요. GitHub Pages에 올릴 때는 저장소의 **Settings → Secrets and variables → Actions**에서 `VITE_APP_KAKAOMAP_JAVASCRIPT_KEY` 이름으로 Actions Variable 또는 Secret을 추가합니다. 키가 없으면 안내 문구가 표시되고 나머지 페이지는 실행됩니다.

```dotenv
VITE_APP_KAKAOMAP_JAVASCRIPT_KEY=카카오_JavaScript_키
```

마음 전하실 곳은 `src/data.json`의 `hostInfo`에 계좌 정보를 추가하면 표시됩니다. 방명록 메시지는 현재 브라우저에만 저장되므로 여러 방문자에게 공유되는 방명록으로 운영하려면 Firebase 연결이 추가로 필요합니다. 하트 버튼은 축하 컨페티를 표시합니다.

이 프로젝트에는 [원본 프로젝트](https://github.com/heejin-hwang/mobile-wedding-invitation)의 MIT 라이선스 코드가 포함되어 있으며, 라이선스 전문은 `LICENSE`에 있습니다.
