(() => {
  const GLOW_APPLE_SVG = `
    <svg class="macrosnap-calorie-svg" viewBox="0 0 64 64" fill="none" aria-label="קלוריות">
      <defs>
        <linearGradient id="msAppleGrad" x1="12" y1="12" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#34d399"/>
          <stop offset="55%" stop-color="#10b981"/>
          <stop offset="100%" stop-color="#fbbf24"/>
        </linearGradient>
        <linearGradient id="msLeafGrad" x1="32" y1="6" x2="46" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#6ee7b7"/>
          <stop offset="100%" stop-color="#10b981"/>
        </linearGradient>
      </defs>
      <path d="M33 17C33 11 39 7 45 7C45 13 40 17 33 17Z" fill="url(#msLeafGrad)"/>
      <path d="M32 19C32 15 30 12 28 10" stroke="#a7f3d0" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M32 21C27 18 19 20 15.5 27C11.5 35 15.5 47 22 52.5C25.5 55.5 29 54 32 52.5C35 54 38.5 55.5 42 52.5C48.5 47 52.5 35 48.5 27C45 20 37 18 32 21Z"
            fill="url(#msAppleGrad)" fill-opacity="0.24" stroke="url(#msAppleGrad)" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M21 37H27L30 30L34 42L37 35L39 37H43"
            stroke="#fef08a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="15" cy="21" r="1.6" fill="#6ee7b7"/>
      <circle cx="50" cy="23" r="1.8" fill="#fde047"/>
    </svg>
  `;

  function replaceFire() {
    const center = document.querySelector('.ring-center');
    if (center && !center.dataset.patched && center.textContent.trim() === '🔥') {
      center.innerHTML = GLOW_APPLE_SVG;
      center.dataset.patched = '1';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', replaceFire);
  } else {
    replaceFire();
  }
})();
