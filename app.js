(() => {
  'use strict';

  const STORAGE_KEY = 'nirmanasafe_zero_cloud_v1';

  const esc = (str) => String(str ?? '').replace(/[&<>"']/g, (m) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]
  ));

  const formatINR = (num) => '₹' + Math.round(Number(num) || 0).toLocaleString('en-IN');

  const getDefaultState = () => ({
    profile: {
      owner: 'Rohan',
      project: '2BHK Indiranagar',
      city: 'Bengaluru',
      contractor: 'Raju Bhaiya',
      phone: '9876543210',
      warrantyDays: 60,
      warrantyRemaining: 42
    },
    activeTab: 'home',
    feedLang: 'hinglish',
    auditPreset: '2bhk',
    auditFilter: 'all',
    negLang: 'hinglish',
    matFilter: 'all',
    matSearch: '',
    snagFilter: 'all',
    waLang: 'hinglish',
    waSyncCount: 0,
    selectedMilestoneId: 3,

    milestones: [
      { id: 1, name: 'Safai, Demolition & Floor Prep', amount: 120000, status: 'released', date: '12 Dec 2026', proofs: 6, utr: 'NS-20261212-8812', note: 'Malba hat gaya — sab bilkul clean!' },
      { id: 2, name: 'Concealed Plumbing & Wiring', amount: 220000, status: 'released', date: '22 Dec 2026', proofs: 11, utr: 'NS-20261222-9140', note: 'Ashirvad pipes & Finolex wiring pass.' },
      { id: 3, name: 'Waterproofing & Screed', amount: 180000, status: 'pending_review', date: '31 Dec 2026', proofs: 4, utr: null, note: '24hr pani test ki 4 GPS photos check pending hain.' },
      { id: 4, name: 'Tiling, Granite & Ceiling', amount: 280000, status: 'locked', date: 'Est. 14 Jan 2027', proofs: 0, utr: null, note: 'Tile sound test ke baad release hoga.' },
      { id: 5, name: 'Modular Kitchen & Painting', amount: 340000, status: 'locked', date: 'Est. 02 Feb 2027', proofs: 0, utr: null, note: 'BWP ply stamp + 2-coat Royale finish.' },
      { id: 6, name: '60-Din Warranty Protection (8%)', amount: 100000, status: 'holdback', date: 'Est. 10 Apr 2027', proofs: 0, utr: null, note: 'Handover ke baad saare points perfect hone par milega.' }
    ],

    activity: [
      { time: '10:14 AM', tag: 'WhatsApp', en: 'Raju Bhaiya shared 4 GPS photos for Waterproofing.', hinglish: 'Raju Bhaiya ne Waterproofing ki 4 GPS photos bheji hain.' },
      { time: 'Kal', tag: 'Dhyan Dein', en: 'Cement mismatch caught: 20 bags local PPC instead of OPC 53.', hinglish: 'Accha hua check kar liya! 20 cement bags local brand ke aaye — replace ke liye bola.' },
      { time: '22 Dec', tag: 'Paid Safely', en: 'Marked ₹2,20,000 paid for Plumbing & Wiring.', hinglish: 'Plumbing & Wiring ke ₹2,20,000 bina tension clear huye ✓' }
    ],

    quotePresets: {
      '2bhk': {
        label: '2BHK Full Renovation BOQ',
        quoted: 1295000,
        fair: 1142000,
        items: [
          { item: 'UltraTech Cement OPC 53 (180 bags)', spec: '₹460/bag lagaya hai', rate: '₹460/bag', market: '₹385–₹405', saving: 11700, flag: 'overpriced', tip: 'Sahi dealer se ₹11.7k bachenge' },
          { item: 'Finolex FR-LSH Wiring', spec: 'Bundle rate — coil count nahi likha', rate: '₹1,18,000', market: '₹86k–₹94k', saving: 28000, flag: 'overpriced', tip: 'Per-coil bill maang kar ₹28k bachao' },
          { item: 'Bathroom Waterproofing (2 bath)', spec: 'Brand naam nahi likha', rate: '₹58,000', market: '₹32k–₹38k', saving: 23000, flag: 'missing', tip: 'Dr. Fixit + 24hr test add karwao' },
          { item: 'Vitrified Tiles + Fixing (950 sq ft)', spec: 'Kajaria 600×1200mm', rate: '₹210/sq ft', market: '₹145–₹165', saving: 52250, flag: 'overpriced', tip: 'Sabse badi bachat — ₹52k!' },
          { item: 'Modular Kitchen (BWP 710 Ply)', spec: 'Hinges brand unlisted', rate: '₹2,65,000', market: '₹2.2L–₹2.45L', saving: 38050, flag: 'missing', tip: 'Hettich/Ebco naam likhwao' },
          { item: 'Painting (Putty + 2 coats Royale)', spec: 'Asian Paints, 2,400 sq ft', rate: '₹40/sq ft', market: '₹36–₹42', saving: 0, flag: 'fair', tip: 'Bilkul sahi rate hai ✓' }
        ]
      },
      'kitchen': {
        label: 'Kitchen & 2 Baths Remodel',
        quoted: 485000,
        fair: 412000,
        items: [
          { item: 'Ashirvad CPVC Plumbing', spec: 'Hot & cold lines', rate: '₹74,000', market: '₹52k–₹60k', saving: 18000, flag: 'overpriced', tip: 'Pressure test add karo' },
          { item: 'Black Galaxy Granite', spec: '18mm edge polish', rate: '₹425/sq ft', market: '₹280–₹330', saving: 20000, flag: 'overpriced', tip: 'Direct yard se ₹20k bachega' },
          { item: 'Kitchen Waterproofing', spec: 'Brand missing', rate: '₹35,000', market: '₹12k–₹16k', saving: 21000, flag: 'missing', tip: 'Warranty + brand likhwao' },
          { item: 'Anti-Skid Bath Tiles', spec: 'Somany, 140 sq ft', rate: '₹160/sq ft', market: '₹145–₹165', saving: 0, flag: 'fair', tip: 'Fair rate ✓' }
        ]
      },
      'kaccha': {
        label: 'Kaccha Bill #14 (Handwritten)',
        quoted: 146500,
        fair: 118000,
        items: [
          { item: 'M-Sand & River Sand (4 loads)', spec: 'Weight slip missing', rate: '₹12,000/load', market: '₹8.5k–₹9.8k', saving: 11000, flag: 'missing', tip: 'Dharamkanta slip maango' },
          { item: 'TMT Steel (Fe 550D, 950 kg)', spec: 'Tata Tiscon likha hai', rate: '₹80/kg', market: '₹62–₹66/kg', saving: 14250, flag: 'overpriced', tip: 'GST bill check karo' },
          { item: 'Labour Hafta (6 helpers)', spec: 'Attendance missing', rate: '₹937/din', market: '₹650–₹750', saving: 3250, flag: 'overpriced', tip: 'Hajiri confirm karo' }
        ]
      }
    },

    materials: [
      { id: 1, name: 'UltraTech Cement OPC 53', category: 'Civil', agreed: 'UltraTech OPC 53', delivered: '20 Local PPC aaye', qtyOrdered: '40 bags', qtyLogged: '20 OPC / 20 PPC', status: 'mismatch', time: 'Kal · 4:10 PM', invoice: 'INV-442', geo: '12.9719° N, 77.6412° E', photo: null },
      { id: 2, name: 'Finolex FR-LSH House Wire', category: 'Electrical', agreed: '2.5 sq mm FR-LSH', delivered: '2.5 sq mm FR-LSH', qtyOrdered: '8 coils', qtyLogged: '8 coils (sealed)', status: 'verified', time: '21 Dec · 11:30 AM', invoice: 'INV-398', geo: '12.9719° N, 77.6412° E', photo: null },
      { id: 3, name: 'Ashirvad FlowGuard CPVC', category: 'Plumbing', agreed: 'SDR 11 Pipes', delivered: 'SDR 11 Pipes', qtyOrdered: '24 lengths', qtyLogged: '24 lengths', status: 'verified', time: '19 Dec · 02:15 PM', invoice: 'INV-384', geo: '12.9719° N, 77.6412° E', photo: null },
      { id: 4, name: 'Dr. Fixit Pidifin 2K', category: 'Civil', agreed: '15kg Combo Pack', delivered: '15kg Combo Pack', qtyOrdered: '3 sets', qtyLogged: '3 sets', status: 'verified', time: '29 Dec · 09:40 AM', invoice: 'INV-451', geo: '12.9719° N, 77.6412° E', photo: null }
    ],

    snags: [
      { id: 1, title: 'Master Bath shower slope thoda aur smooth karna hai', room: 'Master Bath', severity: 'High', status: 'open', logged: '30 Dec 2026' },
      { id: 2, title: 'Kitchen window ke upar hairline plaster touch-up', room: 'Kitchen', severity: 'Medium', status: 'open', logged: '29 Dec 2026' },
      { id: 3, title: 'Bedroom 2 switchboard seedha karna tha (~4mm)', room: 'Bedroom 2', severity: 'Low', status: 'fixed', logged: '26 Dec 2026' },
      { id: 4, title: 'Balcony railing bolt cap laga diya', room: 'Balcony', severity: 'Low', status: 'verified', logged: '20 Dec 2026' }
    ],

    waMessages: [
      { from: 'bot', en: 'Namaste! Funds are safely planned stage-by-stage. Send waterproofing photos to confirm Stage 3.', hinglish: 'Namaste! Paisa stage-by-stage safe hai. Waterproofing ki photo bhejein, Stage 3 confirm karwa denge.', hindi: 'नमस्ते! पैसा स्टेज-बाय-स्टेज सेफ है। वॉटरप्रूफिंग की फोटो भेजें, स्टेज 3 कन्फर्म करवा देंगे।', time: '09:50 AM' },
      { from: 'contractor', en: 'Sir, master bathroom waterproofing done. Sending 4 photos.', hinglish: 'Ji bhaiya, bathroom waterproofing bilkul pakka ho gaya. 4 photo bhej raha hu.', hindi: 'जी भैया, बाथरूम की वॉटरप्रूफिंग हो गई है। 4 फोटो भेज रहा हूँ।', time: '10:14 AM' },
      { from: 'bot', en: '✅ Great work! Photos saved safely on device.', hinglish: '✅ Bahut badhiya! Photos save ho gayi hain. OK milte hi payout clear hoga!', hindi: '✅ बहुत बढ़िया! फोटो सेव हो गई हैं। मंज़ूरी मिलते ही पेमेंट क्लियर होगा!', time: '10:14 AM' }
    ]
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      return { ...getDefaultState(), ...parsed, profile: { ...getDefaultState().profile, ...(parsed.profile || {}) } };
    } catch {
      return getDefaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('Phone storage full hai — purani photos hata kar Backup download karein.');
    }
  }

  function waUrl(text) {
    const cleanPhone = String(state.profile.phone || '').replace(/\D/g, '').slice(-10);
    const num = cleanPhone.length === 10 ? '91' + cleanPhone : '';
    return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    document.getElementById('toastText').textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  const openDialog = (id) => { const d = document.getElementById(id); if (d && !d.open) d.showModal(); };
  const closeDialog = (id) => { const d = document.getElementById(id); if (d && d.open) d.close(); };

  document.querySelectorAll('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));
  document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => closeDialog(b.dataset.close)));

  // ---- PWA Install Prompt ----
  let deferredInstallPrompt = null;
  const installBtn = document.getElementById('installAppBtn');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    installBtn.hidden = false;
  });
  installBtn.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') showToast('NirmanaSafe home screen par install ho raha hai!');
    deferredInstallPrompt = null;
    installBtn.hidden = true;
  });

  // ---- Tabs ----
  const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

  function switchTab(name) {
    state.activeTab = name;
    tabBtns.forEach((btn) => {
      const active = btn.dataset.tab === name;
      btn.setAttribute('aria-selected', String(active));
      btn.classList.toggle('active', active);
    });
    panels.forEach((p) => { p.hidden = p.id !== `panel-${name}`; });
    saveState();
  }

  tabBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); const n = tabBtns[(idx + 1) % tabBtns.length]; n.focus(); switchTab(n.dataset.tab); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); const p = tabBtns[(idx - 1 + tabBtns.length) % tabBtns.length]; p.focus(); switchTab(p.dataset.tab); }
    });
  });

  document.getElementById('openPsychBtn').addEventListener('click', () => openDialog('psychModal'));
  document.getElementById('headerBotBtn').addEventListener('click', () => switchTab('whatsapp'));
  document.getElementById('goToWhatsappFromFeed').addEventListener('click', () => switchTab('whatsapp'));
  document.getElementById('printReportBtn').addEventListener('click', () => window.print());

  // ---- Settings & JSON Backup ----
  document.getElementById('openSettingsBtn').addEventListener('click', () => {
    document.getElementById('setOwner').value = state.profile.owner;
    document.getElementById('setProject').value = state.profile.project;
    document.getElementById('setContractor').value = state.profile.contractor;
    document.getElementById('setPhone').value = state.profile.phone;
    document.getElementById('setCity').value = state.profile.city;
    document.getElementById('setWarrantyDays').value = state.profile.warrantyDays;
    openDialog('settingsModal');
  });

  document.getElementById('settingsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.profile.owner = document.getElementById('setOwner').value.trim();
    state.profile.project = document.getElementById('setProject').value.trim();
    state.profile.contractor = document.getElementById('setContractor').value.trim();
    state.profile.phone = document.getElementById('setPhone').value.trim();
    state.profile.city = document.getElementById('setCity').value.trim();
    state.profile.warrantyDays = Math.max(7, Number(document.getElementById('setWarrantyDays').value) || 60);
    state.profile.warrantyRemaining = Math.min(state.profile.warrantyRemaining, state.profile.warrantyDays);
    saveState();
    closeDialog('settingsModal');
    renderAll();
    showToast('Project details phone par save ho gayi ✓');
  });

  document.getElementById('exportJsonBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nirmanasafe-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON download ho gaya — WhatsApp par share kar sakte ho!');
  });

  document.getElementById('importJsonInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        if (!Array.isArray(imported.milestones)) throw new Error('Invalid file');
        state = { ...getDefaultState(), ...imported };
        saveState();
        closeDialog('settingsModal');
        renderAll();
        showToast('Backup restore ho gaya ✓');
      } catch {
        showToast('Ye valid NirmanaSafe backup file nahi hai.');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  document.getElementById('resetDemoBtn').addEventListener('click', () => {
    state = getDefaultState();
    saveState();
    closeDialog('settingsModal');
    renderAll();
    showToast('Demo data reset ho gaya.');
  });

  // ---- Header ----
  function renderHeader() {
    document.getElementById('headerSub').textContent = `${state.profile.project}, ${state.profile.city} · Thekedar: ${state.profile.contractor}`;
    document.getElementById('heroKicker').textContent = `Namaste ${state.profile.owner} ji 👋 · Zero-Cloud Digital Umpire`;
  }

  // ---- Tab 1: Home & Escrow ----
  function renderHome() {
    const total = state.milestones.reduce((s, m) => s + m.amount, 0);
    const released = state.milestones.filter((m) => m.status === 'released').reduce((s, m) => s + m.amount, 0);
    const pendingAmt = state.milestones.filter((m) => m.status === 'pending_review').reduce((s, m) => s + m.amount, 0);
    const disputedAmt = state.milestones.filter((m) => m.status === 'disputed').reduce((s, m) => s + m.amount, 0);
    const holdback = state.milestones.filter((m) => m.status === 'holdback').reduce((s, m) => s + m.amount, 0);
    const lockedUpcoming = state.milestones.filter((m) => m.status === 'locked').reduce((s, m) => s + m.amount, 0);
    const safeBalance = lockedUpcoming + pendingAmt + disputedAmt;
    const doneCount = state.milestones.filter((m) => m.status === 'released').length;
    const pct = state.milestones.length ? Math.round((doneCount / state.milestones.length) * 100) : 0;

    document.getElementById('kpiSafe').textContent = formatINR(safeBalance);
    document.getElementById('kpiSafeSub').textContent = pendingAmt > 0 ? `${formatINR(pendingAmt)} check pending` : disputedAmt > 0 ? `${formatINR(disputedAmt)} safe hold par` : 'Saara paisa surakshit';
    document.getElementById('kpiReleased').textContent = formatINR(released);
    document.getElementById('kpiReleasedSub').textContent = `${doneCount} of ${state.milestones.length} stages clear`;
    document.getElementById('kpiHoldback').textContent = formatINR(holdback);
    document.getElementById('kpiHoldbackSub').textContent = `Handover ke ${state.profile.warrantyDays} din baad tak lock`;
    document.getElementById('totalBudgetTitle').textContent = `Aapke Ghar Ka Safar (Total: ${formatINR(total)})`;
    document.getElementById('stageCountChip').textContent = `${state.milestones.length} Stages`;

    const pending = state.milestones.find((m) => m.status === 'pending_review');
    const disputed = state.milestones.find((m) => m.status === 'disputed');
    const heroHead = document.getElementById('heroHeadline');
    const heroSub = document.getElementById('heroSub');
    const heroCta = document.getElementById('heroCtaWrap');

    if (pending) {
      heroHead.innerHTML = `Aapka ghar <span class="text-teal tabular">${pct}%</span> ready hai — agla step bas 2 minute ka hai.`;
      heroSub.innerHTML = `${esc(state.profile.contractor)} ka <strong>${esc(pending.name)}</strong> review ke liye ready hai. Aapke OK ke bina <strong class="tabular">${formatINR(pending.amount)}</strong> aage nahi jayega.`;
      heroCta.innerHTML = `<button type="button" data-action="release" data-id="${pending.id}" class="btn btn-primary btn-lg">Check &amp; OK Karo →</button><span class="hero-cta-note">Stage ${pending.id} · Safe Check</span>`;
    } else if (disputed) {
      heroHead.innerHTML = `Tension mat lo — <span class="text-rose tabular">${formatINR(disputed.amount)}</span> safely hold par hai.`;
      heroSub.innerHTML = `Jab tak ${esc(state.profile.contractor)} <strong>${esc(disputed.name)}</strong> theek na karein, payment ruka rahega.`;
      heroCta.innerHTML = `<button type="button" data-action="release" data-id="${disputed.id}" class="btn btn-rose-soft btn-lg">Dobara Check Karo</button><span class="hero-cta-note">Protected on device</span>`;
    } else {
      heroHead.innerHTML = `Shabaash! Aapka ghar <span class="text-emerald tabular">${pct}%</span> smoothly complete ho chuka hai 🎉`;
      heroSub.innerHTML = `Saare active stages verify ho gaye hain. Naya data automatic aapke phone par saved rehta hai.`;
      heroCta.innerHTML = `<button type="button" data-action="gototab" data-tab="materials" class="btn btn-emerald btn-lg">Maal Check Dekho →</button><span class="hero-cta-note">Zero-Cloud Protected</span>`;
    }

    const segs = [
      { amt: released, color: '#059669', label: 'Paid' },
      { amt: pendingAmt, color: '#d97706', label: 'Pending' },
      { amt: disputedAmt, color: '#be123c', label: 'Hold' },
      { amt: lockedUpcoming, color: '#0f766e', label: 'Safe' },
      { amt: holdback, color: '#78716c', label: 'Warranty' }
    ];
    document.getElementById('journeyBar').innerHTML = total > 0
      ? segs.filter((s) => s.amt > 0).map((s) => `<div class="journey-seg" style="width:${(s.amt / total) * 100}%; background:${s.color}" title="${s.label}: ${formatINR(s.amt)}"></div>`).join('')
      : '';

    const metaMap = {
      released: { text: 'Done & Paid ✓', cls: 'chip-emerald', numCls: 'done', cardCls: '' },
      pending_review: { text: 'Check Pending', cls: 'chip-amber', numCls: 'pending', cardCls: 'pending' },
      locked: { text: 'Safe Locker', cls: 'chip-teal', numCls: '', cardCls: '' },
      holdback: { text: 'Warranty', cls: 'chip-neutral', numCls: '', cardCls: '' },
      disputed: { text: 'Hold / Rework', cls: 'chip-rose', numCls: 'hold', cardCls: 'alert' }
    };

    document.getElementById('milestoneList').innerHTML = state.milestones.map((m) => {
      const meta = metaMap[m.status];
      let actionHtml = '';
      if (m.status === 'pending_review' || m.status === 'disputed') {
        actionHtml = `<button type="button" data-action="release" data-id="${m.id}" class="btn btn-sm btn-primary">Check &amp; OK</button>`;
      } else if (m.status === 'released') {
        actionHtml = `<button type="button" data-action="receipt" data-id="${m.id}" class="btn btn-sm">Receipt</button>`;
      } else if (m.status === 'holdback') {
        actionHtml = `<button type="button" data-action="gototab" data-tab="snags" class="btn btn-sm">Final Check</button>`;
      } else {
        actionHtml = `<button type="button" data-action="startreview" data-id="${m.id}" class="btn btn-sm">Review Now</button>`;
      }
      return `
        <div class="item-card ${meta.cardCls}">
          <div class="item-row">
            <div class="item-left">
              <div class="step-num ${meta.numCls} tabular">${m.status === 'released' ? '✓' : m.id}</div>
              <div style="min-width:0">
                <div style="display:flex; flex-wrap:wrap; align-items:center; gap:7px;">
                  <span class="item-title">${esc(m.name)}</span>
                  <span class="chip ${meta.cls}">${meta.text}</span>
                </div>
                <p class="item-meta">${esc(m.note)}</p>
                <p class="item-meta">${esc(m.date)} · 📸 ${m.proofs} photos</p>
              </div>
            </div>
            <div class="item-right">
              <span class="price tabular">${formatINR(m.amount)}</span>
              ${actionHtml}
            </div>
          </div>
        </div>`;
    }).join('');

    document.getElementById('activityFeed').innerHTML = state.activity.slice(0, 8).map((a) => `
      <div class="stat-box" style="padding:11px 12px;">
        <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:3px;">
          <strong class="${a.tag === 'Dhyan Dein' || a.tag === 'Hold' ? 'text-rose' : 'text-teal'}">${esc(a.tag)}</strong>
          <span class="text-muted">${esc(a.time)}</span>
        </div>
        <p style="font-size:12.5px; color:var(--text-soft)">${esc(state.feedLang === 'en' ? a.en : a.hinglish)}</p>
      </div>`).join('');
  }

  document.getElementById('feedLangToggle').addEventListener('click', () => {
    state.feedLang = state.feedLang === 'hinglish' ? 'en' : 'hinglish';
    saveState();
    renderHome();
  });

  document.getElementById('openAddMilestoneBtn').addEventListener('click', () => openDialog('addMilestoneModal'));
  document.getElementById('addMilestoneForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const nextId = Math.max(0, ...state.milestones.map((m) => m.id)) + 1;
    state.milestones.push({
      id: nextId,
      name: document.getElementById('msNameInput').value.trim(),
      amount: Number(document.getElementById('msAmtInput').value),
      status: 'locked',
      date: document.getElementById('msDateInput').value.trim() || 'TBD',
      proofs: 0,
      utr: null,
      note: document.getElementById('msNoteInput').value.trim() || 'Proof check ke baad payout.'
    });
    e.target.reset();
    saveState();
    closeDialog('addMilestoneModal');
    renderHome();
    showToast('Naya stage add ho gaya ✓');
  });

  function openReleaseModal(id) {
    const m = state.milestones.find((x) => x.id === id);
    if (!m) return;
    state.selectedMilestoneId = id;
    document.getElementById('rmTitle').textContent = `Stage ${m.id}: ${m.name}`;
    document.getElementById('rmAmountInline').textContent = formatINR(m.amount);
    document.getElementById('rmConfirmBtn').textContent = `Mark Paid ${formatINR(m.amount)}`;
    document.querySelectorAll('.rm-check').forEach((c) => { c.checked = false; });
    document.getElementById('rmConfirmBtn').disabled = true;
    openDialog('releaseModal');
  }

  document.querySelectorAll('.rm-check').forEach((c) => c.addEventListener('change', () => {
    document.getElementById('rmConfirmBtn').disabled = !Array.from(document.querySelectorAll('.rm-check')).every((x) => x.checked);
  }));

  document.getElementById('rmConfirmBtn').addEventListener('click', () => {
    const m = state.milestones.find((x) => x.id === state.selectedMilestoneId);
    if (!m) return;
    m.status = 'released';
    m.utr = 'NS-' + Date.now().toString().slice(-8);
    m.date = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    state.activity.unshift({ time: 'Abhi', tag: 'Paid Safely', en: `Verified & marked ${formatINR(m.amount)} paid for ${m.name}.`, hinglish: `Badhiya! ${m.name} ke ${formatINR(m.amount)} safely clear ho gaye 🎉` });
    saveState();
    closeDialog('releaseModal');
    renderHome();
    const hc = document.getElementById('heroCard');
    hc.classList.remove('celebrate'); void hc.offsetWidth; hc.classList.add('celebrate');
    showToast(`🎉 ${formatINR(m.amount)} cleared — phone par record save!`);
  });

  document.getElementById('rmDisputeBtn').addEventListener('click', () => {
    const m = state.milestones.find((x) => x.id === state.selectedMilestoneId);
    if (!m) return;
    m.status = 'disputed';
    state.activity.unshift({ time: 'Abhi', tag: 'Hold', en: `Paused ${formatINR(m.amount)} for rework on ${m.name}.`, hinglish: `${m.name} ka ${formatINR(m.amount)} rework ke liye safely hold par.` });
    saveState();
    closeDialog('releaseModal');
    renderHome();
    showToast('Payout safely hold par rakh diya gaya.');
  });

  function openReceipt(id) {
    const m = state.milestones.find((x) => x.id === id);
    if (!m) return;
    document.getElementById('recTitle').textContent = `Stage ${m.id}: ${m.name}`;
    document.getElementById('recDetails').innerHTML = `
      <div style="display:flex; justify-content:space-between"><span class="text-muted">Amount</span><strong class="text-emerald tabular">${formatINR(m.amount)}</strong></div>
      <div style="display:flex; justify-content:space-between"><span class="text-muted">Contractor</span><strong>${esc(state.profile.contractor)}</strong></div>
      <div style="display:flex; justify-content:space-between"><span class="text-muted">Record Ref</span><span class="tabular">${esc(m.utr || '—')}</span></div>
      <div style="display:flex; justify-content:space-between"><span class="text-muted">Date</span><span>${esc(m.date)}</span></div>
      <div style="display:flex; justify-content:space-between"><span class="text-muted">Project</span><span>${esc(state.profile.project)}</span></div>
    `;
    document.getElementById('recWaShareBtn').href = waUrl(`Namaste ${state.profile.contractor} ji,\nNirmanaSafe Receipt ✓\nProject: ${state.profile.project}\nStage: ${m.name}\nAmount: ${formatINR(m.amount)}\nRef: ${m.utr}\nDate: ${m.date}`);
    openDialog('receiptModal');
  }

  // ---- Tab 2: Bachat Checker ----
  function renderAuditor() {
    const q = state.quotePresets[state.auditPreset] || state.quotePresets['2bhk'];
    document.getElementById('sampleQuotes').innerHTML = Object.entries(state.quotePresets).map(([k, p]) => `
      <button type="button" data-action="preset" data-key="${k}" class="sample-btn ${k === state.auditPreset ? 'active' : ''}">
        <div class="sample-top"><span>${esc(p.label)}</span><span class="text-emerald tabular">Save ${formatINR(Math.max(0, p.quoted - p.fair))}</span></div>
        <p class="kpi-sub tabular">Quote ${formatINR(p.quoted)} → Fair ${formatINR(p.fair)}</p>
      </button>`).join('');

    document.getElementById('auditQuoteBadge').textContent = q.label;
    document.getElementById('auditQuoted').textContent = formatINR(q.quoted);
    document.getElementById('auditFair').textContent = formatINR(q.fair);
    document.getElementById('auditSaving').textContent = formatINR(Math.max(0, q.quoted - q.fair));

    document.querySelectorAll('#auditFilters .pill-btn').forEach((b) => b.classList.toggle('active', b.dataset.af === state.auditFilter));
    const badges = {
      overpriced: '<span class="chip chip-emerald">Bachat Chance</span>',
      missing: '<span class="chip chip-amber">Brand Likhwao</span>',
      fair: '<span class="chip chip-teal">Sahi Rate</span>'
    };
    const items = q.items.filter((i) => state.auditFilter === 'all' || i.flag === state.auditFilter);
    document.getElementById('auditTableBody').innerHTML = items.map((i) => `
      <tr>
        <td><strong>${esc(i.item)}</strong><p class="kpi-sub">${esc(i.spec)} · ${esc(i.tip)}</p></td>
        <td class="text-right tabular">${esc(i.rate)}</td>
        <td class="text-right tabular text-muted">${esc(i.market)}</td>
        <td class="text-right tabular ${i.saving > 0 ? 'text-emerald' : 'text-muted'}" style="font-weight:700">${i.saving > 0 ? formatINR(i.saving) : '—'}</td>
        <td>${badges[i.flag]}</td>
      </tr>`).join('');

    document.getElementById('auditMobileCards').innerHTML = items.map((i) => `
      <div class="stat-box" style="display:flex; flex-direction:column; gap:8px;">
        <div style="display:flex; justify-content:space-between; gap:8px; align-items:flex-start;">
          <strong style="font-size:13px">${esc(i.item)}</strong>${badges[i.flag]}
        </div>
        <p class="kpi-sub">${esc(i.tip)}</p>
        <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:6px; font-size:12px; border-top:1px solid var(--border); padding-top:8px;" class="tabular">
          <div><span class="text-muted" style="display:block">Quote</span><strong>${esc(i.rate)}</strong></div>
          <div><span class="text-muted" style="display:block">Fair</span><span>${esc(i.market)}</span></div>
          <div class="text-right"><span class="text-muted" style="display:block">Bachat</span><strong class="text-emerald">${i.saving > 0 ? formatINR(i.saving) : '—'}</strong></div>
        </div>
      </div>`).join('');
  }

  document.getElementById('auditFilters').addEventListener('click', (e) => {
    const b = e.target.closest('.pill-btn'); if (!b) return;
    state.auditFilter = b.dataset.af; saveState(); renderAuditor();
  });

  document.getElementById('openAddQuoteItemBtn').addEventListener('click', () => openDialog('addQuoteItemModal'));
  document.getElementById('addQuoteItemForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('qiName').value.trim();
    const quoted = Number(document.getElementById('qiQuoted').value);
    const fair = Number(document.getElementById('qiFair').value);
    const note = document.getElementById('qiNote').value.trim() || 'Custom bill check';
    const diff = Math.max(0, quoted - fair);
    const q = state.quotePresets[state.auditPreset];
    q.items.unshift({
      item: name, spec: note, rate: formatINR(quoted), market: formatINR(fair),
      saving: diff, flag: diff > 0 ? 'overpriced' : 'fair',
      tip: diff > 0 ? `Fair rate se ${formatINR(diff)} bachega` : 'Sahi rate lag raha hai ✓'
    });
    q.quoted += quoted;
    q.fair += fair;
    e.target.reset();
    saveState();
    closeDialog('addQuoteItemModal');
    renderAuditor();
    showToast(diff > 0 ? `Badhiya! ${formatINR(diff)} bachat chance mila.` : 'Item sahi rate par add hua ✓');
  });

  function buildNegMsg(lang) {
    const q = state.quotePresets[state.auditPreset];
    const top = q.items.filter((i) => i.flag !== 'fair').slice(0, 3);
    const save = formatINR(Math.max(0, q.quoted - q.fair));
    const c = state.profile.contractor;
    if (lang === 'en') return `Hi ${c} ji,\n\nThanks for the ${q.label} estimate! Checking local rates, there's ~${save} room to optimize:\n${top.map((f) => `• ${f.item} (${f.market})`).join('\n')}\n\nLet's finalize exact brands & start Stage 1 together!`;
    if (lang === 'hindi') return `नमस्ते ${c} जी,\n\n${q.label} का एस्टिमेट भेजने के लिए धन्यवाद! लोकल मार्केट रेट के हिसाब से लगभग ${save} तक का सुधार हो सकता है:\n${top.map((f) => `• ${f.item} (${f.market})`).join('\n')}\n\nआइए सही ब्रांड नाम तय करके काम शुरू करें।`;
    return `Namaste ${c} ji,\n\n${q.label} ka estimate bhejne ke liye shukriya! Market rate ke hisaab se in cheezon mein ~${save} ka difference aa raha hai:\n${top.map((f) => `• ${f.item} (fair: ${f.market})`).join('\n')}\n\nBas exact brand aur fair rate final kar lete hain — phir aaj hi kaam shuru karte hain!`;
  }

  function updateNegModal() {
    const txt = buildNegMsg(state.negLang);
    document.getElementById('negotiateText').value = txt;
    document.getElementById('sendNegWaBtn').href = waUrl(txt);
    document.querySelectorAll('#negLangSwitch .seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.nl === state.negLang));
  }
  document.getElementById('openNegotiateBtn').addEventListener('click', () => { updateNegModal(); openDialog('negotiateModal'); });
  document.getElementById('negLangSwitch').addEventListener('click', (e) => {
    const b = e.target.closest('.seg-btn'); if (!b) return;
    state.negLang = b.dataset.nl; updateNegModal();
  });
  document.getElementById('copyNegBtn').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(document.getElementById('negotiateText').value); showToast('Message copy ho gaya ✓'); }
    catch { document.getElementById('negotiateText').select(); showToast('Select hua — Ctrl+C / Cmd+C dabao.'); }
  });

  // ---- Tab 3: Materials (Real Camera Photo Compression + Real GPS!) ----
  let draftGps = 'Not captured';
  let draftPhoto = null;

  document.getElementById('captureGpsBtn').addEventListener('click', () => {
    const out = document.getElementById('gpsPreview');
    if (!navigator.geolocation) { out.textContent = '📍 GPS browser mein available nahi'; return; }
    out.textContent = '📍 GPS dhoond raha hai…';
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        draftGps = `${pos.coords.latitude.toFixed(4)}° N, ${pos.coords.longitude.toFixed(4)}° E`;
        out.textContent = `📍 ${draftGps}`;
        showToast('Live GPS captured ✓');
      },
      () => {
        draftGps = 'GPS permission denied';
        out.textContent = '📍 Permission nahi mili (optional hai)';
      },
      { enableHighAccuracy: true, timeout: 7000 }
    );
  });

  document.getElementById('matPhotoInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) { draftPhoto = null; return; }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 480;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        draftPhoto = canvas.toDataURL('image/jpeg', 0.65);
        showToast('Photo phone par compress hokar ready hai ✓');
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });

  function renderMaterials() {
    document.getElementById('matAlertDot').hidden = !state.materials.some((m) => m.status === 'mismatch');
    document.querySelectorAll('#matFilters .pill-btn').forEach((b) => b.classList.toggle('active', b.dataset.mf === state.matFilter));
    const q = state.matSearch.toLowerCase().trim();
    const list = state.materials.filter((m) => {
      if (state.matFilter === 'mismatch' && m.status !== 'mismatch') return false;
      if (state.matFilter === 'verified' && m.status !== 'verified') return false;
      if (['Civil', 'Electrical', 'Plumbing', 'Finishing'].includes(state.matFilter) && m.category !== state.matFilter) return false;
      if (q && !(m.name.toLowerCase().includes(q) || m.agreed.toLowerCase().includes(q))) return false;
      return true;
    });

    document.getElementById('materialGrid').innerHTML = list.length ? list.map((m) => {
      const alert = m.status === 'mismatch';
      return `
        <div class="item-card ${alert ? 'alert' : ''}" style="justify-content:space-between;">
          <div class="stack" style="gap:10px;">
            <div class="mat-stamp">
              <div style="min-width:0">
                <strong style="font-size:12px; display:block">${esc(m.category)} · ${esc(m.invoice)}</strong>
                <span class="kpi-sub">📍 ${esc(m.geo)}</span>
              </div>
              <span class="chip ${alert ? 'chip-rose' : 'chip-emerald'}">${alert ? 'Dhyan Dein' : 'Match ✓'}</span>
            </div>
            ${m.photo ? `<img src="${m.photo}" alt="${esc(m.name)} site proof" class="mat-thumb" />` : ''}
            <div>
              <p class="item-title">${esc(m.name)}</p>
              <p class="item-meta">${esc(m.time)}</p>
            </div>
            <div style="font-size:12px; border-top:1px solid var(--border); padding-top:8px; display:flex; flex-direction:column; gap:4px;">
              <div style="display:flex; justify-content:space-between; gap:8px"><span class="text-muted">Deal Brand</span><strong>${esc(m.agreed)}</strong></div>
              <div style="display:flex; justify-content:space-between; gap:8px"><span class="text-muted">Site Par</span><strong class="${alert ? 'text-rose' : 'text-emerald'}">${esc(m.delivered)}</strong></div>
              <div style="display:flex; justify-content:space-between; gap:8px"><span class="text-muted">Qty</span><span class="tabular">${esc(m.qtyOrdered)} / ${esc(m.qtyLogged)}</span></div>
            </div>
          </div>
          ${alert
            ? `<button type="button" data-action="matresolve" data-id="${m.id}" class="btn btn-primary btn-full btn-sm">Replace Hua — Verify ✓</button>`
            : `<button type="button" data-action="matflag" data-id="${m.id}" class="btn btn-full btn-sm">Issue Report Karo</button>`}
        </div>`;
    }).join('') : `<p class="kpi-sub" style="grid-column:1/-1; text-align:center; padding:20px;">Koi matching item nahi mila.</p>`;
  }

  document.getElementById('matFilters').addEventListener('click', (e) => {
    const b = e.target.closest('.pill-btn'); if (!b) return;
    state.matFilter = b.dataset.mf; saveState(); renderMaterials();
  });
  document.getElementById('matSearch').addEventListener('input', (e) => { state.matSearch = e.target.value; renderMaterials(); });
  document.getElementById('openAddMaterialBtn').addEventListener('click', () => {
    draftGps = 'Not captured'; draftPhoto = null;
    document.getElementById('gpsPreview').textContent = '📍 GPS: Not captured yet';
    openDialog('addMatModal');
  });
  document.getElementById('addMatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const status = document.getElementById('matStatusInput').value;
    const name = document.getElementById('matNameInput').value.trim();
    const qty = document.getElementById('matQtyInput').value.trim();
    state.materials.unshift({
      id: Date.now(), name, category: document.getElementById('matCatInput').value,
      agreed: name, delivered: status === 'verified' ? name : 'Alag brand / check pending',
      qtyOrdered: qty, qtyLogged: qty, status,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + ' · Today',
      invoice: 'INV-' + Math.floor(460 + Math.random() * 40),
      geo: draftGps, photo: draftPhoto
    });
    e.target.reset();
    saveState();
    closeDialog('addMatModal');
    renderMaterials();
    showToast('Delivery + photo phone par save ho gaya ✓');
  });

  // ---- Tab 4: Snags & Warranty ----
  function renderSnags() {
    const openCount = state.snags.filter((s) => s.status !== 'verified').length;
    document.getElementById('snagOpenCount').textContent = openCount;
    const hb = state.milestones.find((m) => m.status === 'holdback');
    document.getElementById('hbAmountText').textContent = formatINR(hb ? hb.amount : 0);
    document.getElementById('warrantyDaysText').textContent = `${state.profile.warrantyRemaining} din baaki`;

    const pill = document.getElementById('holdbackStatusPill');
    const rBtn = document.getElementById('releaseHoldbackBtn');
    if (openCount === 0 && hb) {
      pill.textContent = 'Sab Perfect! Release Ready 🎉';
      pill.className = 'chip chip-emerald';
      rBtn.disabled = false;
    } else if (!hb) {
      pill.textContent = 'Warranty Settled ✓';
      pill.className = 'chip chip-emerald';
      rBtn.disabled = true;
    } else {
      pill.textContent = `${openCount} Chhote Kaam Baaki`;
      pill.className = 'chip chip-amber';
      rBtn.disabled = true;
    }

    document.querySelectorAll('#snagFilters .pill-btn').forEach((b) => b.classList.toggle('active', b.dataset.sf === state.snagFilter));
    const sevMap = { High: ['Zaroori', 'chip-rose'], Medium: ['Normal', 'chip-amber'], Low: ['Chhota', 'chip-neutral'] };
    const list = state.snags.filter((s) => state.snagFilter === 'all' || s.status === state.snagFilter);
    document.getElementById('snagList').innerHTML = list.length ? list.map((s) => `
      <div class="item-card">
        <div class="item-row">
          <div style="min-width:0">
            <div style="display:flex; flex-wrap:wrap; align-items:center; gap:7px;">
              <span class="item-title ${s.status === 'verified' ? 'strike' : ''}">${esc(s.title)}</span>
              <span class="chip ${sevMap[s.severity][1]}">${sevMap[s.severity][0]}</span>
            </div>
            <p class="item-meta">${esc(s.room)} · ${esc(s.logged)}</p>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:7px; flex-shrink:0;">
            ${s.status === 'open' ? `<button type="button" data-action="snag" data-id="${s.id}" data-status="fixed" class="btn btn-sm">Theek Hua</button>` : ''}
            ${s.status !== 'verified'
              ? `<button type="button" data-action="snag" data-id="${s.id}" data-status="verified" class="btn btn-sm btn-primary">OK Done ✓</button>`
              : `<button type="button" data-action="snag" data-id="${s.id}" data-status="open" class="btn btn-sm">Reopen</button>`}
          </div>
        </div>
      </div>`).join('') : `<p class="kpi-sub" style="text-align:center; padding:18px;">Is filter mein koi point nahi hai.</p>`;
  }

  document.getElementById('snagFilters').addEventListener('click', (e) => {
    const b = e.target.closest('.pill-btn'); if (!b) return;
    state.snagFilter = b.dataset.sf; saveState(); renderSnags();
  });
  document.getElementById('openAddSnagBtn').addEventListener('click', () => openDialog('addSnagModal'));
  document.getElementById('addSnagForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.snags.unshift({
      id: Date.now(), title: document.getElementById('snagTitleInput').value.trim(),
      room: document.getElementById('snagRoomInput').value,
      severity: document.getElementById('snagSevInput').value,
      status: 'open', logged: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    });
    e.target.reset(); saveState(); closeDialog('addSnagModal'); renderSnags(); showToast('Point save hua ✓');
  });
  document.getElementById('releaseHoldbackBtn').addEventListener('click', () => {
    const hb = state.milestones.find((m) => m.status === 'holdback');
    if (!hb) return;
    hb.status = 'released'; hb.utr = 'NS-HB-' + Date.now().toString().slice(-6);
    hb.date = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    saveState(); renderAll(); showToast('🎉 Mubarak ho! Final warranty payment cleared!');
  });

  // ---- Tab 5: WhatsApp ----
  const waActions = [
    { id: 'photo', label: { hinglish: '📸 Photo Bhejo', hindi: '📸 फोटो भेजें', en: '📸 Send Photo' }, contractorMsg: { hinglish: 'Bhaiya, ceiling frame lag gaya. 2 photo bhej raha hu.', hindi: 'भैया, सीलिंग फ्रेम लग गया। 2 फोटो भेज रहा हूँ।', en: 'Ceiling frame done, sending 2 photos.' }, botMsg: { hinglish: '✅ Bahut badhiya! GPS photo save ho gayi.', hindi: '✅ बहुत बढ़िया! GPS फोटो सेव हो गई।', en: '✅ Saved locally!' }, effect: () => { const m = state.milestones.find((x) => x.id === 4); if (m) m.proofs += 2; state.activity.unshift({ time: 'Abhi', tag: 'WhatsApp', en: 'Received 2 ceiling photos.', hinglish: 'Ceiling ki 2 GPS photos add hui.' }); showToast('Sync hua! +2 photos Stage 4 mein.'); } },
    { id: 'cement', label: { hinglish: '🧱 40 Cement Log', hindi: '🧱 40 सीमेंट लॉग', en: '🧱 Log 40 Cement' }, contractorMsg: { hinglish: 'UltraTech OPC 53 ke 40 bags aa gaye.', hindi: 'अल्ट्राटेक OPC 53 के 40 बैग आ गए।', en: '40 UltraTech OPC 53 bags arrived.' }, botMsg: { hinglish: '✅ Bill match ho gaya!', hindi: '✅ बिल मैच हो गया!', en: '✅ Verified in Material Log.' }, effect: () => { state.materials.unshift({ id: Date.now(), name: 'UltraTech OPC 53 (WhatsApp)', category: 'Civil', agreed: 'UltraTech OPC 53', delivered: 'UltraTech OPC 53', qtyOrdered: '40 bags', qtyLogged: '40 bags', status: 'verified', time: 'Abhi · WhatsApp', invoice: 'SLIP-88', geo: '12.9719° N, 77.6412° E', photo: null }); showToast('Sync hua! 40 cement bags verified.'); } },
    { id: 'snagfix', label: { hinglish: '🔧 Kaam Theek Hua', hindi: '🔧 काम ठीक हुआ', en: '🔧 Mark Fixed' }, contractorMsg: { hinglish: 'Bathroom slope repair ho gaya hai.', hindi: 'बाथरूम स्लोप ठीक हो गया है।', en: 'Fixed the open defect!' }, botMsg: { hinglish: '✅ Shukriya! Check karne ka update bhej diya.', hindi: '✅ शुक्रिया! चेक करने का अपडेट भेज दिया।', en: '✅ Homeowner notified to verify!' }, effect: () => { const s = state.snags.find((x) => x.status === 'open'); if (s) s.status = 'fixed'; showToast(s ? `Sync hua! "${s.title}" Theek Hua.` : 'Saare points pehle se fixed hain!'); } },
    { id: 'payout', label: { hinglish: '💰 Payment Ping', hindi: '💰 पेमेंट रिमाइंडर', en: '💰 Payout Ping' }, contractorMsg: { hinglish: 'Stage 3 approve karwa dijiye bhaiya.', hindi: 'स्टेज 3 मंज़ूर करवा दीजिए।', en: 'Please approve Stage 3 payout.' }, botMsg: { hinglish: '🔒 Reminder save kar diya!', hindi: '🔒 रिमाइंडर सेव कर दिया!', en: '🔒 Friendly reminder added!' }, effect: () => { state.activity.unshift({ time: 'Abhi', tag: 'WhatsApp', en: 'Friendly payout reminder received.', hinglish: 'Stage 3 payment ka friendly reminder aaya.' }); showToast('Reminder Taaza Updates mein aa gaya ✓'); } }
  ];

  function renderWhatsApp() {
    document.querySelectorAll('#waLangSwitch .seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.walang === state.waLang));
    document.getElementById('waPhoneSub').textContent = `${state.profile.contractor} · Protected`;
    const realBtn = document.getElementById('realWaLink');
    const waText = state.waLang === 'hindi'
      ? `नमस्ते ${state.profile.contractor} जी, ${state.profile.project} काम का अपडेट और फोटो भेज दीजिए।`
      : state.waLang === 'en'
        ? `Hi ${state.profile.contractor} ji, please share today's progress photos for ${state.profile.project}.`
        : `Namaste ${state.profile.contractor} ji, ${state.profile.project} ka aaj ka progress aur site photo bhej dijiye.`;
    realBtn.href = waUrl(waText);
    realBtn.textContent = `Asli WhatsApp Kholo (${state.profile.contractor}) ↗`;

    const ca = document.getElementById('waChatArea');
    ca.innerHTML = state.waMessages.map((m) => `
      <div class="bubble-row ${m.from === 'bot' ? 'bot' : 'user'}">
        <div class="bubble ${m.from === 'bot' ? 'bot' : 'user'}">
          <p>${esc(m[state.waLang] || m.hinglish)}</p>
          <p class="bubble-time">${esc(m.time)}</p>
        </div>
      </div>`).join('');
    ca.scrollTop = ca.scrollHeight;

    document.getElementById('waQuickBtns').innerHTML = waActions.map((a) => `
      <button type="button" data-action="wa" data-id="${a.id}" class="btn btn-sm" style="justify-content:flex-start;">${esc(a.label[state.waLang])}</button>
    `).join('');
    document.getElementById('waSyncCount').textContent = `${state.waSyncCount} update${state.waSyncCount === 1 ? '' : 's'} synced`;
  }

  document.getElementById('waLangSwitch').addEventListener('click', (e) => {
    const b = e.target.closest('.seg-btn'); if (!b) return;
    state.waLang = b.dataset.walang; saveState(); renderWhatsApp();
  });

  // ---- Delegated Click Handler (No inline JS!) ----
  document.body.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;
    if (action === 'release' || action === 'startreview') openReleaseModal(Number(el.dataset.id));
    else if (action === 'receipt') openReceipt(Number(el.dataset.id));
    else if (action === 'gototab') switchTab(el.dataset.tab);
    else if (action === 'preset') { state.auditPreset = el.dataset.key; state.auditFilter = 'all'; saveState(); renderAuditor(); }
    else if (action === 'matresolve') {
      const m = state.materials.find((x) => x.id === Number(el.dataset.id));
      if (m) { m.status = 'verified'; m.delivered = m.agreed; saveState(); renderMaterials(); showToast(`${m.name} verify ho gaya ✓`); }
    } else if (action === 'matflag') {
      const m = state.materials.find((x) => x.id === Number(el.dataset.id));
      if (m) { m.status = 'mismatch'; saveState(); renderMaterials(); showToast('Dhyan Dein flag lagaya gaya.'); }
    } else if (action === 'snag') {
      const s = state.snags.find((x) => x.id === Number(el.dataset.id));
      if (s) { s.status = el.dataset.status; saveState(); renderSnags(); showToast(s.status === 'verified' ? 'Verified! Warranty step clear ✓' : 'Status updated ✓'); }
    } else if (action === 'wa') {
      const a = waActions.find((x) => x.id === el.dataset.id);
      if (a) {
        const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
        state.waMessages.push({ from: 'contractor', ...a.contractorMsg, time: now });
        state.waMessages.push({ from: 'bot', ...a.botMsg, time: now });
        state.waSyncCount += 1;
        a.effect();
        saveState();
        renderAll();
      }
    }
  });

  function renderAll() {
    renderHeader();
    renderHome();
    renderAuditor();
    renderMaterials();
    renderSnags();
    renderWhatsApp();
  }

  // Register Offline Service Worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  switchTab(state.activeTab || 'home');
  renderAll();
})();
