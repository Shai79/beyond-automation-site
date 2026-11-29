(function () {
  'use strict';

  function buildSkeletonGearPaths(cfg, cx, cy) {
    const { teeth, rRoot, rPitch, rOuter, rRimInner, rHubOuter, rHubInner, spokes, spokeHalfAngleDeg } = cfg;
    const step = (Math.PI * 2) / teeth;
    const pts = [];
    for (let i = 0; i < teeth; i++) {
      const base = i * step;
      const aRootL = base - step * 0.27;
      const aPitchL = base - step * 0.20;
      const aTipL = base - step * 0.125;
      const aTipR = base + step * 0.125;
      const aPitchR = base + step * 0.20;
      const aRootR = base + step * 0.27;
      pts.push([cx + Math.cos(aRootL) * rRoot, cy + Math.sin(aRootL) * rRoot]);
      pts.push([cx + Math.cos(aPitchL) * rPitch, cy + Math.sin(aPitchL) * rPitch]);
      pts.push([cx + Math.cos(aTipL) * rOuter, cy + Math.sin(aTipL) * rOuter]);
      pts.push([cx + Math.cos(aTipR) * rOuter, cy + Math.sin(aTipR) * rOuter]);
      pts.push([cx + Math.cos(aPitchR) * rPitch, cy + Math.sin(aPitchR) * rPitch]);
      pts.push([cx + Math.cos(aRootR) * rRoot, cy + Math.sin(aRootR) * rRoot]);
    }
    let d = `M ${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`;
    for (let i = 1; i < pts.length; i++) d += ` L ${pts[i][0].toFixed(2)} ${pts[i][1].toFixed(2)}`;
    d += ' Z';
    const sectorStep = (Math.PI * 2) / spokes;
    const spokeHalfRad = (spokeHalfAngleDeg * Math.PI) / 180;
    const hubHalfRad = spokeHalfRad * 1.45;
    for (let s = 0; s < spokes; s++) {
      const startA = s * sectorStep, endA = (s + 1) * sectorStep;
      const outerA1 = startA + spokeHalfRad, outerA2 = endA - spokeHalfRad;
      const innerA1 = startA + hubHalfRad, innerA2 = endA - hubHalfRad;
      if (outerA2 > outerA1 && innerA2 > innerA1) {
        const ox1 = (cx + Math.cos(outerA1) * rRimInner).toFixed(2), oy1 = (cy + Math.sin(outerA1) * rRimInner).toFixed(2);
        const ox2 = (cx + Math.cos(outerA2) * rRimInner).toFixed(2), oy2 = (cy + Math.sin(outerA2) * rRimInner).toFixed(2);
        const ix2 = (cx + Math.cos(innerA2) * rHubOuter).toFixed(2), iy2 = (cy + Math.sin(innerA2) * rHubOuter).toFixed(2);
        const ix1 = (cx + Math.cos(innerA1) * rHubOuter).toFixed(2), iy1 = (cy + Math.sin(innerA1) * rHubOuter).toFixed(2);
        d += ` M ${ox1} ${oy1} A ${rRimInner} ${rRimInner} 0 0 1 ${ox2} ${oy2} L ${ix2} ${iy2} A ${rHubOuter} ${rHubOuter} 0 0 0 ${ix1} ${iy1} Z`;
      }
    }
    d += ` M ${(cx + rHubInner).toFixed(2)} ${cy.toFixed(2)} A ${rHubInner} ${rHubInner} 0 1 0 ${(cx - rHubInner).toFixed(2)} ${cy.toFixed(2)} A ${rHubInner} ${rHubInner} 0 1 0 ${(cx + rHubInner).toFixed(2)} ${cy.toFixed(2)} Z`;
    const midRimR = ((rRoot + rRimInner) * 0.5).toFixed(2);
    const bearingR = ((rHubOuter + rHubInner) * 0.52).toFixed(2);
    return `<path d="${d}" fill="url(#hdr-brushed-silver)" fill-rule="evenodd" stroke="url(#hdr-metal-rim)" stroke-width="1.15" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="${midRimR}" stroke="rgba(255,255,255,0.34)" stroke-width="0.9" fill="none"/><circle cx="${cx}" cy="${cy}" r="${bearingR}" stroke="#E5B869" stroke-opacity="0.88" stroke-width="1.1" fill="none"/><circle cx="${cx}" cy="${cy}" r="${(rHubInner * 0.56).toFixed(2)}" fill="#E5B869"/>`;
  }

  function computeMeshingPhase(contactDeg, z1, z2) {
    const pitch1 = 360 / z1, pitch2 = 360 / z2;
    const frac1 = (((contactDeg % pitch1) + pitch1) % pitch1) / pitch1;
    return +(contactDeg + 180 - (0.5 - frac1) * pitch2).toFixed(2);
  }

  function buildDialTicks(cx, cy, rInner, rMinor, rMajor, count) {
    let minor = '', major = '';
    for (let i = 0; i < count; i++) {
      const a = i / count * Math.PI * 2, cos = Math.cos(a), sin = Math.sin(a), isMajor = i % 6 === 0, rOut = isMajor ? rMajor : rMinor;
      const x1 = (cx + cos * rInner).toFixed(2), y1 = (cy + sin * rInner).toFixed(2), x2 = (cx + cos * rOut).toFixed(2), y2 = (cy + sin * rOut).toFixed(2);
      if (isMajor) major += `M ${x1} ${y1} L ${x2} ${y2} `; else minor += `M ${x1} ${y1} L ${x2} ${y2} `;
    }
    return { minor, major };
  }

  function boot() {
    const host = document.getElementById('header-emblem-host');
    if (!host || host.dataset.ready === '1') return;
    host.dataset.ready = '1';

    const DIAL_CX = 110, DIAL_CY = 118;
    const masterCfg = { teeth: 16, rRoot: 22.4, rPitch: 26.0, rOuter: 29.2, rRimInner: 17.8, rHubOuter: 9.0, rHubInner: 4.5, spokes: 5, spokeHalfAngleDeg: 6.4 };
    const pinionCfg = { teeth: 10, rRoot: 12.8, rPitch: 16.25, rOuter: 19.2, rRimInner: 9.6, rHubOuter: 5.5, rHubInner: 2.6, spokes: 4, spokeHalfAngleDeg: 8.2 };
    const g1 = { x: 97.5, y: DIAL_CY };
    const centerDist = 42.9;
    const radUp = -41 * Math.PI / 180;
    const radDown = 41 * Math.PI / 180;
    const g2 = { x: +(g1.x + Math.cos(radUp) * centerDist).toFixed(2), y: +(g1.y + Math.sin(radUp) * centerDist).toFixed(2) };
    const g3 = { x: +(g1.x + Math.cos(radDown) * centerDist).toFixed(2), y: +(g1.y + Math.sin(radDown) * centerDist).toFixed(2) };
    const phaseG2 = computeMeshingPhase(-41, 16, 10);
    const phaseG3 = computeMeshingPhase(41, 16, 10);
    const ticks = buildDialTicks(DIAL_CX, DIAL_CY, 64.5, 67.2, 70.0, 72);

    host.innerHTML = `<svg width="74" height="68" viewBox="0 0 220 200" fill="none" xmlns="http://www.w3.org/2000/svg" class="header-emblem-svg" role="img" aria-label="Beyond Automation animated emblem"><defs><linearGradient id="hdr-brushed-silver" x1="15%" y1="10%" x2="85%" y2="90%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="35%" stop-color="#D4D4D8"/><stop offset="72%" stop-color="#8A8A96"/><stop offset="100%" stop-color="#C4C4CC"/></linearGradient><linearGradient id="hdr-metal-rim" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/><stop offset="50%" stop-color="#A1A1AA" stop-opacity="0.45"/><stop offset="100%" stop-color="#F4F4F5" stop-opacity="0.75"/></linearGradient><linearGradient id="hdr-knockout-band" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#09090D" stop-opacity="0.11"/><stop offset="10%" stop-color="#09090D" stop-opacity="0.7"/><stop offset="90%" stop-color="#09090D" stop-opacity="0.7"/><stop offset="100%" stop-color="#09090D" stop-opacity="0.11"/></linearGradient><path id="hdr-beyond-arc" d="M 38 72 A 84 84 0 0 1 182 72"/></defs><g id="hdr-arc-outer"><circle cx="${DIAL_CX}" cy="${DIAL_CY}" r="74.5" stroke="#D4D4D8" stroke-opacity="0.45" stroke-width="1.3" stroke-dasharray="36 12 10 10 48 16" stroke-linecap="round"/></g><path d="${ticks.minor}" stroke="#A1A1AA" stroke-opacity="0.42" stroke-width="1" stroke-linecap="round"/><path d="${ticks.major}" stroke="#F4F4F5" stroke-opacity="0.78" stroke-width="1.35" stroke-linecap="round"/><circle cx="${DIAL_CX}" cy="${DIAL_CY}" r="64" stroke="#F4F4F5" stroke-opacity="0.82" stroke-width="1.45"/><g id="hdr-arc-inner"><circle cx="${DIAL_CX}" cy="${DIAL_CY}" r="58.5" stroke="#E5B869" stroke-opacity="0.58" stroke-width="1.2" stroke-dasharray="24 10 6 8 34 14" stroke-linecap="round"/></g><circle cx="${DIAL_CX}" cy="${DIAL_CY - 64}" r="2.2" fill="#E5B869"/><circle cx="${DIAL_CX}" cy="${DIAL_CY + 64}" r="2.2" fill="#E5B869"/><circle cx="${DIAL_CX - 64}" cy="${DIAL_CY}" r="2" fill="#E5B869"/><circle cx="${DIAL_CX + 64}" cy="${DIAL_CY}" r="2" fill="#E5B869"/><g id="hdr-gear-master">${buildSkeletonGearPaths(masterCfg, g1.x, g1.y)}</g><g id="hdr-gear-upper">${buildSkeletonGearPaths(pinionCfg, g2.x, g2.y)}</g><g id="hdr-gear-lower">${buildSkeletonGearPaths(pinionCfg, g3.x, g3.y)}</g><rect x="14" y="${DIAL_CY - 15.5}" width="192" height="31" rx="4" fill="url(#hdr-knockout-band)"/><line x1="28" y1="${DIAL_CY - 15.5}" x2="192" y2="${DIAL_CY - 15.5}" stroke="rgba(255,255,255,0.14)" stroke-width="0.7"/><line x1="28" y1="${DIAL_CY + 15.5}" x2="192" y2="${DIAL_CY + 15.5}" stroke="rgba(255,255,255,0.14)" stroke-width="0.7"/><text x="${DIAL_CX}" y="${DIAL_CY + 0.8}" text-anchor="middle" dominant-baseline="central" fill="#FFFFFF" font-family="'Space Grotesk', system-ui, sans-serif" font-weight="700" font-size="22.5" letter-spacing="0.06em">AUTOMATION</text><text fill="#E5B869" font-family="'Space Grotesk', system-ui, sans-serif" font-weight="700" font-size="23.5" letter-spacing="0.26em"><textPath href="#hdr-beyond-arc" startOffset="50%" text-anchor="middle">BEYOND</textPath></text></svg>`;

    const heroEmblemHost = document.getElementById('hero-emblem-host');
    const emblemSvg = host.querySelector('svg');
    if (heroEmblemHost && emblemSvg && !heroEmblemHost.dataset.ready) {
      heroEmblemHost.dataset.ready = '1';
      heroEmblemHost.innerHTML = emblemSvg.outerHTML.replace(/hdr-/g, 'hero-').replace('header-emblem-svg', 'hero-emblem-svg').replace('aria-label="Beyond Automation animated emblem"', 'aria-hidden="true" focusable="false"').replace(/width="74" height="68"/, '');
    }

    const gearMasterEl = document.getElementById('hdr-gear-master');
    const gearUpperEl = document.getElementById('hdr-gear-upper');
    const gearLowerEl = document.getElementById('hdr-gear-lower');
    const arcOuterEl = document.getElementById('hdr-arc-outer');
    const arcInnerEl = document.getElementById('hdr-arc-inner');
    const heroMotionEls = ['hero-gear-master', 'hero-gear-upper', 'hero-gear-lower', 'hero-arc-outer', 'hero-arc-inner'].map(id => document.getElementById(id));
    const canvas = document.getElementById('automation-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    let width = 0, height = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { targetX: 0.72, targetY: 0.36, x: 0.72, y: 0.36 };
    const silkPlanes = [{ yAnchor: 0.24, amp: 0.085, freq: 2.1, speed: 0.42, phase: 0.0, thickness: 0.20, fillTop: 'rgba(180, 184, 196, 0.075)', fillBottom: 'rgba(24, 26, 34, 0.01)', rimColor: 'rgba(229, 184, 105, 0.28)', rimWidth: 1.2 }, { yAnchor: 0.38, amp: 0.095, freq: 1.85, speed: -0.34, phase: 1.7, thickness: 0.24, fillTop: 'rgba(148, 152, 168, 0.065)', fillBottom: 'rgba(14, 15, 22, 0.01)', rimColor: 'rgba(212, 212, 216, 0.22)', rimWidth: 1.0 }, { yAnchor: 0.54, amp: 0.08, freq: 2.35, speed: 0.38, phase: 3.1, thickness: 0.22, fillTop: 'rgba(229, 184, 105, 0.055)', fillBottom: 'rgba(12, 13, 18, 0.01)', rimColor: 'rgba(229, 184, 105, 0.32)', rimWidth: 1.15 }];
    const contourCount = 22, segments = 72;
    const contours = Array.from({ length: contourCount }, (_, i) => {
      const norm = i / (contourCount - 1), isGoldAccent = i % 5 === 2;
      return { norm, baseYFrac: 0.18 + norm * 0.54, phase: norm * Math.PI * 2.4, speed: 0.48 + i % 4 * 0.09, isGoldAccent, alpha: isGoldAccent ? 0.22 + Math.sin(norm * Math.PI) * 0.18 : 0.08 + Math.sin(norm * Math.PI) * 0.16, lineWidth: isGoldAccent ? 1.15 : 0.85 };
    });
    function resizeCanvas() {
      if (!canvas || !ctx) return;
      width = Math.max(canvas.clientWidth || 1920, 1); height = Math.max(canvas.clientHeight || 1080, 1); dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr); canvas.height = Math.floor(height * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function evalContourPoint(contour, u, time, mx, my) {
      const x = width * (0.24 + u * 0.84);
      const slopeLift = -u * height * 0.11;
      const harmonic1 = Math.sin(u * 4.4 - time * contour.speed + contour.phase);
      const harmonic2 = Math.cos(u * 2.6 + time * 0.32 - contour.norm * 3.1);
      const crestEnvelope = Math.sin(u * Math.PI);
      const waveY = (harmonic1 * height * 0.048 + harmonic2 * height * 0.032) * (0.45 + crestEnvelope * 0.75);
      const y = height * contour.baseYFrac + slopeLift + waveY + my * (0.25 + contour.norm * 0.55) + mx * 0.12 * (contour.norm - 0.5);
      return { x: x + mx * (0.15 + u * 0.45), y };
    }
    function updateClock() {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(now);
      const tzPart = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', timeZoneName: 'short' }).formatToParts(now).find(part => part.type === 'timeZoneName');
      const readout = `LDN ${timeStr} ${tzPart ? tzPart.value : 'GMT'}`;
      const desktop = document.getElementById('london-time-desktop');
      const mobile = document.getElementById('london-time-mobile');
      if (desktop) desktop.textContent = readout;
      if (mobile) mobile.textContent = readout;
    }
    document.querySelectorAll('.reveal').forEach((node, i) => {
      requestAnimationFrame(() => {
        node.style.transitionDelay = `${80 + i * 100}ms`;
        node.classList.add('is-in');
      });
    });
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const iconHamburger = document.getElementById('icon-hamburger');
    const iconClose = document.getElementById('icon-close');
    function closeMobileDrawer() {
      if (!mobileDrawer || mobileDrawer.classList.contains('hidden')) return;
      mobileDrawer.classList.add('hidden');
      iconHamburger && iconHamburger.classList.remove('hidden');
      iconClose && iconClose.classList.add('hidden');
      mobileToggle && mobileToggle.setAttribute('aria-expanded', 'false');
    }
    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener('click', function () {
        const willOpen = mobileDrawer.classList.contains('hidden');
        mobileDrawer.classList.toggle('hidden');
        iconHamburger && iconHamburger.classList.toggle('hidden');
        iconClose && iconClose.classList.toggle('hidden');
        mobileToggle.setAttribute('aria-expanded', String(willOpen));
      });
    }
    const toast = document.getElementById('nav-toast');
    const toastText = document.getElementById('nav-toast-text');
    let toastTimer = null;
    function showToast(msg) {
      if (!toast || !toastText) return;
      toastText.textContent = msg;
      toast.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
    }
    const navSections = { 'AI Solutions': 'practical-ai', 'Build a POC': 'build-poc', 'Custom Systems': 'custom-systems', 'Projects': 'selected-projects' };
    document.querySelectorAll('[data-nav-target]').forEach(btn => btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-nav-target');
      closeMobileDrawer();
      const section = navSections[target] && document.getElementById(navSections[target]);
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else showToast(`"${target}" section will connect below in the full page`);
    }));
    const projectsLink = document.getElementById('selected-projects-link');
    if (projectsLink) projectsLink.addEventListener('click', () => document.getElementById('selected-projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    const scrollExploreBtn = document.getElementById('scroll-explore-btn');
    if (scrollExploreBtn) scrollExploreBtn.addEventListener('click', () => showToast('Scrolls down to Practical AI Solutions in the full page'));
    const modal = document.getElementById('consultation-modal');
    const backdrop = document.getElementById('modal-backdrop');
    const closeBtn = document.getElementById('modal-close-btn');
    const doneBtn = document.getElementById('modal-done-btn');
    const bookingForm = document.getElementById('booking-form');
    const confirmationEl = document.getElementById('booking-confirmation');
    const confirmationDetails = document.getElementById('confirmation-details');
    const formatButtons = Array.from(document.querySelectorAll('.format-choice'));
    let chosenFormat = 'Meet in London';
    function openModal() {
      if (!modal) return;
      closeMobileDrawer();
      bookingForm && bookingForm.classList.remove('hidden');
      confirmationEl && confirmationEl.classList.add('hidden');
      modal.classList.remove('hidden');
      modal.classList.add('is-open');
    }
    function closeModal() {
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('is-open');
    }
    document.querySelectorAll('[data-open-modal="true"]').forEach(btn => btn.addEventListener('click', openModal));
    closeBtn && closeBtn.addEventListener('click', closeModal);
    doneBtn && doneBtn.addEventListener('click', closeModal);
    backdrop && backdrop.addEventListener('click', closeModal);
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) closeModal();
    });
    formatButtons.forEach(btn => btn.addEventListener('click', function () {
      chosenFormat = btn.getAttribute('data-meeting-format') || 'Meet in London';
      formatButtons.forEach(b => b.classList.toggle('is-active', b === btn));
    }));
    if (bookingForm) bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = (document.getElementById('input-name') || {}).value || 'there';
      const companyValue = ((document.getElementById('input-company') || {}).value || '').trim();
      const company = companyValue ? ` from ${companyValue}` : '';
      if (confirmationDetails) confirmationDetails.textContent = `Thanks, ${name.trim() || 'there'}${company}. This ${chosenFormat.toLowerCase()} consultation preview is saved on this Mac only. No email was sent and no booking was made.`;
      bookingForm.classList.add('hidden');
      confirmationEl && confirmationEl.classList.remove('hidden');
      bookingForm.reset();
    });
    window.addEventListener('mousemove', function (e) {
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        pointer.targetX = (e.clientX - rect.left) / Math.max(rect.width, 1);
        pointer.targetY = (e.clientY - rect.top) / Math.max(rect.height, 1);
      } else {
        pointer.targetX = e.clientX / Math.max(window.innerWidth, 1);
        pointer.targetY = e.clientY / Math.max(window.innerHeight, 1);
      }
    }, { passive: true });
    window.addEventListener('touchmove', function (e) {
      if (e.touches && e.touches[0]) {
        if (canvas) {
          const rect = canvas.getBoundingClientRect();
          pointer.targetX = (e.touches[0].clientX - rect.left) / Math.max(rect.width, 1);
          pointer.targetY = (e.touches[0].clientY - rect.top) / Math.max(rect.height, 1);
        } else {
          pointer.targetX = e.touches[0].clientX / Math.max(window.innerWidth, 1);
          pointer.targetY = e.touches[0].clientY / Math.max(window.innerHeight, 1);
        }
      }
    }, { passive: true });
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    updateClock();
    setInterval(updateClock, 1000);
    let startTime = performance.now();
    function loop(now) {
      const elapsedSec = (now - startTime) * 0.001;
      const aMaster = elapsedSec * 54 % 360, aPinion = elapsedSec * -86.4 % 360, aOuterArc = elapsedSec * 24 % 360, aInnerArc = elapsedSec * -16 % 360;
      gearMasterEl && gearMasterEl.setAttribute('transform', `rotate(${aMaster.toFixed(2)}, ${g1.x}, ${g1.y})`);
      gearUpperEl && gearUpperEl.setAttribute('transform', `rotate(${(phaseG2 + aPinion).toFixed(2)}, ${g2.x}, ${g2.y})`);
      gearLowerEl && gearLowerEl.setAttribute('transform', `rotate(${(phaseG3 + aPinion).toFixed(2)}, ${g3.x}, ${g3.y})`);
      arcOuterEl && arcOuterEl.setAttribute('transform', `rotate(${aOuterArc.toFixed(2)}, ${DIAL_CX}, ${DIAL_CY})`);
      arcInnerEl && arcInnerEl.setAttribute('transform', `rotate(${aInnerArc.toFixed(2)}, ${DIAL_CX}, ${DIAL_CY})`);
      heroMotionEls.forEach((el, i) => el && el.setAttribute('transform', [
        `rotate(${aMaster.toFixed(2)}, ${g1.x}, ${g1.y})`,
        `rotate(${(phaseG2 + aPinion).toFixed(2)}, ${g2.x}, ${g2.y})`,
        `rotate(${(phaseG3 + aPinion).toFixed(2)}, ${g3.x}, ${g3.y})`,
        `rotate(${aOuterArc.toFixed(2)}, ${DIAL_CX}, ${DIAL_CY})`,
        `rotate(${aInnerArc.toFixed(2)}, ${DIAL_CX}, ${DIAL_CY})`
      ][i]));
      if (canvas && ctx && width > 0 && height > 0) {
        pointer.x += (pointer.targetX - pointer.x) * 0.045;
        pointer.y += (pointer.targetY - pointer.y) * 0.045;
        const mx = (pointer.x - 0.5) * 64, my = (pointer.y - 0.5) * 48;
        ctx.fillStyle = '#050507';
        ctx.fillRect(0, 0, width, height);
        const glowX = width * 0.76 + mx * 0.6, glowY = height * 0.36 + my * 0.5, glowR = Math.max(width, height) * 0.52;
        const ambientGrad = ctx.createRadialGradient(glowX, glowY, 12, glowX, glowY, glowR);
        ambientGrad.addColorStop(0, 'rgba(229, 184, 105, 0.095)');
        ambientGrad.addColorStop(0.45, 'rgba(160, 166, 182, 0.055)');
        ambientGrad.addColorStop(1, 'rgba(5, 5, 7, 0)');
        ctx.fillStyle = ambientGrad;
        ctx.fillRect(0, 0, width, height);
        for (const plane of silkPlanes) {
          const topPts = [], botPts = [];
          for (let j = 0; j <= segments; j++) {
            const u = j / segments;
            const x = width * (0.28 + u * 0.80) + mx * (0.2 + u * 0.4);
            const wave = Math.sin(u * plane.freq * Math.PI - elapsedSec * plane.speed + plane.phase) * height * plane.amp + Math.cos(u * 3.1 + elapsedSec * 0.28 + plane.phase) * height * 0.025;
            const slope = -u * height * 0.12;
            const yTop = height * plane.yAnchor + slope + wave + my * 0.3;
            const localThick = height * plane.thickness * (0.65 + 0.35 * Math.sin(u * Math.PI + elapsedSec * 0.3));
            topPts.push({ x, y: yTop }); botPts.push({ x, y: yTop + localThick });
          }
          ctx.beginPath();
          ctx.moveTo(topPts[0].x, topPts[0].y);
          for (let j = 1; j <= segments; j++) ctx.lineTo(topPts[j].x, topPts[j].y);
          for (let j = segments; j >= 0; j--) ctx.lineTo(botPts[j].x, botPts[j].y);
          ctx.closePath();
          const planeGrad = ctx.createLinearGradient(width * 0.32, height * 0.16, width * 0.98, height * 0.72);
          planeGrad.addColorStop(0, 'rgba(5, 5, 7, 0)'); planeGrad.addColorStop(0.35, plane.fillTop); planeGrad.addColorStop(0.85, plane.fillBottom); planeGrad.addColorStop(1, 'rgba(5, 5, 7, 0)');
          ctx.fillStyle = planeGrad; ctx.fill();
          ctx.beginPath(); ctx.moveTo(topPts[0].x, topPts[0].y); for (let j = 1; j <= segments; j++) ctx.lineTo(topPts[j].x, topPts[j].y);
          const rimGrad = ctx.createLinearGradient(width * 0.28, 0, width, 0);
          rimGrad.addColorStop(0, 'rgba(229, 184, 105, 0)'); rimGrad.addColorStop(0.32, plane.rimColor); rimGrad.addColorStop(0.85, plane.rimColor); rimGrad.addColorStop(1, 'rgba(229, 184, 105, 0)');
          ctx.strokeStyle = rimGrad; ctx.lineWidth = plane.rimWidth; ctx.stroke();
        }
        for (const contour of contours) {
          ctx.beginPath();
          for (let j = 0; j <= segments; j++) {
            const u = j / segments, pt = evalContourPoint(contour, u, elapsedSec, mx, my);
            if (j === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
          }
          const rgb = contour.isGoldAccent ? '229, 184, 105' : '212, 212, 216';
          const strokeGrad = ctx.createLinearGradient(width * 0.24, 0, width * 1.04, 0);
          strokeGrad.addColorStop(0, `rgba(${rgb}, 0)`); strokeGrad.addColorStop(0.24, `rgba(${rgb}, ${(contour.alpha * 0.55).toFixed(3)})`); strokeGrad.addColorStop(0.64, `rgba(${rgb}, ${contour.alpha.toFixed(3)})`); strokeGrad.addColorStop(0.92, `rgba(${rgb}, ${(contour.alpha * 0.65).toFixed(3)})`); strokeGrad.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.strokeStyle = strokeGrad; ctx.lineWidth = contour.lineWidth; ctx.stroke();
        }
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

  function fitHomeStage() {
    const stage = document.querySelector('[data-home-stage]');
    const wrap = stage && stage.parentElement;
    if (!stage || !wrap || !document.body.classList.contains('is-home')) return;
    const designW = 1920;
    const scale = wrap.clientWidth / designW;
    stage.style.transform = 'scale(' + scale + ')';
    wrap.style.height = Math.ceil(stage.scrollHeight * scale) + 'px';
  }
  window.fitHomeStage = fitHomeStage;
  fitHomeStage();
  requestAnimationFrame(fitHomeStage);
  window.addEventListener('resize', fitHomeStage);
  const photo = document.querySelector('.services-scene-photo');
  if (photo) photo.addEventListener('load', fitHomeStage, { once: true });

  }

  function waitForHome() {
    if (document.getElementById('header-emblem-host')) boot();
    else setTimeout(waitForHome, 50);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', waitForHome);
  else waitForHome();
})();
