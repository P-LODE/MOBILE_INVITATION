# 📨 모바일 초대장 (Mobile Invitation)

아름답고 모던한 모바일 최적화 초대장 웹페이지입니다. 결혼식, 생일 파티, 행사 등 다양한 이벤트에 활용할 수 있습니다.

## ✨ 주요 기능

- 📱 **모바일 최적화**: 모든 디바이스에서 완벽하게 작동
- 🎨 **모던한 디자인**: 그라데이션과 부드러운 애니메이션
- 📍 **지도 연동**: 카카오맵 연동으로 장소 안내
- 💌 **RSVP 기능**: 참석 여부 확인 폼
- 🔗 **공유 기능**: 카카오톡, 링크 복사, 네이티브 공유
- 🖼️ **갤러리**: 사진 추가 가능
- ✉️ **연락처**: 주최자 연락처 표시
- 🎭 **스크롤 애니메이션**: 부드러운 페이드인 효과

## 🚀 시작하기

### 1. 파일 다운로드

```bash
git clone <repository-url>
cd invitation
```

### 2. 웹 브라우저로 열기

`index.html` 파일을 더블클릭하거나 웹 브라우저로 드래그하세요.

### 3. 로컬 서버로 실행 (권장)

```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve

# VS Code Live Server 익스텐션 사용
```

브라우저에서 `http://localhost:8000` 접속

## 🎨 커스터마이징 가이드

### 1. 기본 정보 수정 (`index.html`)

#### 이벤트 날짜 및 시간

```html
<!-- 41번째 줄 근처 -->
<p class="detail-text">2025년 11월 15일 (토요일)</p>
<p class="detail-subtext">오후 6시 00분</p>
```

#### 장소 정보

```html
<!-- 50번째 줄 근처 -->
<p class="detail-text">서울 그랜드 홀</p>
<p class="detail-subtext">서울특별시 강남구 테헤란로 123</p>
```

#### 연락처

```html
<!-- 145번째 줄 근처 -->
<div class="contact-card fade-in-up">
  <h3>주최자 측</h3>
  <p>김철수</p>
  <a href="tel:010-1234-5678" class="contact-link">010-1234-5678</a>
</div>
```

### 2. 색상 변경 (`styles.css`)

#### 메인 색상 테마

```css
/* 5번째 줄 근처 */
:root {
  --primary-color: #d4a574; /* 메인 포인트 색상 */
  --secondary-color: #f5e6d3; /* 보조 색상 */
  --text-dark: #333333; /* 어두운 텍스트 */
  --text-light: #666666; /* 밝은 텍스트 */
}
```

#### 그라데이션 배경

```css
/* 37번째 줄 근처 - Hero 섹션 */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* 다른 색상 조합 예시 */
/* 핑크-퍼플: linear-gradient(135deg, #f093fb 0%, #f5576c 100%) */
/* 블루-그린: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%) */
/* 골드-로즈: linear-gradient(135deg, #ffd89b 0%, #19547b 100%) */
```

### 3. 지도 설정 (`script.js`)

#### 주소 변경

```javascript
/* 19번째 줄 근처 */
function openMap() {
  const address = "서울특별시 강남구 테헤란로 123";
  // 실제 주소로 변경하세요
}
```

#### 이벤트 날짜 (카운트다운)

```javascript
/* 146번째 줄 근처 */
const eventDate = new Date("2025-11-15T18:00:00").getTime();
// 형식: 'YYYY-MM-DDTHH:mm:ss'
```

### 4. 갤러리 이미지 추가

#### 4.1. images 폴더 생성

```bash
mkdir images
```

#### 4.2. 이미지 파일 추가

- `images/photo1.jpg`
- `images/photo2.jpg`
- `images/photo3.jpg`
- `images/photo4.jpg`

#### 4.3. HTML 수정 (`index.html`)

```html
<!-- 갤러리 placeholder를 img 태그로 교체 -->
<div class="gallery-item fade-in-up">
  <img src="images/photo1.jpg" alt="사진 1" />
</div>
```

#### 4.4. CSS 추가 (`styles.css`)

```css
.gallery-item img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

### 5. 폰트 변경

#### 다른 한글 폰트 사용하기

```html
<!-- index.html의 <head> 섹션 -->
<link
  href="https://fonts.googleapis.com/css2?family=Nanum+Myeongjo&family=Nanum+Gothic&display=swap"
  rel="stylesheet"
/>
```

```css
/* styles.css */
body {
  font-family: "Nanum Gothic", sans-serif;
}

.main-title,
.section-title {
  font-family: "Nanum Myeongjo", serif;
}
```

**추천 한글 폰트:**

- Noto Sans KR / Noto Serif KR (현재 사용 중)
- Nanum Gothic / Nanum Myeongjo
- Spoqa Han Sans Neo
- Pretendard

### 6. RSVP 폼 연동

#### Google Forms 연동

1. Google Forms에서 폼 생성
2. 폼 URL 복사
3. `script.js`의 폼 제출 함수 수정:

```javascript
rsvpForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(rsvpForm);

  // Google Forms URL로 전송
  const googleFormUrl = "YOUR_GOOGLE_FORM_URL";

  try {
    await fetch(googleFormUrl, {
      method: "POST",
      body: formData,
      mode: "no-cors",
    });

    showToast("참석 여부가 전송되었습니다!");
    rsvpForm.reset();
  } catch (error) {
    showToast("전송 중 오류가 발생했습니다.");
  }
});
```

#### 이메일로 전송 (EmailJS 사용)

1. [EmailJS](https://www.emailjs.com/) 가입
2. Service, Template 설정
3. 코드 추가:

```html
<!-- index.html <head>에 추가 -->
<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
```

```javascript
// script.js
emailjs.init("YOUR_PUBLIC_KEY");

rsvpForm.addEventListener("submit", (e) => {
  e.preventDefault();

  emailjs
    .sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", rsvpForm)
    .then(() => {
      showToast("참석 여부가 전송되었습니다!");
      rsvpForm.reset();
    })
    .catch(() => {
      showToast("전송 중 오류가 발생했습니다.");
    });
});
```

### 7. 카카오톡 공유 설정

1. [Kakao Developers](https://developers.kakao.com/) 가입
2. 앱 생성 및 JavaScript 키 발급
3. 플랫폼 설정에서 도메인 등록
4. 코드 추가:

```html
<!-- index.html <head>에 추가 -->
<script src="https://developers.kakao.com/sdk/js/kakao.js"></script>
```

```javascript
// script.js
Kakao.init("YOUR_JAVASCRIPT_KEY");

function shareKakao() {
  Kakao.Share.sendDefault({
    objectType: "feed",
    content: {
      title: "초대장",
      description: "소중한 분들을 초대합니다",
      imageUrl: "https://your-domain.com/thumbnail.jpg",
      link: {
        mobileWebUrl: window.location.href,
        webUrl: window.location.href,
      },
    },
    buttons: [
      {
        title: "초대장 보기",
        link: {
          mobileWebUrl: window.location.href,
          webUrl: window.location.href,
        },
      },
    ],
  });
}
```

## 🌐 배포하기

### GitHub Pages

1. GitHub 저장소 생성
2. 코드 푸시

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

3. Settings > Pages에서 배포 설정
4. `https://username.github.io/repository-name` 접속

### Netlify

1. [Netlify](https://www.netlify.com/) 가입
2. "Add new site" > "Import an existing project"
3. GitHub 저장소 연결
4. 자동 배포

### Vercel

1. [Vercel](https://vercel.com/) 가입
2. "New Project" 클릭
3. GitHub 저장소 연결
4. 자동 배포

## 📱 모바일 테스트

### Chrome DevTools

1. F12 또는 Cmd+Option+I
2. Device Toolbar 활성화 (Cmd+Shift+M)
3. 다양한 기기 프리셋 테스트

### 실제 모바일 기기

1. 같은 WiFi 네트워크 연결
2. PC의 로컬 IP 주소 확인

```bash
# Mac/Linux
ifconfig | grep inet

# Windows
ipconfig
```

3. 모바일에서 `http://YOUR_IP:8000` 접속

## 🎯 활용 예시

- 💍 **결혼식 초대장**
- 🎂 **생일 파티 초대장**
- 🎉 **기념일 행사 안내**
- 🏢 **기업 이벤트 홍보**
- 🎓 **졸업식/입학식 안내**
- 🎪 **공연/전시회 홍보**

## 🛠️ 기술 스택

- HTML5
- CSS3 (Flexbox, Grid, Animations)
- Vanilla JavaScript (ES6+)
- Google Fonts

## 📝 라이선스

이 프로젝트는 자유롭게 사용, 수정, 배포할 수 있습니다.

## 💡 팁

### 성능 최적화

- 이미지는 WebP 형식으로 변환하여 사용 (용량 50% 감소)
- 이미지 크기는 1000x1000px 이하 권장
- 불필요한 폰트 weight 제거

### SEO 최적화

```html
<!-- index.html <head>에 추가 -->
<meta property="og:title" content="초대장" />
<meta property="og:description" content="소중한 분들을 초대합니다" />
<meta property="og:image" content="https://your-domain.com/thumbnail.jpg" />
<meta property="og:url" content="https://your-domain.com" />
<meta name="twitter:card" content="summary_large_image" />
```

### 보안

- 개인정보 수집 시 개인정보처리방침 추가
- HTTPS 사용 (배포 시 자동 적용)

## 🐛 문제 해결

### 애니메이션이 작동하지 않을 때

- 브라우저 콘솔(F12)에서 에러 확인
- JavaScript 파일 경로 확인
- 브라우저 캐시 삭제 (Cmd+Shift+R)

### 모바일에서 레이아웃이 깨질 때

- viewport 메타 태그 확인
- CSS 미디어 쿼리 확인
- 실제 기기에서 테스트

### 폰트가 로드되지 않을 때

- 인터넷 연결 확인
- Google Fonts 링크 확인
- 대체 폰트 설정 확인

## 📧 문의

이슈나 질문이 있으시면 GitHub Issues에 남겨주세요!

---

**Made with ❤️ for your special moments**
