// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

// Observe all elements with fade-in-up class
document.addEventListener("DOMContentLoaded", () => {
  const fadeElements = document.querySelectorAll(".fade-in-up");
  fadeElements.forEach((el) => observer.observe(el));
});

// Map function
function openMap() {
  // 카카오맵 또는 네이버 지도 링크로 변경 가능
  const address = "서울특별시 강남구 테헤란로 123";
  const encodedAddress = encodeURIComponent(address);

  // 카카오맵으로 열기 (모바일 친화적)
  const kakaoMapUrl = `https://map.kakao.com/link/search/${encodedAddress}`;

  window.open(kakaoMapUrl, "_blank");
}

// RSVP Form Submission
const rsvpForm = document.getElementById("rsvpForm");
if (rsvpForm) {
  rsvpForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(rsvpForm);
    const data = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      attendance: formData.get("attendance"),
      message: formData.get("message"),
    };

    // 여기에 실제 폼 제출 로직을 추가할 수 있습니다
    // 예: Google Forms, 이메일 전송, 백엔드 API 호출 등

    try {
      // 시뮬레이션: 실제로는 서버에 데이터를 전송
      await new Promise((resolve) => setTimeout(resolve, 1000));

      showToast("참석 여부가 전송되었습니다. 감사합니다!");
      rsvpForm.reset();
    } catch (error) {
      showToast("전송 중 오류가 발생했습니다. 다시 시도해주세요.");
    }
  });
}

// Kakao Share
function shareKakao() {
  // 카카오톡 공유를 위해서는 카카오 개발자 사이트에서 앱 키를 발급받아야 합니다
  // https://developers.kakao.com/

  const shareUrl = window.location.href;

  if (navigator.share) {
    navigator
      .share({
        title: "초대장",
        text: "소중한 분들을 초대합니다",
        url: shareUrl,
      })
      .catch((err) => {
        console.log("Share failed:", err);
      });
  } else {
    // 카카오톡이 설치되어 있지 않거나 지원하지 않는 경우
    showToast("카카오톡 공유는 모바일에서 사용 가능합니다");

    // 대체: 카카오톡 웹 공유 URL
    const kakaoUrl = `https://story.kakao.com/share?url=${encodeURIComponent(
      shareUrl
    )}`;
    window.open(kakaoUrl, "_blank", "width=500,height=600");
  }
}

// Copy Link
function copyLink() {
  const url = window.location.href;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(url)
      .then(() => {
        showToast("링크가 복사되었습니다!");
      })
      .catch((err) => {
        fallbackCopyLink(url);
      });
  } else {
    fallbackCopyLink(url);
  }
}

// Fallback copy method for older browsers
function fallbackCopyLink(text) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.left = "-999999px";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  try {
    document.execCommand("copy");
    showToast("링크가 복사되었습니다!");
  } catch (err) {
    showToast("링크 복사에 실패했습니다");
  }

  document.body.removeChild(textArea);
}

// Native Share (Web Share API)
function shareNative() {
  const shareData = {
    title: "초대장",
    text: "소중한 분들을 초대합니다",
    url: window.location.href,
  };

  if (navigator.share) {
    navigator
      .share(shareData)
      .then(() => {
        console.log("Share successful");
      })
      .catch((err) => {
        console.log("Share failed:", err);
        // 공유 실패 시 링크 복사로 대체
        copyLink();
      });
  } else {
    showToast("이 기능은 모바일에서 사용 가능합니다");
    copyLink();
  }
}

// Toast Notification
function showToast(message) {
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toastMessage");

  if (toast && toastMessage) {
    toastMessage.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }
}

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Add parallax effect to hero section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector(".hero");

  if (hero && scrolled < window.innerHeight) {
    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

// Gallery image loading (if you add images)
function initGallery() {
  const galleryItems = document.querySelectorAll(".gallery-item");

  galleryItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;

    // Add click event to view full image
    item.addEventListener("click", function () {
      const placeholder = this.querySelector(".gallery-placeholder");
      if (placeholder) {
        // You can add lightbox functionality here
        showToast("이미지를 추가하려면 images 폴더에 사진을 넣어주세요");
      }
    });
  });
}

// Initialize gallery
initGallery();

// Add countdown timer (optional)
function initCountdown() {
  const eventDate = new Date("2025-11-15T18:00:00").getTime();

  const updateCountdown = () => {
    const now = new Date().getTime();
    const distance = eventDate - now;

    if (distance < 0) {
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // You can display this countdown in your HTML if you want
    console.log(`${days}일 ${hours}시간 ${minutes}분 ${seconds}초`);
  };

  // Update countdown every second
  setInterval(updateCountdown, 1000);
  updateCountdown();
}

// Initialize countdown
initCountdown();

// Add loading animation
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// Prevent horizontal scroll
document.body.style.overflowX = "hidden";

// Add touch swipe detection for gallery (mobile)
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].screenX;
  },
  { passive: true }
);

document.addEventListener(
  "touchend",
  (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  },
  { passive: true }
);

function handleSwipe() {
  const swipeThreshold = 50;

  if (touchEndX < touchStartX - swipeThreshold) {
    // Swipe left
    console.log("Swiped left");
  }

  if (touchEndX > touchStartX + swipeThreshold) {
    // Swipe right
    console.log("Swiped right");
  }
}

// Add form validation
function validateForm(form) {
  const inputs = form.querySelectorAll("[required]");
  let isValid = true;

  inputs.forEach((input) => {
    if (!input.value.trim()) {
      isValid = false;
      input.classList.add("error");
    } else {
      input.classList.remove("error");
    }
  });

  return isValid;
}

// Performance optimization: Lazy load images
function lazyLoadImages() {
  const images = document.querySelectorAll("img[data-src]");

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
}

lazyLoadImages();

// Add console greeting
console.log(
  "%c초대장 📨",
  "color: #667eea; font-size: 24px; font-weight: bold;"
);
console.log(
  "%c이 초대장은 모바일 최적화되어 있습니다.",
  "color: #764ba2; font-size: 14px;"
);
