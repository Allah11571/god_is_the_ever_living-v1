/**
 * مَوْقِعُ قَنَاةِ «اللهُ هُوَ الحَيُّ القَيُّوم» (@god_is_the_ever_living)
 * المحرك التفاعلي لبوابة ذكر الله وانفجار النور والتحميل المباشر للكتب
 */

// تعطيل استعادة موضع التمرير التلقائي في المتصفح حتى يبدأ الموقع دائماً من أوله عند بوابة الذكر
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

/**
 * إرجاع الصفحة فوراً إلى أولها (أعلى نقطة) دون أي تأخير تمريري
 */
function forceScrollToTop() {
  const html = document.documentElement;
  const prevBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  try {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  } catch (e) {
    window.scrollTo(0, 0);
  }
  html.scrollTop = 0;
  if (document.body) {
    document.body.scrollTop = 0;
  }
  html.style.scrollBehavior = prevBehavior;
}

/**
 * إزالة أي وسم #hash متبقٍ في الرابط قد يسحب الصفحة إلى المنتصف أو النهاية
 */
function clearStaleHash() {
  if (window.location.hash && window.history && typeof window.history.replaceState === 'function') {
    try {
      window.history.replaceState(null, document.title, window.location.pathname + window.location.search);
    } catch (e) {
      // تجاوز آمن في حال تقييد file:// في بعض المتصفحات القديمة
    }
  }
}

/**
 * قفل / فتح التمرير في الخلفية ليشمل html و body معاً على الحاسوب والهواتف
 */
function setBackgroundScrollLocked(locked) {
  const value = locked ? 'hidden' : '';
  document.documentElement.style.overflow = value;
  if (document.body) {
    document.body.style.overflow = value;
  }
}

/**
 * توليد نغمة سكينة روحانية نقية بدون ملفات خارجية (Web Audio API)
 */
function playPeacefulChime() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();
    const now = ctx.currentTime;
    
    // نغمات متناغمة نقية تعطي شعوراً بالسكينة والضياء (528Hz مع 792Hz و 1056Hz)
    const freqs = [528, 792, 1056];
    
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      
      const startGain = 0.12 / (idx + 1);
      gain.gain.setValueAtTime(startGain, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + (idx * 0.07));
      osc.stop(now + 2.6);
    });
  } catch (e) {
    // تجاوز هادئ إذا كان الصوت معطلاً
  }
}

/**
 * توليد جزيئات النور المشعة (Sparkle Particles)
 */
function spawnLightParticles() {
  const container = document.getElementById('particlesContainer');
  if (!container) return;
  
  container.innerHTML = '';
  const numParticles = 40;
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  for (let i = 0; i < numParticles; i++) {
    const particle = document.createElement('div');
    const size = Math.random() * 8 + 4;
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * Math.min(window.innerWidth, window.innerHeight) * 0.6;
    const duration = Math.random() * 0.8 + 0.6;
    const delay = Math.random() * 0.2;

    const targetX = Math.cos(angle) * distance;
    const targetY = Math.sin(angle) * distance;

    particle.style.cssText = `
      position: absolute;
      left: ${centerX}px;
      top: ${centerY}px;
      width: ${size}px;
      height: ${size}px;
      background: radial-gradient(circle, #FFFFFF 0%, #FFE89E 60%, rgba(213, 182, 107, 0) 100%);
      border-radius: 50%;
      pointer-events: none;
      box-shadow: 0 0 12px #FFE599, 0 0 24px #D5B66B;
      transform: translate(-50%, -50%) scale(0);
      opacity: 1;
      transition: transform ${duration}s cubic-bezier(0.16, 1, 0.3, 1), opacity ${duration}s ease-out;
      transition-delay: ${delay}s;
      z-index: 100000;
    `;

    container.appendChild(particle);

    requestAnimationFrame(() => {
      particle.style.transform = `translate(calc(-50% + ${targetX}px), calc(-50% + ${targetY}px)) scale(${Math.random() * 1.5 + 0.8})`;
      particle.style.opacity = '0';
    });
  }

  setTimeout(() => {
    container.innerHTML = '';
  }, 1600);
}

/**
 * حدث الضغط على زر ذكر الله: إطلاق النور المشع ثم فتح الموقع دائماً من أوله (أعلى الصفحة)
 */
function triggerLightAndEnter() {
  const gateScreen = document.getElementById('dhikrGateScreen');
  const lightBurst = document.getElementById('lightBurst');
  const enterBtn = document.getElementById('dhikrEnterBtn');

  if (enterBtn) {
    enterBtn.style.pointerEvents = 'none';
    enterBtn.classList.add('active-burst');
    if (typeof enterBtn.blur === 'function') {
      enterBtn.blur();
    }
  }

  // تثبيت أعلى الصفحة ومسح أي وسم #hash مسبق قبل كشف الموقع
  clearStaleHash();
  forceScrollToTop();

  // 1. صوت السكينة
  playPeacefulChime();

  // 2. جزيئات النور
  spawnLightParticles();

  // 3. هالة الضياء وانفجار النور
  if (lightBurst) {
    lightBurst.classList.add('active');
  }

  // 4. فتح الموقع من بدايته وتسهيل التمرير من الأعلى
  setTimeout(() => {
    forceScrollToTop();
    setBackgroundScrollLocked(false);
    if (gateScreen) {
      gateScreen.classList.add('hidden');
    }
    forceScrollToTop();
    requestAnimationFrame(forceScrollToTop);
  }, 420);

  // 5. تلاشي النور وتأكيد بقاء التمرير في الأعلى مع الإشعار الترحيبي
  setTimeout(() => {
    forceScrollToTop();
    if (lightBurst) {
      lightBurst.classList.remove('active');
    }
    if (enterBtn) {
      enterBtn.style.pointerEvents = '';
      enterBtn.classList.remove('active-burst');
    }
    showToast("تقبّل اللهُ ذكركم وطاعتكم • مرحباً بكم في المكتبة الوقفية المباركة");
  }, 950);
}

/**
 * إعادة فتح صفحة ذكر الله المباركة من زر الترويسة أو التذييل
 */
function reopenDhikrGate() {
  const gateScreen = document.getElementById('dhikrGateScreen');
  if (!gateScreen) return;
  
  clearStaleHash();
  forceScrollToTop();
  gateScreen.classList.remove('hidden');
  setBackgroundScrollLocked(true);
  gateScreen.scrollTop = 0;
}

/**
 * =========================================================================
 * محرك التحميل المباشر الشامل للكتب (Universal Download Engine)
 * يعمل بكفاءة تامة عبر الإنترنت (GitHub Pages)، على الحاسوب والهاتف،
 * وحتى عند فتح الموقع محلياً مباشرةً من الملف (file:///) بدون خادم
 * =========================================================================
 */
function isIOSDevice() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function isInAppWebView() {
  const ua = navigator.userAgent || '';
  return /BytedanceWebview|TikTok|musical_ly|Trill|Instagram|FBAN|FBAV|Snapchat|Line|Twitter/i.test(ua);
}

function triggerBlobDownload(bytesOrBlob, filename) {
  const forcedDownloadBlob = new Blob([bytesOrBlob], { type: 'application/octet-stream' });
  const blobUrl = window.URL.createObjectURL(forcedDownloadBlob);

  const link = document.createElement('a');
  link.href = blobUrl;
  link.setAttribute('download', filename);
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();

  setTimeout(() => {
    if (link.parentNode) {
      link.parentNode.removeChild(link);
    }
    window.URL.revokeObjectURL(blobUrl);
  }, 60000);
}

function base64ToUint8Array(base64) {
  const binary = window.atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function loadOfflineBookScript(url) {
  return new Promise((resolve, reject) => {
    window.__OFFLINE_BOOKS__ = window.__OFFLINE_BOOKS__ || {};
    if (window.__OFFLINE_BOOKS__[url]) {
      resolve(window.__OFFLINE_BOOKS__[url]);
      return;
    }
    const scriptUrl = url.replace(/\.pdf$/i, '.offline.js');
    const script = document.createElement('script');
    script.src = scriptUrl;
    script.onload = () => {
      if (window.__OFFLINE_BOOKS__ && window.__OFFLINE_BOOKS__[url]) {
        resolve(window.__OFFLINE_BOOKS__[url]);
      } else {
        reject(new Error('Offline book data missing for ' + url));
      }
    };
    script.onerror = () => reject(new Error('Failed to load offline bundle: ' + scriptUrl));
    document.head.appendChild(script);
  });
}

function downloadBook(url, filename, event) {
  const bookCleanTitle = filename.replace('.pdf', '').replace(/_/g, ' ');
  const isFileProtocol = window.location.protocol === 'file:';

  // 1. عند الفتح المباشر لملف index.html من الحاسوب أو الهاتف (file://)
  if (isFileProtocol) {
    if (event) event.preventDefault();
    showToast(`📥 جَارٍ تَحْمِيلُ «${bookCleanTitle}» مُبَاشَرَةً...`);
    loadOfflineBookScript(url)
      .then((b64) => {
        const bytes = base64ToUint8Array(b64);
        triggerBlobDownload(bytes, filename);
        showToast(`✅ تَمَّ بَدْءُ تَحْمِيلِ «${bookCleanTitle}» بِنَجَاح!`);
      })
      .catch((err) => {
        console.warn('Offline script download failed:', err);
        standardAnchorFallback(url, filename);
      });
    return false;
  }

  // 2. على أجهزة iOS أو متصفحات التطبيقات (تيك توك/إنستغرام) عبر HTTPS:
  // نترك الرابط الأصلي <a href="..." download="..."> ينفذ التحميل تزامنياً في اللحظة نفسها
  if (isInAppWebView()) {
    const notice = document.getElementById('inAppBrowserNotice');
    if (notice) notice.hidden = false;
    showToast(`📥 جَارٍ التَّنْزِيل... إِنْ فُتِحَتْ مُعَايَنَةٌ فَاخْتَرْ (⋯ ← فتح في المتصفح)`);
    return true;
  }

  if (isIOSDevice()) {
    showToast(`📥 اِضْغَطْ «تنزيل» لِحِفْظِ «${bookCleanTitle}» فِي مَلَفَّاتِ جِهَازِك`);
    return true;
  }

  // 3. على متصفحات الحاسوب والأندرويد الحديثة عبر الويب (HTTP/HTTPS):
  // تحميل قسري عبر Blob octet-stream لمنع فتح PDF داخل المتصفح أو الإضافات
  if (event) event.preventDefault();
  showToast(`📥 جَارٍ تَحْمِيلُ «${bookCleanTitle}» مُبَاشَرَةً...`);

  fetch(url)
    .then((response) => {
      if (!response.ok) throw new Error('Fetch status: ' + response.status);
      return response.blob();
    })
    .then((originalBlob) => {
      triggerBlobDownload(originalBlob, filename);
      showToast(`✅ تَمَّ بَدْءُ تَحْمِيلِ «${bookCleanTitle}» بِنَجَاح!`);
    })
    .catch((err) => {
      console.warn('Blob fetch failed, trying offline fallback or anchor:', err);
      loadOfflineBookScript(url)
        .then((b64) => {
          triggerBlobDownload(base64ToUint8Array(b64), filename);
          showToast(`✅ تَمَّ بَدْءُ تَحْمِيلِ «${bookCleanTitle}» بِنَجَاح!`);
        })
        .catch(() => {
          standardAnchorFallback(url, filename);
        });
    });

  return false;
}

/**
 * التنزيل الاحتياطي المباشر (بدون target="_blank" حتى لا يفتح التصفح)
 */
function standardAnchorFallback(url, filename) {
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    if (link.parentNode) {
      link.parentNode.removeChild(link);
    }
  }, 1000);
}

/**
 * إشعار Toast لطيف ومرن للمستخدم
 */
function showToast(message) {
  let toast = document.getElementById('siteToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'siteToast';
    toast.className = 'site-toast';
    document.body.appendChild(toast);
    
    if (!document.getElementById('siteToastStyle')) {
      const style = document.createElement('style');
      style.id = 'siteToastStyle';
      style.textContent = `
        .site-toast {
          position: fixed;
          bottom: 24px;
          right: 50%;
          transform: translateX(50%) translateY(100px);
          background: radial-gradient(ellipse at 50% 50%, #0D3E32 0%, #06231C 100%);
          border: 1.2px solid #D5B66B;
          color: #FFFDF7;
          font-family: 'Amiri', 'Noto Sans Arabic', serif;
          font-size: 1.05rem;
          font-weight: 700;
          padding: 0.85rem 1.85rem;
          border-radius: 50px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.6), 0 0 25px rgba(213,182,107,0.35);
          z-index: 999999;
          opacity: 0;
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          pointer-events: none;
          white-space: nowrap;
          text-align: center;
          max-width: 90vw;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .site-toast.show {
          transform: translateX(50%) translateY(0);
          opacity: 1;
        }
        @media (max-width: 480px) {
          .site-toast {
            font-size: 0.92rem;
            padding: 0.7rem 1.25rem;
            bottom: 16px;
          }
        }
      `;
      document.head.appendChild(style);
    }
  }
  
  toast.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4200);
}

/**
 * تهيئة الصفحة عند التحميل
 */
document.addEventListener('DOMContentLoaded', () => {
  // منع تمرير الصفحة وإرجاعها فوراً للبداية أثناء ظهور البوابة الأولية لذكر الله
  const gateScreen = document.getElementById('dhikrGateScreen');
  if (gateScreen && !gateScreen.classList.contains('hidden')) {
    clearStaleHash();
    forceScrollToTop();
    setBackgroundScrollLocked(true);
    gateScreen.scrollTop = 0;
  }

  // إظهار تنبيه لطيف لمتصفحات التطبيقات الداخلية فقط (تيك توك / إنستغرام / سناب شات)
  if (isInAppWebView()) {
    const notice = document.getElementById('inAppBrowserNotice');
    if (notice) notice.hidden = false;
  }

  // دعم إغلاق البوابة بزر الهروب Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const gate = document.getElementById('dhikrGateScreen');
      if (gate && !gate.classList.contains('hidden')) {
        triggerLightAndEnter();
      }
    }
  });
});

window.addEventListener('load', () => {
  const gateScreen = document.getElementById('dhikrGateScreen');
  if (gateScreen && !gateScreen.classList.contains('hidden')) {
    clearStaleHash();
    forceScrollToTop();
  }
});

window.addEventListener('pageshow', () => {
  const gateScreen = document.getElementById('dhikrGateScreen');
  if (gateScreen && !gateScreen.classList.contains('hidden')) {
    clearStaleHash();
    forceScrollToTop();
  }
});
