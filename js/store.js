// AURA × Apple.com.cn 1:1 官方网站主控程序（5 大独立视图 · 60fps 零闪烁三轨电影展台 · 120Hz GPU 动效）

const StoreApp = (() => {
  const CATEGORY_META = [
    { key: 'ALL', label: '全部大牌', shortLabel: '全部款式', repId: 'chanel-bleu', headline: '商店', tagline: '购买心仪大牌的绝佳方式。' },
    { key: 'perfume', label: '香水', shortLabel: '香水', repId: 'chanel-bleu', headline: '香水', tagline: '来见见 香水 迄今最强阵容' },
    { key: 'serum', label: '精华眼霜', shortLabel: '精华眼霜', repId: 'srm-estee-anr', headline: '精华眼霜', tagline: '这瓶小棕瓶，好赞好超值。' },
    { key: 'lipstick', label: '口红唇釉', shortLabel: '口红唇釉', repId: 'lip-dior-999', headline: '口红唇釉', tagline: '一抹高定显色，色号实力巅峰。' },
    { key: 'cushion', label: '气垫防晒', shortLabel: '气垫防晒', repId: 'csh-ysl-leather', headline: '气垫防晒', tagline: '黑皮革气垫领衔，轻透贴肤大进化。' },
    { key: 'foundation', label: '粉底液', shortLabel: '粉底液', repId: 'fdn-armani-ls', headline: '粉底液', tagline: '大师柔光底妆加持，质感两倍起步。' },
    { key: 'essence', label: '精华水', shortLabel: '精华水', repId: 'ess-skii-fte', headline: '精华水', tagline: 'SK-II 神仙水领衔，入主护肤新世代。' },
    { key: 'cream', label: '面霜', shortLabel: '面霜', repId: 'crm-lamer-creme', headline: '面霜', tagline: '拥有迄今最先进的修护力。' },
    { key: 'powder', label: '散粉', shortLabel: '散粉', repId: 'pwd-givenchy-prisme', headline: '散粉', tagline: '四宫格柔雾定妆，轻盈一步到位。' },
    { key: 'eyeshadow', label: '眼影', shortLabel: '眼影', repId: 'eye-tf-quad', headline: '眼影', tagline: '高定细腻粉质，星眸实力巅峰。' },
    { key: 'bodywash', label: '沐浴露', shortLabel: '沐浴露', repId: 'bw-hermes-orange', headline: '沐浴露', tagline: '高定香氛留香，沐浴体验大进化。' },
    { key: 'cleanser', label: '洁面卸妆', shortLabel: '洁面卸妆', repId: 'cln-shuuemura-amber', headline: '洁面卸妆', tagline: '琥珀臻萃以油养肤，净透舒缓超省心。' }
  ];

  const DOT_PALETTES = [
    ['#1d1d1f', '#8e8e93'],
    ['#2c3e50', '#c7a46c'],
    ['#6d0a27', '#d8a7b1'],
    ['#4a3728', '#d4af37'],
    ['#364958', '#a3b18a']
  ];

  const FLAGSHIP_HERO_HEADLINES = {
    'chanel-bleu': '蔚蓝，深邃再超前。',
    'dior-sauvage': '旷野，锋芒再超前。',
    'srm-estee-anr': '小棕瓶，修护再超前。',
    'lip-dior-999': '传奇 999，正红再超前。',
    'csh-ysl-leather': '黑皮革气垫，持妆再超前。',
    'fdn-armani-ls': '大师柔光，底妆再超前。',
    'ess-skii-fte': '神仙水，晶莹再超前。',
    'crm-lamer-creme': '奇迹面霜，奢护再超前。',
    'pwd-givenchy-prisme': '四宫格，柔雾再超前。',
    'eye-tf-quad': '幻魅四色，星眸再超前。',
    'bw-hermes-orange': '橘绿之泉，留香再超前。',
    'cln-shuuemura-amber': '琥珀臻萃，净澈再超前。'
  };

  const CANVAS_PALETTES = {
    perfume: { primary: [32, 82, 186], secondary: [108, 152, 232] },
    serum: { primary: [164, 108, 36], secondary: [228, 182, 104] },
    lipstick: { primary: [162, 28, 52], secondary: [226, 118, 138] },
    cushion: { primary: [128, 106, 76], secondary: [212, 192, 156] },
    foundation: { primary: [148, 118, 86], secondary: [224, 198, 168] },
    essence: { primary: [146, 38, 56], secondary: [216, 178, 186] },
    cream: { primary: [36, 116, 98], secondary: [132, 206, 188] },
    powder: { primary: [96, 112, 156], secondary: [188, 198, 224] },
    eyeshadow: { primary: [132, 88, 62], secondary: [212, 168, 132] },
    bodywash: { primary: [176, 92, 34], secondary: [232, 168, 96] },
    cleanser: { primary: [152, 102, 42], secondary: [220, 176, 112] }
  };

  const BAKED_HERO_MAP = {
    'chanel-bleu': './assets/heroes/perfume.webp',
    'srm-estee-anr': './assets/heroes/serum.webp',
    'lip-dior-999': './assets/heroes/lipstick.webp',
    'csh-ysl-leather': './assets/heroes/cushion.webp',
    'fdn-armani-ls': './assets/heroes/foundation.webp',
    'ess-skii-fte': './assets/heroes/essence.webp',
    'crm-lamer-creme': './assets/heroes/cream.webp',
    'pwd-givenchy-prisme': './assets/heroes/powder.webp',
    'eye-tf-quad': './assets/heroes/eyeshadow.webp',
    'bw-hermes-orange': './assets/heroes/bodywash.webp',
    'cln-shuuemura-amber': './assets/heroes/cleanser.webp'
  };

  const state = {
    products: [],
    categories: [],
    settings: { qrImageUrl: './assets/alipay-qr.jpg', storeNotice: '' },
    buyerToken: localStorage.getItem('aura_buyer_token') || '',
    buyer: null,
    bag: JSON.parse(localStorage.getItem('aura_shopping_bag') || '[]'),
    route: { view: 'home', param: '' },
    activeFlyout: null,
    shopCategory: 'ALL',
    shopBrand: 'ALL',
    shopSearch: '',
    productDetailState: {
      product: null,
      theme: 'light'
    },
    buyConfig: {
      product: null,
      spec: 'medium',
      quantity: 1,
      wantsEngraving: false,
      engraving: '',
      slideIndex: 0,
      showSpecHelp: false,
      openFaq: -1
    },
    pendingCheckoutAfterAuth: false,
    checkoutDraft: {
      recipientName: '',
      recipientPhone: '',
      shippingAddress: '',
      buyerNote: '',
      payerNote: ''
    }
  };

  // 运行期生命周期句柄（离开单品页或切换视图时彻底释放）
  const runtime = {
    revealObserver: null,
    stickyObserver: null,
    theaterVisibleObserver: null,
    progressRaf: 0,
    canvasRaf: 0,
    scrollRaf: 0,
    smoothedScroll: 0,
    targetScroll: 0,
    theaterInView: true,
    canvasStartTs: 0,
    canvasElapsedMs: 0,
    slideCount: 3,
    flyoutOpenTimer: 0,
    flyoutCloseTimer: 0,
    activeNavMenuKey: '',
    chromaticTimers: [],
    chromaticMorphUpdater: null
  };

  function mapRange(value, inA, inB, outA, outB) {
    if (inB === inA) return outA;
    const t = Math.max(0, Math.min(1, (value - inA) / (inB - inA)));
    return outA + t * (outB - outA);
  }

  // Apple 连续阻尼滚动引擎（仅平滑读取值，绝不劫持原生滚动；静止自动停帧零耗电）
  function runDampedScrollFrame() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alpha = prefersReduced ? 1 : 0.11;
    const diff = runtime.targetScroll - runtime.smoothedScroll;
    runtime.smoothedScroll += diff * alpha;

    applyScrollChoreography(runtime.smoothedScroll, prefersReduced);

    if (Math.abs(diff) > 0.2) {
      runtime.scrollRaf = requestAnimationFrame(runDampedScrollFrame);
    } else {
      runtime.smoothedScroll = runtime.targetScroll;
      applyScrollChoreography(runtime.smoothedScroll, prefersReduced);
      runtime.scrollRaf = 0;
    }
  }

  function checkPendingReveals() {
    const vh = window.innerHeight || 800;
    document.querySelectorAll('.apple-view.active [data-reveal]:not(.is-visible), .apple-view.active [data-wipe]:not(.is-visible)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.98 && rect.bottom > 0) {
        el.classList.add('is-visible');
        runtime.revealObserver?.unobserve(el);
      }
    });
  }

  function applyScrollChoreography(y, reduced) {
    const header = document.getElementById('globalnavHeader');
    if (header) header.classList.toggle('scrolled', y > 8);
    checkPendingReveals();
    if (reduced) return;

    if (state.route.view === 'home') {
      const primaryMedia = document.querySelector('#viewHome .apple-cn-hero-primary .apple-cn-hero-media');
      if (primaryMedia) {
        const p = mapRange(y, 0, 560, 0, 1);
        const ty = mapRange(p, 0, 1, 0, -24);
        const sc = mapRange(p, 0, 1, 1, 1.055);
        primaryMedia.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
      }
    } else if (state.route.view === 'product') {
      if (typeof runtime.chromaticMorphUpdater === 'function') {
        runtime.chromaticMorphUpdater(y);
      }
    }
  }

  function onWindowScroll() {
    runtime.targetScroll = window.scrollY || 0;
    checkPendingReveals();
    if (!runtime.scrollRaf) {
      runtime.scrollRaf = requestAnimationFrame(runDampedScrollFrame);
    }
  }

  // 桌面端克制型磁吸微交互（仅 pointer: fine 且未开减弱动态效果时启用，位移 ≤ 5px）
  function attachMagneticButtons(scopeEl) {
    if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const scope = scopeEl || document;
    scope.querySelectorAll('.apple-cn-hero-primary .apple-pill-solid, .apple-cn-hero-primary .apple-pill-outline').forEach((btn) => {
      if (btn.dataset.magneticBound) return;
      btn.dataset.magneticBound = '1';
      btn.addEventListener('mousemove', (ev) => {
        const r = btn.getBoundingClientRect();
        const dx = ((ev.clientX - (r.left + r.width * 0.5)) / (r.width * 0.5)) * 4.5;
        const dy = ((ev.clientY - (r.top + r.height * 0.5)) / (r.height * 0.5)) * 3.5;
        btn.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // ==================== 纯净无 XSS DOM & SVG 图标构建工具 ====================
  function h(tag, props, ...children) {
    const node = document.createElement(tag);
    if (props) {
      for (const [key, val] of Object.entries(props)) {
        if (val === undefined || val === null || val === false) continue;
        if (key === 'className') node.className = val;
        else if (key === 'style' && typeof val === 'object') Object.assign(node.style, val);
        else if (key === 'dataset' && typeof val === 'object') {
          for (const [dk, dv] of Object.entries(val)) node.dataset[dk] = String(dv);
        } else if (key.startsWith('on') && typeof val === 'function') {
          node.addEventListener(key.slice(2).toLowerCase(), val);
        } else if (key === 'value' || key === 'checked' || key === 'disabled' || key === 'required' || key === 'muted' || key === 'loop' || key === 'autoplay' || key === 'playsInline') {
          node[key] = val;
        } else {
          node.setAttribute(key, val === true ? '' : String(val));
        }
      }
    }
    const appendChild = (c) => {
      if (c === undefined || c === null || c === false) return;
      if (Array.isArray(c)) c.forEach(appendChild);
      else if (c instanceof Node) node.appendChild(c);
      else node.appendChild(document.createTextNode(String(c)));
    };
    children.forEach(appendChild);
    return node;
  }

  function svgEl(tag, attrs = {}, children = []) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) el.setAttribute(k, String(v));
    }
    children.forEach((c) => { if (c) el.appendChild(c); });
    return el;
  }

  function svgIcon(kind) {
    const base = { width: '15', height: '15', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.65', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' };
    if (kind === 'orders') {
      return svgEl('svg', base, [
        svgEl('path', { d: 'M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z' }),
        svgEl('path', { d: 'm3.3 7 8.7 5 8.7-5' }),
        svgEl('path', { d: 'M12 22V12' })
      ]);
    }
    if (kind === 'truck') {
      return svgEl('svg', base, [
        svgEl('path', { d: 'M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2' }),
        svgEl('path', { d: 'M15 18H9' }),
        svgEl('path', { d: 'M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14' }),
        svgEl('circle', { cx: '17', cy: '18', r: '2' }),
        svgEl('circle', { cx: '7', cy: '18', r: '2' })
      ]);
    }
    if (kind === 'user') {
      return svgEl('svg', base, [
        svgEl('circle', { cx: '12', cy: '8', r: '4' }),
        svgEl('path', { d: 'M5 20a7 7 0 0 1 14 0' })
      ]);
    }
    if (kind === 'logout') {
      return svgEl('svg', base, [
        svgEl('path', { d: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' }),
        svgEl('polyline', { points: '16 17 21 12 16 7' }),
        svgEl('line', { x1: '21', y1: '12', x2: '9', y2: '12' })
      ]);
    }
    if (kind === 'admin') {
      return svgEl('svg', base, [
        svgEl('circle', { cx: '12', cy: '12', r: '3' }),
        svgEl('path', { d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z' })
      ]);
    }
    if (kind === 'pause') {
      return svgEl('svg', { width: '13', height: '13', viewBox: '0 0 16 16', fill: 'currentColor', 'aria-hidden': 'true' }, [
        svgEl('rect', { x: '3.2', y: '2.5', width: '3.2', height: '11', rx: '1.1' }),
        svgEl('rect', { x: '9.6', y: '2.5', width: '3.2', height: '11', rx: '1.1' })
      ]);
    }
    if (kind === 'play') {
      return svgEl('svg', { width: '13', height: '13', viewBox: '0 0 16 16', fill: 'currentColor', 'aria-hidden': 'true' }, [
        svgEl('path', { d: 'M4.3 2.6a.9.9 0 0 1 1.36-.77l8.2 5.4a.9.9 0 0 1 0 1.54l-8.2 5.4A.9.9 0 0 1 4.3 13.4V2.6z' })
      ]);
    }
    if (kind === 'playCircle') {
      return svgEl('svg', { width: '17', height: '17', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.7', 'aria-hidden': 'true' }, [
        svgEl('circle', { cx: '12', cy: '12', r: '9.5' }),
        svgEl('polygon', { points: '10 8.5 16 12 10 15.5 10 8.5', fill: 'currentColor', stroke: 'none' })
      ]);
    }
    return null;
  }

  function mount(container, ...nodes) {
    if (!container) return;
    container.replaceChildren(...nodes.flat().filter(Boolean));
  }

  function cleanSentence(text) {
    return String(text || '').trim().replace(/[。！!，,；;]+$/u, '');
  }

  function formatRmb(n) {
    const val = Number(n || 0);
    return Number.isInteger(val) ? `RMB ${val}` : `RMB ${val.toFixed(2)}`;
  }

  function formatMoney(n) {
    const val = Number(n || 0);
    return Number.isInteger(val) ? `¥${val}` : `¥${val.toFixed(2)}`;
  }

  function getSpecLabel(p, spec) {
    return spec === 'large'
      ? (p.specLargeLabel || '大杯 · 100ml')
      : (p.specMediumLabel || '中杯 · 50ml');
  }

  function getProductStory(p) {
    if (window.ProductStories && typeof window.ProductStories.getStory === 'function') {
      return window.ProductStories.getStory(p);
    }
    return null;
  }

  function getDisplayImage(p) {
    if (p.id === 'chanel-bleu') return './assets/hero-chanel-bleu.png';
    if (p.id === 'pwd-givenchy-prisme') return './assets/hero-givenchy-prisme.png';
    return p.imageUrl;
  }

  function getSpecImage(p, spec) {
    if (spec === 'large' && p.specLargeImage) return p.specLargeImage;
    if (spec === 'medium' && p.specMediumImage) return p.specMediumImage;
    return getDisplayImage(p);
  }

  function hasDistinctSpecPhotos(p) {
    return Boolean(p.specMediumImage && p.specLargeImage && p.specMediumImage !== p.specLargeImage);
  }

  function getDarkHeroImage(p) {
    if (p.id === 'chanel-bleu') return './assets/heroes/chanel-bleu-dark.png';
    if (p.id === 'pwd-givenchy-prisme') return './assets/hero-givenchy-prisme.png';
    return getDisplayImage(p);
  }

  function isTransparentCutout(p) {
    return p.id === 'chanel-bleu' || p.id === 'pwd-givenchy-prisme';
  }

  function getAppleHeroHeadline(p) {
    const story = getProductStory(p);
    if (story?.heroHeadline) return story.heroHeadline;
    if (FLAGSHIP_HERO_HEADLINES[p.id]) return FLAGSHIP_HERO_HEADLINES[p.id];
    const shortTitle = (p.name || '').split(/[\s·（(]/)[0];
    if (shortTitle && shortTitle.length <= 6) return `${shortTitle}，实力再超前。`;
    return `${p.brandCn}，高定再超前。`;
  }

  function getCategoryMeta(catKey) {
    if (catKey === 'beauty') {
      return { key: 'beauty', label: '美妆护肤', shortLabel: '美妆护肤', headline: '美妆护肤', tagline: '130 款专柜爆品，全系 RMB 200。' };
    }
    return CATEGORY_META.find((c) => c.key === catKey) || CATEGORY_META[0];
  }

  function getProductsByCategory(catKey) {
    if (!catKey || catKey === 'ALL') return state.products;
    if (catKey === 'beauty') return state.products.filter((p) => p.category !== 'perfume');
    return state.products.filter((p) => p.category === catKey);
  }

  function showToast(msg) {
    const el = document.getElementById('appleToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  // ==================== 轻量 GPU 滚动显影 & 文字揭幕观察器 ====================
  function observeReveals(rootEl) {
    if (runtime.revealObserver) {
      runtime.revealObserver.disconnect();
      runtime.revealObserver = null;
    }
    const scope = rootEl || document;
    const targets = scope.querySelectorAll('[data-reveal], [data-wipe]');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const vh = window.innerHeight || 800;
    runtime.revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            runtime.revealObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0, rootMargin: '0px 0px -10px 0px' }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) el.classList.add('is-visible');
      else runtime.revealObserver.observe(el);
    });
  }

  // GitHub Pages 纯静态本地持久化适配层（零后端依赖，国内免 VPN 直连）
  const GH_USERS_KEY = 'aura_gh_users_v1';
  const GH_ORDERS_KEY = 'aura_gh_orders_v1';
  const GH_SESSIONS_KEY = 'aura_gh_sessions_v1';
  let __ghBootstrapCache = null;

  function ghLoadJson(key, fallback) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
  }
  function ghSaveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }
  function ghEnsureDemoUser() {
    const users = ghLoadJson(GH_USERS_KEY, []);
    if (!users.some((u) => u.account === '13900139000')) {
      users.push({ id: 1, account: '13900139000', name: '林晓雅', phone: '13900139000', defaultAddress: '上海市静安区南京西路1266号恒隆广场', password: '123456', createdAt: new Date().toISOString() });
      ghSaveJson(GH_USERS_KEY, users);
    }
    return users;
  }
  function ghCurrentBuyer() {
    if (!state.buyerToken) return null;
    const sessions = ghLoadJson(GH_SESSIONS_KEY, {});
    const userId = sessions[state.buyerToken];
    if (!userId) return null;
    const u = ghEnsureDemoUser().find((x) => x.id === userId);
    if (!u) return null;
    return { id: u.id, account: u.account, name: u.name, phone: u.phone, defaultAddress: u.defaultAddress, createdAt: u.createdAt };
  }

  async function apiFetch(url, options = {}) {
    const method = (options.method || 'GET').toUpperCase();
    const body = options.body ? JSON.parse(options.body) : {};

    if (url === '/api/bootstrap' && method === 'GET') {
      if (!__ghBootstrapCache) {
        const res = await fetch('./data/bootstrap.json');
        if (!res.ok) throw new Error('商品数据加载失败');
        __ghBootstrapCache = await res.json();
      }
      return { ...__ghBootstrapCache, buyer: ghCurrentBuyer() };
    }

    if (url === '/api/auth/register' && method === 'POST') {
      const account = String(body.account || '').trim().toLowerCase();
      const name = String(body.name || '').trim();
      const phone = String(body.phone || account).trim();
      const password = String(body.password || '');
      if (!account || account.length < 3) throw new Error('请输入有效的手机号或邮箱账号（至少3位）');
      if (!name) throw new Error('请输入您的称呼或收件姓名');
      if (password.length < 6) throw new Error('登录密码长度请不少于 6 位');
      const users = ghEnsureDemoUser();
      if (users.some((u) => u.account === account)) throw new Error('该账号已注册，请直接切换至登录界面');
      const id = users.reduce((m, u) => Math.max(m, u.id || 0), 0) + 1;
      const ts = new Date().toISOString();
      const nu = { id, account, name, phone, defaultAddress: '', password, createdAt: ts };
      users.push(nu);
      ghSaveJson(GH_USERS_KEY, users);
      const token = 'gh_' + Date.now() + '_' + Math.random().toString(36).slice(2);
      const sessions = ghLoadJson(GH_SESSIONS_KEY, {});
      sessions[token] = id;
      ghSaveJson(GH_SESSIONS_KEY, sessions);
      return { ok: true, token, buyer: { id, account, name, phone, defaultAddress: '', createdAt: ts } };
    }

    if (url === '/api/auth/login' && method === 'POST') {
      const account = String(body.account || '').trim().toLowerCase();
      const password = String(body.password || '');
      const u = ghEnsureDemoUser().find((x) => x.account === account && x.password === password);
      if (!u) throw new Error('账号或密码不正确，请核对后重试');
      const token = 'gh_' + Date.now() + '_' + Math.random().toString(36).slice(2);
      const sessions = ghLoadJson(GH_SESSIONS_KEY, {});
      sessions[token] = u.id;
      ghSaveJson(GH_SESSIONS_KEY, sessions);
      return { ok: true, token, buyer: { id: u.id, account: u.account, name: u.name, phone: u.phone, defaultAddress: u.defaultAddress, createdAt: u.createdAt } };
    }

    if (url === '/api/auth/logout' && method === 'POST') {
      const sessions = ghLoadJson(GH_SESSIONS_KEY, {});
      if (state.buyerToken) delete sessions[state.buyerToken];
      ghSaveJson(GH_SESSIONS_KEY, sessions);
      return { ok: true };
    }

    if (url === '/api/auth/profile' && method === 'PUT') {
      const buyer = ghCurrentBuyer();
      if (!buyer) throw new Error('请先登录买家账户');
      const users = ghEnsureDemoUser();
      const idx = users.findIndex((u) => u.id === buyer.id);
      if (idx >= 0) {
        users[idx].name = String(body.name || buyer.name).trim();
        users[idx].phone = String(body.phone || buyer.phone).trim();
        users[idx].defaultAddress = String(body.defaultAddress ?? buyer.defaultAddress).trim();
        ghSaveJson(GH_USERS_KEY, users);
      }
      return { ok: true, buyer: ghCurrentBuyer() };
    }

    if (url === '/api/orders' && method === 'POST') {
      const buyer = ghCurrentBuyer();
      if (!buyer) throw new Error('请先登录或注册买家账户后再提交订单');
      const recipientName = String(body.recipientName || '').trim();
      const recipientPhone = String(body.recipientPhone || '').trim();
      const shippingAddress = String(body.shippingAddress || '').trim();
      const rawItems = Array.isArray(body.items) ? body.items : [];
      if (!recipientName || !recipientPhone || !shippingAddress) throw new Error('请完整填写收货人姓名、手机号码与详细收货地址');
      if (rawItems.length === 0) throw new Error('购物袋为空，请先选择心仪商品');

      const validatedItems = [];
      let totalAmount = 0;
      for (const item of rawItems) {
        const prod = state.products.find((p) => p.id === String(item.productId || ''));
        if (!prod) throw new Error('部分商品已下架，请刷新页面重试');
        const specKey = item.spec === 'large' ? 'large' : 'medium';
        const specLabel = specKey === 'large' ? (prod.specLargeLabel || '大杯 · 100ml') : (prod.specMediumLabel || '中杯 · 50ml');
        const unitPrice = specKey === 'large' ? Number(prod.priceLarge) : Number(prod.priceMedium);
        const quantity = Math.max(1, Math.min(99, Math.floor(Number(item.quantity) || 1)));
        const subtotal = Number((unitPrice * quantity).toFixed(2));
        totalAmount = Number((totalAmount + subtotal).toFixed(2));
        validatedItems.push({
          productId: prod.id, brand: prod.brand, brandCn: prod.brandCn, categoryCn: prod.categoryCn,
          name: prod.name, enName: prod.enName, imageUrl: prod.imageUrl,
          spec: specKey, specLabel, unitPrice, quantity, engraving: String(item.engraving || '').trim().slice(0, 20), subtotal
        });
      }

      const d = new Date();
      const orderNo = `AP-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${Math.floor(100000 + Math.random() * 900000)}`;
      const ts = d.toISOString();
      const orders = ghLoadJson(GH_ORDERS_KEY, []);
      const order = {
        id: orders.length + 1, orderNo, userId: buyer.id, buyerAccount: buyer.account,
        recipientName, recipientPhone, shippingAddress,
        buyerNote: String(body.buyerNote || '').trim(), payerNote: String(body.payerNote || '').trim(),
        items: validatedItems, totalAmount, paymentStatus: 'paid', fulfillmentStatus: 'pending_shipment',
        shippingCarrier: '', trackingNumber: '', shippingNote: '', paidAt: ts, shippedAt: '', deliveredAt: '', createdAt: ts
      };
      orders.unshift(order);
      ghSaveJson(GH_ORDERS_KEY, orders);
      return { ok: true, order };
    }

    if (url === '/api/orders/my' && method === 'GET') {
      const buyer = ghCurrentBuyer();
      if (!buyer) throw new Error('请先登录买家账户');
      const orders = ghLoadJson(GH_ORDERS_KEY, []).filter((o) => o.userId === buyer.id);
      return { ok: true, orders };
    }

    if (url.startsWith('/api/orders/lookup') && method === 'GET') {
      const q = new URL(url, location.origin).searchParams.get('orderNo') || '';
      const orderNo = q.trim().toUpperCase();
      if (!orderNo) throw new Error('请输入您的订单号');
      const order = ghLoadJson(GH_ORDERS_KEY, []).find((o) => String(o.orderNo).toUpperCase() === orderNo);
      if (!order) throw new Error('未在本设备查询到该订单号，如需人工查询物流请联系客服微信 xjm666777999');
      return { ok: true, order };
    }

    const receiptMatch = url.match(/^\/api\/orders\/([^/]+)\/confirm-receipt$/);
    if (receiptMatch && method === 'POST') {
      const orderNo = decodeURIComponent(receiptMatch[1]);
      const orders = ghLoadJson(GH_ORDERS_KEY, []);
      const idx = orders.findIndex((o) => o.orderNo === orderNo);
      if (idx < 0) throw new Error('未找到对应订单');
      orders[idx].fulfillmentStatus = 'delivered';
      orders[idx].deliveredAt = new Date().toISOString();
      ghSaveJson(GH_ORDERS_KEY, orders);
      return { ok: true, order: orders[idx] };
    }

    throw new Error('不支持的操作');
  }

  function saveBag() {
    localStorage.setItem('aura_shopping_bag', JSON.stringify(state.bag));
    updateBagBadge();
    if (state.activeFlyout === 'bag') renderBagFlyoutContent();
  }

  function updateBagBadge() {
    const count = state.bag.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('bagCountBadge');
    if (badge) {
      badge.textContent = String(count);
      badge.dataset.count = String(count);
    }
  }

  function getHydratedBag() {
    const list = [];
    let total = 0;
    for (let i = 0; i < state.bag.length; i += 1) {
      const item = state.bag[i];
      const p = state.products.find((x) => x.id === item.productId);
      if (!p) continue;
      const unitPrice = item.spec === 'large' ? p.priceLarge : p.priceMedium;
      const specLabel = getSpecLabel(p, item.spec);
      const subtotal = Number((unitPrice * item.quantity).toFixed(2));
      total = Number((total + subtotal).toFixed(2));
      list.push({ ...item, bagIndex: i, product: p, unitPrice, specLabel, subtotal });
    }
    return { list, total };
  }

  // ==================== 1. Apple.com.cn 1:1 慢速三段式全宽下拉帷幕、搜索与购物袋下拉 ====================
  function clearFlyoutTimers() {
    if (runtime.flyoutOpenTimer) {
      clearTimeout(runtime.flyoutOpenTimer);
      runtime.flyoutOpenTimer = 0;
    }
    if (runtime.flyoutCloseTimer) {
      clearTimeout(runtime.flyoutCloseTimer);
      runtime.flyoutCloseTimer = 0;
    }
  }

  function closeAllFlyouts() {
    clearFlyoutTimers();
    state.activeFlyout = null;
    runtime.activeNavMenuKey = '';
    const header = document.getElementById('globalnavHeader');
    header?.classList.remove('curtain-open', 'search-open', 'bag-open');
    ['appleNavFlyout', 'appleSearchFlyout', 'appleBagFlyout'].forEach((id) => {
      const el = document.getElementById(id);
      el?.classList.remove('open', 'flyout-switching');
      el?.setAttribute('aria-hidden', 'true');
    });
    document.getElementById('appleCurtainBackdrop')?.classList.remove('open');
    document.getElementById('appleLogoMenuTrigger')?.setAttribute('aria-expanded', 'false');
  }

  function onHeaderMouseEnter() {
    if (runtime.flyoutCloseTimer) {
      clearTimeout(runtime.flyoutCloseTimer);
      runtime.flyoutCloseTimer = 0;
    }
  }

  function onHeaderMouseLeave() {
    if (runtime.flyoutOpenTimer) {
      clearTimeout(runtime.flyoutOpenTimer);
      runtime.flyoutOpenTimer = 0;
    }
    if (state.activeFlyout === 'nav') {
      runtime.flyoutCloseTimer = setTimeout(() => {
        runtime.flyoutCloseTimer = 0;
        if (state.activeFlyout === 'nav') closeAllFlyouts();
      }, 170);
    }
  }

  function scheduleNavFlyout(menuKey) {
    if (runtime.flyoutCloseTimer) {
      clearTimeout(runtime.flyoutCloseTimer);
      runtime.flyoutCloseTimer = 0;
    }
    if (state.activeFlyout === 'nav') {
      if (runtime.activeNavMenuKey === menuKey) return;
      openNavFlyout(menuKey, true);
      return;
    }
    if (runtime.flyoutOpenTimer) clearTimeout(runtime.flyoutOpenTimer);
    runtime.flyoutOpenTimer = setTimeout(() => {
      runtime.flyoutOpenTimer = 0;
      openNavFlyout(menuKey, false);
    }, 65);
  }

  function onLogoClick() {
    if (state.route.view !== 'home') {
      navigateHome();
      return;
    }
    if (state.activeFlyout === 'nav') closeAllFlyouts();
    else openNavFlyout('ALL', false);
  }

  function staggerLi(idx, child) {
    return h('li', { className: 'flyout-stagger', style: { '--fi': String(idx) } }, child);
  }

  function openNavFlyout(menuKey, isSwitching = false) {
    const header = document.getElementById('globalnavHeader');
    const flyout = document.getElementById('appleNavFlyout');
    const content = document.getElementById('appleNavFlyoutContent');
    if (!flyout || !content) return;

    const alreadyOpen = state.activeFlyout === 'nav' && flyout.classList.contains('open');
    runtime.activeNavMenuKey = menuKey;

    ['appleSearchFlyout', 'appleBagFlyout'].forEach((id) => {
      const el = document.getElementById(id);
      el?.classList.remove('open');
      el?.setAttribute('aria-hidden', 'true');
    });
    header?.classList.remove('search-open', 'bag-open');
    header?.classList.add('curtain-open');
    document.getElementById('appleCurtainBackdrop')?.classList.add('open');
    document.getElementById('appleLogoMenuTrigger')?.setAttribute('aria-expanded', 'true');
    state.activeFlyout = 'nav';

    let col1;
    let col2;
    let col3;

    if (menuKey === 'shop' || menuKey === 'ALL') {
      const primaryShopItems = [
        { label: '选购全部 200 款大牌', fn: () => navigateShop('ALL') },
        { label: '香水', fn: () => navigateCategory('perfume') },
        { label: '精华眼霜', fn: () => navigateCategory('serum') },
        { label: '口红唇釉', fn: () => navigateCategory('lipstick') },
        { label: '气垫防晒', fn: () => navigateCategory('cushion') },
        { label: '面霜', fn: () => navigateCategory('cream') }
      ];
      col1 = h(
        'div',
        null,
        h('div', { className: 'flyout-col-heading flyout-stagger', style: { '--fi': '0' } }, menuKey === 'shop' ? '选购' : '探索 AURA'),
        h(
          'ul',
          { className: 'flyout-primary-list' },
          primaryShopItems.map((it, i) => staggerLi(i + 1, h('button', { type: 'button', onClick: it.fn }, it.label)))
        ),
        h(
          'ul',
          { className: 'flyout-primary-sublinks' },
          staggerLi(7, h('button', { type: 'button', onClick: navigateHome }, '返回官网首页')),
          staggerLi(8, h('button', { type: 'button', onClick: () => navigateShop('beauty') }, '浏览 130 款美妆护肤'))
        )
      );

      col2 = h(
        'div',
        null,
        h('div', { className: 'flyout-col-heading flyout-stagger', style: { '--fi': '2' } }, '更多品类'),
        h(
          'ul',
          { className: 'flyout-secondary-list' },
          ['foundation', 'essence', 'powder', 'eyeshadow', 'bodywash', 'cleanser'].map((k, i) => {
            const m = getCategoryMeta(k);
            return staggerLi(i + 3, h('button', { type: 'button', onClick: () => navigateCategory(k) }, m.label));
          })
        )
      );

      col3 = h(
        'div',
        null,
        h('div', { className: 'flyout-col-heading flyout-stagger', style: { '--fi': '3' } }, '快速链接'),
        h(
          'ul',
          { className: 'flyout-secondary-list' },
          staggerLi(4, h('button', { type: 'button', onClick: () => { closeAllFlyouts(); openOrdersModal('lookup'); } }, '订单状态查询')),
          staggerLi(5, h('button', { type: 'button', onClick: () => { closeAllFlyouts(); openOrdersModal('my'); } }, '我的订单')),
          staggerLi(6, h('button', { type: 'button', onClick: () => { closeAllFlyouts(); handleAccountNavClick(); } }, state.buyer ? `账户 (${state.buyer.name})` : '登录 / 注册'))
        )
      );
    } else {
      const meta = getCategoryMeta(menuKey);
      const catItems = getProductsByCategory(menuKey);
      const topSix = catItems.slice(0, 6);

      col1 = h(
        'div',
        null,
        h('div', { className: 'flyout-col-heading flyout-stagger', style: { '--fi': '0' } }, `探索 ${meta.label}`),
        h(
          'ul',
          { className: 'flyout-primary-list' },
          staggerLi(1, h('button', { type: 'button', onClick: () => navigateCategory(menuKey) }, `探索全部 ${meta.label} 款式`)),
          topSix.map((p, i) =>
            staggerLi(i + 2, h('button', { type: 'button', onClick: () => navigateProduct(p.id) }, `${p.brandCn} ${p.name}`))
          )
        ),
        h(
          'ul',
          { className: 'flyout-primary-sublinks' },
          staggerLi(8, h('button', { type: 'button', onClick: () => navigateShop(menuKey) }, `全部 ${catItems.length} 款${meta.label}`)),
          staggerLi(9, h('button', { type: 'button', onClick: () => navigateBuy(topSix[0]?.id || 'chanel-bleu') }, '中杯与大杯规格对比'))
        )
      );

      col2 = h(
        'div',
        null,
        h('div', { className: 'flyout-col-heading flyout-stagger', style: { '--fi': '2' } }, `选购 ${meta.label}`),
        h(
          'ul',
          { className: 'flyout-secondary-list' },
          staggerLi(3, h('button', { type: 'button', onClick: () => navigateShop(menuKey) }, `选购 ${meta.label}`)),
          staggerLi(4, h('button', { type: 'button', onClick: () => navigateBuy(topSix[0]?.id || 'chanel-bleu', 'medium') }, '中杯规格 · RMB 200')),
          staggerLi(5, h('button', { type: 'button', onClick: () => navigateBuy(topSix[0]?.id || 'chanel-bleu', 'large') }, '大杯规格 · RMB 200')),
          staggerLi(6, h('button', { type: 'button', onClick: () => navigateShop('ALL') }, '全站在线商店'))
        )
      );

      const uniqueBrands = [...new Set(catItems.map((x) => x.brand))].slice(0, 6);
      col3 = h(
        'div',
        null,
        h('div', { className: 'flyout-col-heading flyout-stagger', style: { '--fi': '3' } }, `${meta.label} 热门品牌`),
        h(
          'ul',
          { className: 'flyout-secondary-list' },
          uniqueBrands.map((b, i) => {
            const sample = catItems.find((x) => x.brand === b);
            return staggerLi(
              i + 4,
              h(
                'button',
                {
                  type: 'button',
                  onClick: () => {
                    state.shopBrand = b;
                    navigateShop(menuKey, { preserveBrand: true });
                  }
                },
                `${sample?.brandCn || ''} ${b}`
              )
            );
          })
        )
      );
    }

    if (alreadyOpen && isSwitching) {
      flyout.classList.add('flyout-switching');
      mount(content, col1, col2, col3);
      void flyout.offsetWidth;
      requestAnimationFrame(() => {
        flyout.classList.remove('flyout-switching');
      });
    } else {
      flyout.classList.remove('flyout-switching');
      mount(content, col1, col2, col3);
      void flyout.offsetWidth;
      flyout.classList.add('open');
      flyout.setAttribute('aria-hidden', 'false');
    }
  }

  function toggleSearchFlyout() {
    const isOpen = state.activeFlyout === 'search';
    closeAllFlyouts();
    if (isOpen) return;
    state.activeFlyout = 'search';
    document.getElementById('globalnavHeader')?.classList.add('search-open');
    const el = document.getElementById('appleSearchFlyout');
    el?.classList.add('open');
    el?.setAttribute('aria-hidden', 'false');
    document.getElementById('appleCurtainBackdrop')?.classList.add('open');
    const input = document.getElementById('globalSearchInput');
    if (input) {
      input.value = state.shopSearch || '';
      renderGlobalSearchSuggestions(input.value);
      setTimeout(() => input.focus(), 60);
    }
  }

  function onGlobalSearchInput(val) {
    renderGlobalSearchSuggestions(val || '');
  }

  function renderGlobalSearchSuggestions(rawQuery) {
    const box = document.getElementById('globalSearchResults');
    if (!box) return;
    const q = rawQuery.trim().toLowerCase();
    const matches = q
      ? state.products.filter((p) => `${p.brand} ${p.brandCn} ${p.name} ${p.enName} ${p.categoryCn}`.toLowerCase().includes(q)).slice(0, 6)
      : state.products.filter((p) => ['chanel-bleu', 'srm-estee-anr', 'lip-dior-999', 'csh-ysl-leather', 'crm-lamer-creme', 'ess-skii-fte'].includes(p.id));

    if (matches.length === 0) {
      mount(box, h('div', { style: { padding: '14px 12px', fontSize: '13.5px', color: '#86868b' } }, '未找到匹配款式，按回车前往在线商店浏览。'));
      return;
    }

    mount(
      box,
      h('div', { style: { fontSize: '11.5px', color: '#86868b', padding: '0 12px 4px' } }, q ? '搜索结果' : '快速链接'),
      matches.map((p) =>
        h(
          'button',
          {
            type: 'button',
            className: 'apple-search-hit',
            onClick: () => {
              closeAllFlyouts();
              navigateProduct(p.id);
            }
          },
          h(
            'div',
            { className: 'apple-search-hit-left' },
            h('img', { src: getDisplayImage(p), alt: p.name, decoding: 'async' }),
            h(
              'div',
              null,
              h('div', { style: { fontSize: '14.5px', fontWeight: '600' } }, `${p.brandCn} ${p.name}`),
              h('div', { style: { fontSize: '12px', color: '#86868b' } }, `${p.categoryCn} · ${formatRmb(p.priceMedium)}`)
            )
          ),
          h('span', { style: { fontSize: '13px', color: '#0071e3', flexShrink: '0' } }, '进一步了解 ›')
        )
      )
    );
  }

  function submitGlobalSearch(e) {
    e.preventDefault();
    const q = document.getElementById('globalSearchInput')?.value.trim() || '';
    closeAllFlyouts();
    state.shopSearch = q;
    state.shopBrand = 'ALL';
    navigateShop('ALL');
  }

  // 1:1 Apple.com.cn 购物袋与个人资料下拉面板（带 Apple 线框矢量图标）
  function toggleBagFlyout() {
    const isOpen = state.activeFlyout === 'bag';
    closeAllFlyouts();
    if (isOpen) return;
    state.activeFlyout = 'bag';
    document.getElementById('globalnavHeader')?.classList.add('bag-open');
    const el = document.getElementById('appleBagFlyout');
    el?.classList.add('open');
    el?.setAttribute('aria-hidden', 'false');
    document.getElementById('appleCurtainBackdrop')?.classList.add('open');
    renderBagFlyoutContent();
  }

  function renderBagFlyoutContent() {
    const container = document.getElementById('appleBagFlyoutContent');
    if (!container) return;
    const { list, total } = getHydratedBag();

    const bagSection = list.length === 0
      ? h(
          'div',
          null,
          h('div', { className: 'flyout-bag-headline' }, '你的购物袋是空的。'),
          h(
            'div',
            { className: 'flyout-bag-sub' },
            state.buyer
              ? `已登录：${state.buyer.name}`
              : [h('button', { type: 'button', onClick: () => { closeAllFlyouts(); openAuthModal('login'); } }, '登录'), '查看你是否有订单或收藏商品']
          )
        )
      : h(
          'div',
          null,
          h(
            'div',
            { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '680px', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' } },
            h('div', { className: 'flyout-bag-headline', style: { marginBottom: '0' } }, `购物袋 · 总计 ${formatRmb(total)}`),
            h('button', { type: 'button', className: 'apple-pill-solid sm', onClick: () => { closeAllFlyouts(); startCheckout(); } }, '结账')
          ),
          h(
            'div',
            { className: 'flyout-bag-items' },
            list.map((item) =>
              h(
                'div',
                { className: 'flyout-bag-row' },
                h(
                  'div',
                  { className: 'flyout-bag-row-left' },
                  h('img', { src: getDisplayImage(item.product), alt: item.product.name }),
                  h(
                    'div',
                    null,
                    h('div', { style: { fontSize: '15px', fontWeight: '600' } }, `${item.product.brandCn} ${item.product.name}`),
                    h('div', { style: { fontSize: '12.5px', color: '#86868b', marginTop: '2px' } }, `${item.specLabel} · ${formatRmb(item.unitPrice)}${item.engraving ? ` · 贺卡：${item.engraving}` : ''}`)
                  )
                ),
                h(
                  'div',
                  { style: { display: 'flex', alignItems: 'center', gap: '12px', flexShrink: '0' } },
                  h(
                    'div',
                    { className: 'qty-stepper', style: { transform: 'scale(0.86)' } },
                    h('button', { type: 'button', onClick: () => updateBagItemQty(item.bagIndex, -1) }, '−'),
                    h('span', null, String(item.quantity)),
                    h('button', { type: 'button', onClick: () => updateBagItemQty(item.bagIndex, 1) }, '+')
                  ),
                  h('strong', { style: { fontSize: '14.5px', fontVariantNumeric: 'tabular-nums' } }, formatRmb(item.subtotal)),
                  h('button', { type: 'button', className: 'apple-text-cta', style: { fontSize: '12.5px' }, onClick: () => removeBagItem(item.bagIndex) }, '移除')
                )
              )
            )
          )
        );

    const profileSection = h(
      'div',
      { className: 'flyout-profile-section' },
      h('div', { className: 'flyout-col-heading' }, '个人资料'),
      h(
        'ul',
        { className: 'flyout-profile-list' },
        h('li', null, h('button', { type: 'button', onClick: () => { closeAllFlyouts(); openOrdersModal('my'); } }, svgIcon('orders'), '订单')),
        h('li', null, h('button', { type: 'button', onClick: () => { closeAllFlyouts(); openOrdersModal('lookup'); } }, svgIcon('truck'), '凭订单号查询物流')),
        h('li', null, h('button', { type: 'button', onClick: () => { closeAllFlyouts(); handleAccountNavClick(); } }, svgIcon('user'), state.buyer ? `账户 (${state.buyer.name})` : '登录')),
        state.buyer ? h('li', null, h('button', { type: 'button', onClick: () => { closeAllFlyouts(); logoutBuyer(); } }, svgIcon('logout'), '退出登录')) : null,
      )
    );

    mount(container, bagSection, profileSection);
  }

  function updateBagItemQty(idx, delta) {
    if (!state.bag[idx]) return;
    state.bag[idx].quantity += delta;
    if (state.bag[idx].quantity <= 0) state.bag.splice(idx, 1);
    saveBag();
  }

  function removeBagItem(idx) {
    state.bag.splice(idx, 1);
    saveBag();
  }

  // ==================== 2. 五大视图多页面路由器 ====================
  function teardownProductTheater() {
    runtime.chromaticMorphUpdater = null;
    if (runtime.chromaticTimers.length) {
      runtime.chromaticTimers.forEach((t) => clearTimeout(t));
      runtime.chromaticTimers = [];
    }
    if (runtime.stickyObserver) {
      runtime.stickyObserver.disconnect();
      runtime.stickyObserver = null;
    }
  }

  function updateNavThemeAndActive() {
    const isDark = state.route.view === 'product' && state.productDetailState.theme === 'dark';
    document.documentElement.classList.toggle('dark-theme-active', isDark);
    document.body.classList.toggle('dark-theme-active', isDark);
    document.getElementById('globalnavHeader')?.classList.toggle('nav-dark', isDark);
    const metaTheme = document.getElementById('themeColorMeta');
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#0b0b0d' : '#fbfbfd');

    const buttons = document.querySelectorAll('#topNavLinks button[data-nav]');
    const { view, param } = state.route;
    buttons.forEach((btn) => {
      const target = btn.dataset.nav;
      const active =
        (view === 'shop' && target === 'shop') ||
        (view === 'category' && target === param) ||
        (view === 'product' && state.productDetailState.product?.category === target) ||
        (view === 'buy' && state.buyConfig.product?.category === target);
      btn.classList.toggle('active', Boolean(active));
    });
  }

  function activateView(viewName, param = '', pushHash = true) {
    closeAllFlyouts();
    teardownProductTheater();

    state.route = { view: viewName, param };
    const viewIds = {
      home: 'viewHome',
      category: 'viewCategory',
      product: 'viewProduct',
      shop: 'viewShop',
      buy: 'viewBuy'
    };
    Object.entries(viewIds).forEach(([k, id]) => {
      document.getElementById(id)?.classList.toggle('active', k === viewName);
    });

    if (viewName === 'category') renderCategoryView(param || 'perfume');
    else if (viewName === 'product') renderProductDetailView(param);
    else if (viewName === 'shop') renderShopView();
    else if (viewName === 'buy') renderBuyView(param);

    updateNavThemeAndActive();

    const titleMap = {
      home: 'AURA (中国大陆) - 官方网站',
      category: `${getCategoryMeta(param).headline} - AURA (中国大陆)`,
      product: state.productDetailState.product ? `${state.productDetailState.product.brandCn} ${state.productDetailState.product.name} - AURA (中国大陆)` : 'AURA',
      shop: `选购 ${getCategoryMeta(state.shopCategory).headline} - AURA (中国大陆)`,
      buy: state.buyConfig.product ? `购买 ${state.buyConfig.product.brandCn} ${state.buyConfig.product.name} - AURA (中国大陆)` : 'AURA 在线商店'
    };
    document.title = titleMap[viewName] || 'AURA (中国大陆) - 官方网站';

    if (pushHash) {
      const hashStr = viewName === 'home' ? '#home' : `#${viewName}/${encodeURIComponent(param || (viewName === 'shop' ? state.shopCategory : ''))}`;
      if (window.location.hash !== hashStr) history.pushState(null, '', hashStr);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    runtime.targetScroll = 0;
    runtime.smoothedScroll = 0;
    document.getElementById('globalnavHeader')?.classList.remove('scrolled');

    const activeRoot = document.getElementById(viewIds[viewName]);
    observeReveals(activeRoot);
    requestAnimationFrame(() => {
      checkPendingReveals();
      if (viewName === 'home') attachMagneticButtons(activeRoot);
    });
  }

  function navigateHome() { activateView('home', ''); }
  function navigateCategory(catKey = 'perfume') {
    if (catKey === 'ALL') return navigateShop('ALL');
    activateView('category', catKey);
  }
  function navigateProduct(productId) {
    const p = state.products.find((x) => x.id === productId) || state.products[0];
    if (!p) return;
    state.productDetailState = { product: p, theme: state.productDetailState.theme || 'light' };
    activateView('product', p.id);
  }
  function navigateShop(catKey = 'ALL', opts = {}) {
    state.shopCategory = catKey || 'ALL';
    if (!opts.preserveBrand) state.shopBrand = 'ALL';
    activateView('shop', state.shopCategory);
  }
  function navigateBuy(productId, defaultSpec = 'medium') {
    const p = state.products.find((x) => x.id === productId) || state.products[0];
    if (!p) return;
    state.buyConfig = {
      product: p,
      spec: defaultSpec === 'large' ? 'large' : 'medium',
      quantity: 1,
      wantsEngraving: false,
      engraving: '',
      slideIndex: 0,
      showSpecHelp: false,
      openFaq: -1
    };
    activateView('buy', p.id);
  }

  function syncFromHash() {
    const raw = (window.location.hash || '#home').replace(/^#/, '');
    const [view, rawParam] = raw.split('/');
    const param = rawParam ? decodeURIComponent(rawParam) : '';
    if (view === 'category' && param) {
      activateView('category', param, false);
    } else if (view === 'product' && param) {
      const p = state.products.find((x) => x.id === param);
      if (p) {
        state.productDetailState = { product: p, theme: state.productDetailState.theme || 'light' };
        activateView('product', p.id, false);
      } else activateView('home', '', false);
    } else if (view === 'shop') {
      state.shopCategory = param || 'ALL';
      activateView('shop', state.shopCategory, false);
    } else if (view === 'buy' && param) {
      const p = state.products.find((x) => x.id === param);
      if (p) {
        state.buyConfig = { product: p, spec: 'medium', quantity: 1, wantsEngraving: false, engraving: '', slideIndex: 0, showSpecHelp: false, openFaq: -1 };
        activateView('buy', p.id, false);
      } else activateView('home', '', false);
    } else {
      activateView('home', '', false);
    }
  }

  // ==================== 3. VIEW 2: 品类大展页 (1:1 apple.com.cn/iphone/) ====================
  function scrollTrackBy(trackId, deltaPx) {
    const el = document.getElementById(trackId);
    if (el) el.scrollBy({ left: deltaPx, behavior: 'smooth' });
  }

  function buildAppleLineupCard(p, idx) {
    const dots = DOT_PALETTES[idx % DOT_PALETTES.length];
    return h(
      'article',
      { className: 'apple-lineup-card' },
      h(
        'div',
        { className: 'apple-lineup-img-box', onClick: () => navigateProduct(p.id) },
        h('img', { src: getDisplayImage(p), alt: `${p.brandCn} ${p.name}`, loading: 'lazy', decoding: 'async' })
      ),
      h('div', { className: 'apple-lineup-dots' }, dots.map((clr) => h('span', { className: 'apple-dot', style: { backgroundColor: clr } }))),
      h('div', { className: 'apple-lineup-badge' }, idx < 4 ? '新款' : p.brandCn),
      h('h3', { className: 'apple-lineup-name' }, `${p.brandCn} ${p.name}`),
      h('p', { className: 'apple-lineup-desc' }, p.tagline || p.subhead),
      h('div', { className: 'apple-lineup-price' }, `${formatRmb(p.priceMedium)} 起`, p.retailPrice ? h('span', null, `专柜 ${formatRmb(p.retailPrice)}`) : null),
      h(
        'div',
        { className: 'apple-lineup-actions' },
        h('button', { type: 'button', className: 'apple-pill-solid sm', onClick: () => navigateProduct(p.id) }, '进一步了解'),
        h('button', { type: 'button', className: 'apple-text-cta', onClick: () => navigateBuy(p.id) }, '购买 ›')
      )
    );
  }

  function renderCategoryView(catKey) {
    const root = document.getElementById('viewCategory');
    if (!root) return;
    const meta = getCategoryMeta(catKey);
    const items = getProductsByCategory(catKey);
    const chapterItems = items.slice(0, 7);
    const heroItems = items.slice(0, 4);
    const lineupItems = items.slice(0, 12);

    const promoRibbon = h(
      'div',
      { className: 'cat-promo-ribbon' },
      `在线选购全系 ${meta.label}，中杯与大杯统一 RMB 200，享顺丰免费送货上门。`,
      h('button', { type: 'button', onClick: () => navigateShop(catKey) }, `选购${meta.label} ›`)
    );

    const headerWrap = h(
      'div',
      { className: 'cat-header-wrap' },
      h('h1', { className: 'cat-display-title' }, meta.headline),
      h('p', { className: 'cat-header-tagline' }, meta.tagline)
    );

    const chapterStrip = h(
      'div',
      { className: 'cat-chapter-strip' },
      chapterItems.map((p, idx) =>
        h(
          'button',
          { type: 'button', className: 'cat-chapter-btn', onClick: () => navigateProduct(p.id) },
          h('div', { className: 'cat-chapter-img-box' }, h('img', { src: getDisplayImage(p), alt: p.name, decoding: 'async' })),
          h('span', { className: 'cat-chapter-name' }, p.name),
          idx < 2 ? h('span', { className: 'cat-chapter-badge' }, '热销') : null
        )
      ),
      h(
        'button',
        { type: 'button', className: 'cat-chapter-btn', onClick: () => navigateShop(catKey) },
        h('div', { className: 'cat-chapter-img-box', style: { background: '#f5f5f7', borderRadius: '14px', fontSize: '18px', fontWeight: '600', color: '#0071e3' } }, String(items.length)),
        h('span', { className: 'cat-chapter-name', style: { color: '#0066cc' } }, `选购${meta.label}`)
      )
    );

    const showcaseTrack = h(
      'section',
      { className: 'cat-showcase-section' },
      h(
        'div',
        { className: 'cat-showcase-track', id: 'catShowcaseTrack' },
        heroItems.map((p) => {
          const bakedHero = BAKED_HERO_MAP[p.id];
          return h(
            'article',
            { className: 'cat-showcase-card' },
            h(
              'div',
              { className: 'cat-showcase-card-top' },
              h(
                'div',
                null,
                h('h2', { className: 'cat-showcase-title' }, `${p.brandCn} ${p.name}`),
                h('p', { className: 'cat-showcase-tagline' }, p.tagline)
              ),
              h(
                'div',
                { className: 'cat-showcase-btns' },
                h('button', { type: 'button', className: 'apple-pill-outline sm', onClick: () => navigateBuy(p.id) }, '购买'),
                h('button', { type: 'button', className: 'apple-pill-solid sm', onClick: () => navigateProduct(p.id) }, '进一步了解')
              )
            ),
            h(
              'div',
              { className: 'cat-showcase-media', onClick: () => navigateProduct(p.id) },
              h('img', {
                src: bakedHero || getDisplayImage(p),
                className: bakedHero ? 'baked-hero' : '',
                alt: p.name,
                decoding: 'async'
              })
            )
          );
        })
      ),
      h(
        'div',
        { className: 'carousel-nav-controls' },
        h('button', { type: 'button', className: 'carousel-circle-btn', 'aria-label': '上一款', onClick: () => scrollTrackBy('catShowcaseTrack', -920) }, '‹'),
        h('button', { type: 'button', className: 'carousel-circle-btn', 'aria-label': '下一款', onClick: () => scrollTrackBy('catShowcaseTrack', 920) }, '›')
      )
    );

    const lineupSection = h(
      'section',
      { className: 'cat-lineup-section', 'data-reveal': true },
      h(
        'div',
        { className: 'cat-section-head' },
        h('h2', { className: 'cat-section-h2' }, '全系产品细细看'),
        h('button', { type: 'button', className: 'cat-section-link', onClick: () => navigateShop(catKey) }, `浏览全部 ${items.length} 款 ›`)
      ),
      h('div', { className: 'cat-lineup-track', id: 'catLineupTrack' }, lineupItems.map((p, idx) => buildAppleLineupCard(p, idx))),
      h(
        'div',
        { className: 'carousel-nav-controls' },
        h('button', { type: 'button', className: 'carousel-circle-btn', 'aria-label': '向左滚动', onClick: () => scrollTrackBy('catLineupTrack', -720) }, '‹'),
        h('button', { type: 'button', className: 'carousel-circle-btn', 'aria-label': '向右滚动', onClick: () => scrollTrackBy('catLineupTrack', 720) }, '›')
      )
    );

    const incentiveCards = [
      { eyebrow: '极简双规格', title: '中杯与大杯，统一 RMB 200。', copy: `无论随身中杯还是典藏大杯，全系 ${items.length} 款均享限时一口价，轻松入手心仪大牌。` },
      { eyebrow: '灵活的付款方式', title: '扫码直付，即刻确认订单。', copy: '支持官方支付宝扫码支付，完成付款立即生成专属订单号，随时查询状态。' },
      { eyebrow: '免费个性定制', title: '高定礼盒，随单免费奉上。', copy: '每一款商品均附赠专属礼盒与免费 20 字定制贺卡，自用送礼皆显质感。' },
      { eyebrow: '免费送货上门', title: '顺丰直发，物流单号同步。', copy: '发货后运单号实时同步至您的账户订单与查询页，全程透明可追踪。' }
    ];

    const incentiveSection = h(
      'section',
      { className: 'cat-incentive-section', 'data-reveal': true },
      h(
        'div',
        { className: 'cat-section-head' },
        h('h2', { className: 'cat-section-h2' }, `在 AURA 购买${meta.label}`, h('br'), '好处多多'),
        h('button', { type: 'button', className: 'cat-section-link', onClick: () => navigateShop(catKey) }, `选购${meta.label} ›`)
      ),
      h(
        'div',
        { className: 'cat-incentive-track', id: 'catIncentiveTrack' },
        incentiveCards.map((c) =>
          h(
            'article',
            { className: 'cat-incentive-card' },
            h('div', { className: 'cat-incentive-eyebrow' }, c.eyebrow),
            h('h3', { className: 'cat-incentive-title' }, c.title),
            h('p', { className: 'cat-incentive-copy' }, c.copy),
            h('button', { type: 'button', className: 'cat-incentive-plus', 'aria-label': '立即选购', onClick: () => navigateShop(catKey) }, '+')
          )
        )
      ),
      h(
        'div',
        { className: 'carousel-nav-controls' },
        h('button', { type: 'button', className: 'carousel-circle-btn', 'aria-label': '向左滚动', onClick: () => scrollTrackBy('catIncentiveTrack', -420) }, '‹'),
        h('button', { type: 'button', className: 'carousel-circle-btn', 'aria-label': '向右滚动', onClick: () => scrollTrackBy('catIncentiveTrack', 420) }, '›')
      )
    );

    mount(root, promoRibbon, headerWrap, chapterStrip, showcaseTrack, lineupSection, incentiveSection);
  }

  // ==================== 4. VIEW 3: 单品介绍页（零视频 · Chromatic 扇形→台阶卡片特效 + 明暗主题 + 专属深度介绍） ====================
  function getChromaticPalette(p, accent) {
    const a = accent || '#2563eb';
    const byCat = {
      perfume: [
        'linear-gradient(160deg, #f8fafc 0%, #eef2f6 100%)',
        `linear-gradient(150deg, ${a} 0%, #172554 100%)`,
        'linear-gradient(150deg, #f59e0b 0%, #c2410c 100%)',
        'linear-gradient(150deg, #0f172a 0%, #1e293b 100%)',
        'linear-gradient(160deg, #ffffff 0%, #f1f5f9 100%)',
        'linear-gradient(160deg, #fefce8 0%, #f5f5f4 100%)'
      ],
      cream: [
        'linear-gradient(160deg, #ffffff 0%, #ecfdf5 100%)',
        'linear-gradient(150deg, #059669 0%, #064e3b 100%)',
        'linear-gradient(150deg, #0d9488 0%, #115e59 100%)',
        'linear-gradient(150deg, #1f2937 0%, #0f172a 100%)',
        'linear-gradient(160deg, #ffffff 0%, #f0fdf4 100%)',
        'linear-gradient(160deg, #f8fafc 0%, #e2e8f0 100%)'
      ],
      foundation: [
        'linear-gradient(160deg, #ffffff 0%, #fdf8f3 100%)',
        'linear-gradient(150deg, #d4a373 0%, #7f4f24 100%)',
        'linear-gradient(150deg, #b08968 0%, #583101 100%)',
        'linear-gradient(150deg, #27272a 0%, #18181b 100%)',
        'linear-gradient(160deg, #ffffff 0%, #faf5ef 100%)',
        'linear-gradient(160deg, #fef3c7 0%, #f5efe6 100%)'
      ],
      lipstick: [
        'linear-gradient(160deg, #ffffff 0%, #fff1f2 100%)',
        'linear-gradient(150deg, #dc2626 0%, #7f1d1d 100%)',
        'linear-gradient(150deg, #be123c 0%, #4c0519 100%)',
        'linear-gradient(150deg, #1f1f23 0%, #09090b 100%)',
        'linear-gradient(160deg, #ffffff 0%, #ffe4e6 100%)',
        'linear-gradient(160deg, #fef2f2 0%, #f5f5f7 100%)'
      ]
    };
    const arr = byCat[p.category] || [
      'linear-gradient(160deg, #ffffff 0%, #f5f5f7 100%)',
      `linear-gradient(150deg, ${a} 0%, #1e293b 100%)`,
      'linear-gradient(150deg, #d97706 0%, #92400e 100%)',
      'linear-gradient(150deg, #18181b 0%, #27272a 100%)',
      'linear-gradient(160deg, #ffffff 0%, #f4f4f5 100%)',
      'linear-gradient(160deg, #f8fafc 0%, #f1f5f9 100%)'
    ];
    const dots = p.category === 'cream'
      ? ['#10b981', '#0d9488', '#d4a373', '#1d1d1f']
      : p.category === 'lipstick'
        ? ['#dc2626', '#f43f5e', '#d97706', '#1d1d1f']
        : p.category === 'foundation'
          ? ['#d4a373', '#c28b58', '#f59e0b', '#27272a']
          : [a, '#f59e0b', '#0d9488', '#6366f1'];
    return { arr, dots };
  }

  function buildSmoothSvgPath(pts) {
    if (!pts.length) return '';
    if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i += 1) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
    return d;
  }

  function renderProductDetailView(productId) {
    const root = document.getElementById('viewProduct');
    if (!root) return;
    teardownProductTheater();

    const p = (productId ? state.products.find((x) => x.id === productId) : null) || state.productDetailState.product || state.products[0];
    if (!p) return;
    state.productDetailState.product = p;
    const isDarkTheme = state.productDetailState.theme === 'dark';
    root.classList.toggle('detail-dark', isDarkTheme);

    const story = getProductStory(p);
    const accent = story?.accent || '#0071e3';
    root.style.setProperty('--prod-accent', accent);

    const catMeta = getCategoryMeta(p.category);
    const isPerfume = p.category === 'perfume';
    const distinctPair = hasDistinctSpecPhotos(p);
    const palette = getChromaticPalette(p, accent);
    const allChips = (story?.layers || []).flatMap((L) => L.chips || []).slice(0, 6);
    const sCards = story?.storyCards || [
      { eyebrow: `${p.brand} · 旗舰臻选`, title: `${p.brandCn} ${p.name}`, body: p.description },
      { eyebrow: '核心结构', title: p.topNotes, body: p.heartNotes },
      { eyebrow: '体验建议', title: p.baseNotes, body: p.subhead },
      { eyebrow: '双规格实拍', title: `${p.specMediumLabel} / ${p.specLargeLabel}`, body: `双规格统一体验价 ${formatRmb(p.priceMedium)}。` }
    ];

    // 6 张与单品 1 对 1 对应的 Chromatic 扇形→台阶艺术卡（全员独特文案 + 实拍图 + 指标）
    const deckCards = [
      {
        num: '01',
        tag: '旗舰主图',
        eyebrow: `${p.brand} · ${p.origin || '高定专柜'} · 旗舰概览`,
        titleLead: `${p.brandCn} ${p.name}`,
        titleAccent: getAppleHeroHeadline(p),
        body: `${p.description} ${sCards[0]?.body || ''}`,
        captionTitle: `${p.brandCn} ${p.name}`,
        captionSub: `${p.brand} · ${p.concentration || catMeta.label}`,
        light: true,
        bg: palette.arr[0],
        renderArt: () => h('img', { src: getDisplayImage(p), alt: `${p.brandCn} ${p.name}`, decoding: 'async', fetchpriority: 'high' })
      },
      {
        num: '02',
        tag: sCards[0].eyebrow.split('·')[0].trim(),
        eyebrow: `02 / 06 · ${sCards[0].eyebrow}`,
        titleLead: sCards[0].title,
        titleAccent: '',
        body: sCards[0].body,
        captionTitle: sCards[0].eyebrow,
        captionSub: `${p.brandCn} ${p.name}`,
        light: false,
        bg: palette.arr[1],
        renderArt: () => h('div', { className: 'chrom-card-big-word' }, sCards[0].title.slice(0, 18))
      },
      {
        num: '03',
        tag: isPerfume ? '核心香材' : '核心配方',
        eyebrow: `03 / 06 · ${sCards[1].eyebrow}`,
        titleLead: sCards[1].title,
        titleAccent: '',
        body: sCards[1].body,
        captionTitle: isPerfume ? '核心香材结构' : '核心活性与质地',
        captionSub: allChips.slice(0, 2).join(' · ') || p.family,
        light: false,
        bg: palette.arr[2],
        renderArt: () =>
          h(
            'div',
            { className: 'chrom-card-mini-chips' },
            (allChips.length ? allChips : [p.family || catMeta.label, p.origin || '法国']).map((c) => h('span', null, c))
          )
      },
      {
        num: '04',
        tag: isPerfume ? '留香实测' : '功效口碑',
        eyebrow: `04 / 06 · ${sCards[2].eyebrow}`,
        titleLead: sCards[2].title,
        titleAccent: '',
        body: sCards[2].body,
        captionTitle: isPerfume ? `留香指数 ${p.longevity || 90}/100` : `修护口碑 ${p.longevity || 94}/100`,
        captionSub: `${p.family || catMeta.label} · ${p.concentration || '专柜正装'}`,
        light: false,
        bg: palette.arr[3],
        renderArt: () => [
          h('div', { className: 'chrom-card-art-num' }, String(p.longevity || 92)),
          h('div', { className: 'chrom-card-art-sub' }, isPerfume ? `扩香 ${p.sillage || 88} · 持久稳态` : `肤感 ${p.sillage || 90} · 专柜口碑`)
        ]
      },
      {
        num: '05',
        tag: p.specMediumLabel,
        eyebrow: `05 / 06 · 中杯官方实拍 · ${p.specMediumLabel}`,
        titleLead: `${p.specMediumLabel}，轻盈随行。`,
        titleAccent: `${formatRmb(p.priceMedium)} 均一体验`,
        body: `${story?.specNoteMedium || '紧凑便携瓶型，适合日常通勤与随身补妆补香。'} ${sCards[3]?.body || ''}`,
        captionTitle: p.specMediumLabel,
        captionSub: distinctPair ? '官方中杯实拍瓶型' : '便携中杯规格',
        light: true,
        bg: palette.arr[4],
        renderArt: () => h('img', { src: getSpecImage(p, 'medium'), alt: p.specMediumLabel, style: distinctPair ? {} : { transform: 'scale(0.8)' }, decoding: 'async' })
      },
      {
        num: '06',
        tag: p.specLargeLabel,
        eyebrow: `06 / 06 · 大杯官方实拍 · ${p.specLargeLabel}`,
        titleLead: `${p.specLargeLabel}，典藏气场。`,
        titleAccent: `同样 ${formatRmb(p.priceLarge)} 入手`,
        body: `${story?.specNoteLarge || '旗舰大容量瓶型，居家陈列与长期回购更具仪式感。'} 专柜官方参考价 ${formatRmb(p.retailPrice || 680)}，随单均免费配赠高定礼盒与定制贺卡。`,
        captionTitle: p.specLargeLabel,
        captionSub: distinctPair ? '官方大杯实拍瓶型' : '典藏大杯规格',
        light: true,
        bg: palette.arr[5],
        renderArt: () => h('img', { src: getSpecImage(p, 'large'), alt: p.specLargeLabel, decoding: 'async' })
      }
    ];

    const ribbon = h(
      'div',
      { className: 'prod-detail-ribbon' },
      `中杯与大杯统一体验价 ${formatRmb(p.priceMedium)}，随单附赠高定礼盒与顺丰免费直达。`,
      h('button', { type: 'button', onClick: () => navigateShop(p.category) }, `选购${catMeta.label} ›`)
    );

    // 明暗主题切换按钮（1:1 复刻 frame_016 浅色 ↔ frame_022 暗黑联动切换）
    const themeToggleLabel = h('span', null, isDarkTheme ? '浅色画廊' : '暗夜模式');
    const themeToggleBtn = h(
      'button',
      {
        type: 'button',
        className: 'chrom-theme-toggle',
        id: 'chromThemeToggleBtn',
        onClick: () => {
          const nextDark = state.productDetailState.theme !== 'dark';
          state.productDetailState.theme = nextDark ? 'dark' : 'light';
          root.classList.toggle('detail-dark', nextDark);
          themeToggleLabel.textContent = nextDark ? '浅色画廊' : '暗夜模式';
          updateNavThemeAndActive();
        }
      },
      h('span', { className: 'chrom-mode-dot' }),
      themeToggleLabel
    );

    const topBar = h(
      'div',
      { className: 'chrom-stage-topbar' },
      h(
        'div',
        { className: 'chrom-breadcrumb' },
        h('button', { type: 'button', className: 'chrom-back-link', onClick: () => navigateCategory(p.category) }, `‹ ${catMeta.label}`),
        h('span', null, `${p.brand} · ${p.brandCn}`)
      ),
      h(
        'div',
        { className: 'chrom-topbar-right' },
        themeToggleBtn,
        h('button', { type: 'button', className: 'apple-pill-solid sm', onClick: () => navigateBuy(p.id) }, '购买')
      )
    );

    // 首屏顶部大标题（扇形态显示，向下滚动时柔和收起）
    const heroHeadEl = h(
      'div',
      { className: 'chrom-hero-head', id: 'chromHeroHead' },
      h(
        'div',
        null,
        h('div', { className: 'chrom-hero-eyebrow' }, h('i', null), `${p.brand} · 专柜参考价 ${formatRmb(p.retailPrice || 680)} · 双规格限时 ${formatRmb(p.priceMedium)}`),
        h('h1', { className: 'chrom-hero-h1' }, `${p.brandCn} ${p.name}`, h('span', null, getAppleHeroHeadline(p)))
      ),
      h(
        'div',
        { className: 'chrom-hero-aside' },
        h('div', { className: 'chrom-palette-dots' }, palette.dots.map((clr) => h('span', { style: { background: clr } }))),
        h('strong', null, cleanSentence(p.tagline || p.subhead)),
        h('small', null, `${p.origin || 'FRANCE'} · ${p.concentration || catMeta.label}`)
      )
    );

    // 向下滚动展开后的左侧深度介绍栏
    let activeIdx = 0; // 当前处于最前台阶（slot 5）的卡片索引
    let isCycling = false;
    let morphProgress = 0;

    const stairEyebrowEl = h('div', { className: 'chrom-stair-eyebrow', id: 'chromStairEyebrow' }, deckCards[0].eyebrow);
    const stairTitleEl = h('h2', { className: 'chrom-stair-title', id: 'chromStairTitle' }, deckCards[0].titleLead, deckCards[0].titleAccent ? h('em', null, ` ${deckCards[0].titleAccent}`) : null);
    const stairBodyEl = h('p', { className: 'chrom-stair-body', id: 'chromStairBody' }, deckCards[0].body);
    const stairCopyWrap = h('div', { className: 'chrom-stair-copy', id: 'chromStairCopy' }, stairEyebrowEl, stairTitleEl, stairBodyEl);

    const stairLeftEl = h(
      'div',
      { className: 'chrom-stair-left', id: 'chromStairLeft' },
      stairCopyWrap,
      h(
        'div',
        { className: 'chrom-stair-actions' },
        h('button', { type: 'button', className: 'chrom-btn-primary', onClick: () => navigateBuy(p.id) }, `立即购买 ${formatRmb(p.priceMedium)}`),
        h('button', { type: 'button', className: 'chrom-btn-secondary', onClick: () => document.getElementById('prodArchSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }, isPerfume ? '香调与曲线 ↓' : '配方与曲线 ↓')
      ),
      h(
        'div',
        { className: 'chrom-stair-stats' },
        h('div', null, h('div', { className: 'chrom-stat-val' }, formatRmb(p.priceMedium)), h('div', { className: 'chrom-stat-lbl' }, '中/大杯统一价')),
        h('div', null, h('div', { className: 'chrom-stat-val' }, formatRmb(p.retailPrice || 680)), h('div', { className: 'chrom-stat-lbl' }, '专柜官方参考价')),
        h('div', null, h('div', { className: 'chrom-stat-val' }, `${p.longevity || 92}%`), h('div', { className: 'chrom-stat-lbl' }, isPerfume ? '留香持久指数' : '专柜修护口碑'))
      )
    );

    // 6 张真实 DOM 卡片（首屏扇形 → 滚动连续插值变形为右斜向台阶）
    const activeCapTitle = h('strong', { id: 'chromCapTitle' }, deckCards[0].captionTitle);
    const activeCapSub = h('span', { id: 'chromCapSub' }, deckCards[0].captionSub);
    const activeCapWrap = h('div', { className: 'chrom-active-caption', id: 'chromActiveCaption' }, activeCapTitle, activeCapSub);

    const cardEls = deckCards.map((c, ci) =>
      h(
        'article',
        {
          className: `chrom-fan-card ${c.light ? 'light-card' : ''}`,
          dataset: { cardIdx: String(ci) },
          style: { background: c.bg },
          onClick: () => {
            if (morphProgress < 0.72) {
              // 首屏扇形点击某张卡片 -> 直接定位该卡片并平滑滚动展开成斜向台阶！
              activeIdx = ci;
              updateStairText(ci);
              scrollToStaircase();
            } else if (ci !== activeIdx) {
              rotateToCard(ci);
            } else {
              cycleStaircase(1);
            }
          }
        },
        h('div', { className: 'chrom-card-head' }, h('span', null, c.num), h('span', { className: 'chrom-card-pill' }, c.tag)),
        h('div', { className: 'chrom-card-art' }, c.renderArt()),
        h('div', { className: 'chrom-card-foot' }, h('span', null, p.brand), h('span', null, `${ci + 1}/6`))
      )
    );

    // 签名级 ⌃ / ⌄ 圆形切换按钮（位于最前台阶卡右上缘，1:1 frame_016 / frame_018）
    const stairControlsEl = h(
      'div',
      { className: 'chrom-stair-controls', id: 'chromStairControls' },
      h('button', { type: 'button', className: 'chrom-step-btn', id: 'chromPrevBtn', 'aria-label': '上一张作品卡', onClick: () => cycleStaircase(-1) }, '⌃'),
      h('button', { type: 'button', className: 'chrom-step-btn', id: 'chromNextBtn', 'aria-label': '下一张作品卡', onClick: () => cycleStaircase(1) }, '⌄')
    );

    // 首屏底部操作栏（扇形态显示）
    const heroFootEl = h(
      'div',
      { className: 'chrom-hero-foot', id: 'chromHeroFoot' },
      h('p', { className: 'chrom-hero-subcopy' }, p.subhead || p.description),
      h(
        'div',
        { className: 'chrom-cta-row' },
        h('button', { type: 'button', className: 'chrom-btn-primary', onClick: () => navigateBuy(p.id) }, `立即购买 ${formatRmb(p.priceMedium)} →`),
        h('button', { type: 'button', className: 'chrom-btn-secondary', id: 'chromExpandBtn', onClick: scrollToStaircase }, '展开台阶卡片 ↓')
      )
    );

    const scrollTrackEl = h(
      'section',
      { className: 'chrom-scroll-track', id: 'chromScrollTrack' },
      h(
        'div',
        { className: 'chrom-sticky-stage', id: 'chromStickyStage' },
        topBar,
        heroHeadEl,
        stairLeftEl,
        h('div', { className: 'chrom-cards-canvas', id: 'chromCardsCanvas' }, cardEls),
        stairControlsEl,
        activeCapWrap,
        heroFootEl
      )
    );

    // 精确计算每张卡片在当前滚动进度 prog ∈ [0, 1] 与 activeIdx 下的空间姿态
    function computeCardPose(cardIdx, prog, isDesktopNarrow) {
      // slot = 5 表示当前焦点卡片（扇形居中偏右；台阶最前方右下角）
      const n = deckCards.length;
      const slot = (cardIdx - activeIdx - 1 + n * 2) % n; // 当 cardIdx === activeIdx 时 slot === 5！
      const fanCenter = slot - 2.5; // -2.5 .. +2.5
      const spreadX = isDesktopNarrow ? 104 : 136;
      const fanX = fanCenter * spreadX;
      const fanY = 18 + fanCenter * fanCenter * 9.5;
      const fanRot = fanCenter * 6.5;
      const fanScale = 1 - Math.abs(fanCenter) * 0.026;

      const stairStepX = isDesktopNarrow ? 54 : 74;
      const stairBaseX = isDesktopNarrow ? -20 : 12;
      const stairX = stairBaseX + slot * stairStepX;
      const stairY = -114 + slot * 42;
      const stairRot = 0;
      const stairScale = 0.88 + (slot / 5) * 0.14;

      // 三段式平滑缓动曲线 (smoothstep) 让滚动展开拥有自然起手与收束感
      const e = prog * prog * (3 - 2 * prog);
      const x = fanX + (stairX - fanX) * e;
      const y = fanY + (stairY - fanY) * e;
      const rot = fanRot + (stairRot - fanRot) * e;
      const scale = fanScale + (stairScale - fanScale) * e;
      // 扇形时中间靠前；台阶时按 slot 从左上(10)递增至最前右下(15)
      const z = prog < 0.3 ? (20 - Math.round(Math.abs(fanCenter) * 2)) : (10 + slot);
      return { x, y, rot, scale, z, slot };
    }

    function applyCardLayout(prog, cyclingMode = false) {
      const narrow = window.innerWidth < 1120;
      cardEls.forEach((el, ci) => {
        const pose = computeCardPose(ci, prog, narrow);
        el.classList.toggle('is-cycling', cyclingMode);
        if (cyclingMode) {
          el.style.setProperty('--cycle-delay', `${pose.slot * 26}ms`);
        } else {
          el.style.removeProperty('--cycle-delay');
        }
        el.style.zIndex = String(pose.z);
        el.style.transform = `translate3d(${pose.x.toFixed(1)}px, ${pose.y.toFixed(1)}px, 0) rotate(${pose.rot.toFixed(2)}deg) scale(${pose.scale.toFixed(4)})`;
      });
    }

    function updateStairText(targetIdx) {
      const c = deckCards[targetIdx] || deckCards[0];
      stairCopyWrap.classList.add('swapping-out');
      const t = setTimeout(() => {
        stairEyebrowEl.textContent = c.eyebrow;
        mount(stairTitleEl, c.titleLead, c.titleAccent ? h('em', null, ` ${c.titleAccent}`) : null);
        stairBodyEl.textContent = c.body;
        activeCapTitle.textContent = c.captionTitle;
        activeCapSub.textContent = c.captionSub;
        stairCopyWrap.classList.remove('swapping-out');
        stairCopyWrap.classList.add('swapping-in');
        void stairCopyWrap.offsetWidth;
        requestAnimationFrame(() => stairCopyWrap.classList.remove('swapping-in'));
      }, 150);
      runtime.chromaticTimers.push(t);
    }

    function cycleStaircase(delta) {
      if (isCycling) return;
      isCycling = true;
      const n = deckCards.length;
      const nextIdx = (activeIdx + delta + n) % n;
      const frontEl = cardEls[activeIdx];
      const narrow = window.innerWidth < 1120;
      const frontPose = computeCardPose(activeIdx, morphProgress, narrow);

      // Phase 1：起手蓄势（最前卡片轻提 12px，165ms）
      frontEl.classList.add('phase-lift');
      frontEl.style.transform = `translate3d(${(frontPose.x - 10).toFixed(1)}px, ${(frontPose.y - 14).toFixed(1)}px, 0) rotate(-1.8deg) scale(${(frontPose.scale * 1.035).toFixed(4)})`;

      const t1 = setTimeout(() => {
        // Phase 2：正在进行中（全员沿斜向台阶错峰滑移换位 + 文案联动更新）
        frontEl.classList.remove('phase-lift');
        activeIdx = nextIdx;
        applyCardLayout(morphProgress, true);
        updateStairText(activeIdx);
      }, 165);

      const t2 = setTimeout(() => {
        // Phase 3：结尾阻尼收束完成
        cardEls.forEach((el) => el.classList.remove('is-cycling'));
        isCycling = false;
      }, 760);

      runtime.chromaticTimers.push(t1, t2);
    }

    function rotateToCard(targetIdx) {
      if (isCycling || targetIdx === activeIdx) return;
      isCycling = true;
      activeIdx = targetIdx;
      applyCardLayout(morphProgress, true);
      updateStairText(activeIdx);
      const t = setTimeout(() => {
        cardEls.forEach((el) => el.classList.remove('is-cycling'));
        isCycling = false;
      }, 680);
      runtime.chromaticTimers.push(t);
    }

    function scrollToStaircase() {
      const trackRect = scrollTrackEl.getBoundingClientRect();
      const trackTop = (window.scrollY || 0) + trackRect.top;
      const stageH = document.getElementById('chromStickyStage')?.offsetHeight || 720;
      const targetY = Math.max(0, trackTop + scrollTrackEl.offsetHeight - stageH - 24);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }

    function updateChromaticMorph(scrollY) {
      const trackTop = scrollTrackEl.offsetTop;
      const stageH = document.getElementById('chromStickyStage')?.offsetHeight || 720;
      const travel = Math.max(260, scrollTrackEl.offsetHeight - stageH);
      const prog = Math.max(0, Math.min(1, (scrollY - trackTop) / travel));
      morphProgress = prog;

      // 首屏大标题与底部按钮平滑退场
      const heroAlpha = Math.max(0, 1 - prog * 2.35);
      heroHeadEl.style.opacity = heroAlpha.toFixed(3);
      heroHeadEl.style.transform = `translate3d(0, ${(-prog * 44).toFixed(1)}px, 0)`;
      heroHeadEl.style.pointerEvents = heroAlpha > 0.12 ? 'auto' : 'none';

      const footAlpha = Math.max(0, 1 - prog * 2.6);
      heroFootEl.style.opacity = footAlpha.toFixed(3);
      heroFootEl.style.transform = `translate3d(0, ${(prog * 28).toFixed(1)}px, 0)`;
      heroFootEl.style.pointerEvents = footAlpha > 0.12 ? 'auto' : 'none';

      // 左侧深度介绍栏平滑入场
      const leftAlpha = Math.max(0, Math.min(1, (prog - 0.42) / 0.48));
      const leftShift = (1 - leftAlpha) * 28;
      stairLeftEl.style.opacity = leftAlpha.toFixed(3);
      stairLeftEl.style.transform = `translate3d(0, calc(-50% + ${leftShift.toFixed(1)}px), 0)`;
      stairLeftEl.classList.toggle('interactive', leftAlpha > 0.55);

      // 右侧 ⌃ / ⌄ 按钮与实时作品名称出现
      const showControls = prog > 0.72;
      stairControlsEl.classList.toggle('visible', showControls);
      activeCapWrap.classList.toggle('visible', showControls);

      if (!isCycling) {
        applyCardLayout(prog, false);
      }
    }

    runtime.chromaticMorphUpdater = updateChromaticMorph;

    // ==================== 模块 2: Apple 建筑级同心圆香调/配方结构 + Cohort 平滑交互曲线 ====================
    const archMeta = story?.arch || {
      eyebrow: isPerfume ? 'OLFACTIVE ARCHITECTURE' : 'FORMULA ARCHITECTURE',
      sectionTitle: isPerfume ? '三层香调架构，随时间缓缓绽放。' : '核心配方结构，细品专柜级质感。',
      panelTitle: isPerfume ? '立体香调共振与留香演变曲线' : '核心成分层次与全天效能曲线',
      curveTitle: isPerfume ? '扩香强度与留香演变曲线' : '全天稳态表现曲线',
      curveUnit: isPerfume ? '留香势能' : '效能指数',
      hours: ['0h', '0.5h', '2h', '4h', '7h', '10h']
    };
    const layers = story?.layers || [
      { tab: '前调初遇', badge: '0 – 15 分钟', headline: p.topNotes, chips: [p.topNotes], narrative: p.description, metrics: [{ label: '明亮度', val: '92%', pct: 0.92 }, { label: '扩香力', val: '1.8m', pct: 0.86 }, { label: '辨识度', val: '94%', pct: 0.94 }] },
      { tab: '中调核心', badge: '15 分钟 – 4 小时', headline: p.heartNotes, chips: [p.heartNotes], narrative: p.description, metrics: [{ label: '层次度', val: '95%', pct: 0.95 }, { label: '融合度', val: '93%', pct: 0.93 }, { label: '浓度', val: p.concentration || 'EDP', pct: 0.91 }] },
      { tab: '后调余韵', badge: '4 – 10+ 小时', headline: p.baseNotes, chips: [p.baseNotes], narrative: p.description, metrics: [{ label: '留香', val: '8–10h', pct: 0.94 }, { label: '沉稳度', val: '92%', pct: 0.92 }, { label: '口碑', val: '98%', pct: 0.98 }] }
    ];
    const curvePts = story?.curvePoints || [88, 94, 92, 86, 78, 68];
    const curveHours = archMeta.hours || ['0h', '0.5h', '2h', '4h', '7h', '10h'];

    const ringRadii = [142, 102, 62];
    const ringPulseEl = svgEl('circle', { cx: '170', cy: '170', r: String(ringRadii[0]), class: 'apple-ring-pulse', id: 'appleRingPulse' });
    const ringOrbitEls = ringRadii.map((r, ri) => {
      const c = svgEl('circle', {
        cx: '170',
        cy: '170',
        r: String(r),
        class: `apple-ring-orbit ${ri === 0 ? 'active' : ''}`,
        'data-ring-idx': String(ri)
      });
      c.addEventListener('click', () => selectArchLayer(ri));
      return c;
    });
    const ringSvg = svgEl('svg', { viewBox: '0 0 340 340', class: 'apple-arch-rings', 'aria-label': '三层架构交互圆环' }, [
      svgEl('defs', {}, [
        svgEl('radialGradient', { id: `auraCoreGrad-${p.id}`, cx: '50%', cy: '50%', r: '50%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': accent, 'stop-opacity': '0.24' }),
          svgEl('stop', { offset: '100%', 'stop-color': accent, 'stop-opacity': '0' })
        ])
      ]),
      svgEl('circle', { cx: '170', cy: '170', r: '150', fill: `url(#auraCoreGrad-${p.id})`, 'pointer-events': 'none' }),
      ringOrbitEls[0],
      ringOrbitEls[1],
      ringOrbitEls[2],
      ringPulseEl
    ]);

    const ringCenterTabEl = h('div', { className: 'apple-rings-center-tab', id: 'appleRingCenterTab' }, layers[0].tab);
    const ringCenterBadgeEl = h('div', { className: 'apple-rings-center-badge', id: 'appleRingCenterBadge' }, layers[0].badge);
    const noteChipsWrap = h('div', { className: 'apple-note-chips', id: 'appleNoteChips' });

    function renderChipsForLayer(layerIdx) {
      const chips = layers[layerIdx]?.chips || [];
      mount(
        noteChipsWrap,
        chips.map((txt, ci) =>
          h('span', { className: 'apple-note-chip', style: { '--ci': String(ci) } }, h('i', null), txt)
        )
      );
    }
    renderChipsForLayer(0);

    const svgW = 500;
    const svgH = 148;
    const padX = 28;
    const padTop = 18;
    const padBot = 30;
    const plotW = svgW - padX * 2;
    const plotH = svgH - padTop - padBot;

    const coords = curvePts.map((val, idx) => {
      const x = padX + (plotW * idx) / Math.max(1, curvePts.length - 1);
      const norm = Math.max(0.15, Math.min(1, (val - 25) / 75));
      const y = padTop + plotH * (1 - norm);
      return { x, y, val, hour: curveHours[idx] || `${idx}` };
    });

    const lineD = buildSmoothSvgPath(coords);
    const areaD = `${lineD} L ${coords[coords.length - 1].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

    const curveGradId = `curveAreaGrad-${p.id}`;
    const curveBandRanges = [
      { x: coords[0].x - 10, w: coords[1].x - coords[0].x + 24 },
      { x: coords[1].x, w: coords[3].x - coords[1].x },
      { x: coords[3].x, w: coords[5].x - coords[3].x + 10 }
    ];
    const curveBandEl = svgEl('rect', {
      x: String(curveBandRanges[0].x.toFixed(1)),
      y: String(padTop - 4),
      width: String(curveBandRanges[0].w.toFixed(1)),
      height: String(plotH + 6),
      rx: '10',
      class: 'apple-curve-band'
    });
    const curveCursorLine = svgEl('line', {
      x1: '0',
      y1: String(padTop - 4),
      x2: '0',
      y2: String(padTop + plotH),
      class: 'apple-curve-cursor-line',
      style: `transform: translateX(${coords[0].x.toFixed(1)}px)`
    });
    const curveReadoutEl = h('span', { className: 'apple-curve-readout', id: 'appleCurveReadout' }, `${coords[0].hour} · ${archMeta.curveUnit} ${coords[0].val}%`);

    const nodeCircles = [];
    const xLabelEls = [];
    const nodeGroups = coords.map((pt, idx) => {
      const dot = svgEl('circle', {
        cx: String(pt.x.toFixed(1)),
        cy: String(pt.y.toFixed(1)),
        r: idx === 0 ? '5.5' : '3.5',
        fill: idx === 0 ? '#ffffff' : accent,
        stroke: accent,
        'stroke-width': idx === 0 ? '2.5' : '1.5',
        class: 'apple-curve-node'
      });
      const hit = svgEl('circle', {
        cx: String(pt.x.toFixed(1)),
        cy: String(pt.y.toFixed(1)),
        r: '18',
        class: 'apple-curve-node-hit'
      });
      const lbl = svgEl('text', {
        x: String(pt.x.toFixed(1)),
        y: String(svgH - 6),
        class: `apple-curve-xlabel ${idx === 0 ? 'active' : ''}`
      });
      lbl.textContent = pt.hour;
      const onSelectPt = () => highlightCurvePoint(idx);
      hit.addEventListener('mouseenter', onSelectPt);
      hit.addEventListener('click', onSelectPt);
      dot.addEventListener('click', onSelectPt);
      nodeCircles.push(dot);
      xLabelEls.push(lbl);
      return svgEl('g', {}, [dot, hit, lbl]);
    });

    function highlightCurvePoint(ptIdx) {
      const pt = coords[ptIdx] || coords[0];
      curveCursorLine.style.transform = `translateX(${pt.x.toFixed(1)}px)`;
      curveReadoutEl.textContent = `${pt.hour} · ${archMeta.curveUnit} ${pt.val}%`;
      nodeCircles.forEach((c, ci) => {
        const on = ci === ptIdx;
        c.setAttribute('r', on ? '6' : '3.5');
        c.setAttribute('fill', on ? '#ffffff' : accent);
        c.setAttribute('stroke-width', on ? '2.5' : '1.5');
      });
      xLabelEls.forEach((l, li) => l.classList.toggle('active', li === ptIdx));
    }

    const curveSvg = svgEl('svg', { viewBox: `0 0 ${svgW} ${svgH}`, class: 'apple-curve-svg', 'aria-label': archMeta.curveTitle }, [
      svgEl('defs', {}, [
        svgEl('linearGradient', { id: curveGradId, x1: '0', y1: '0', x2: '0', y2: '1' }, [
          svgEl('stop', { offset: '0%', 'stop-color': accent, 'stop-opacity': '0.32' }),
          svgEl('stop', { offset: '100%', 'stop-color': accent, 'stop-opacity': '0.01' })
        ])
      ]),
      svgEl('line', { x1: String(padX), y1: String(padTop), x2: String(svgW - padX), y2: String(padTop), stroke: 'currentColor', 'stroke-opacity': '0.08', 'stroke-dasharray': '3 4' }),
      svgEl('line', { x1: String(padX), y1: String(padTop + plotH * 0.5), x2: String(svgW - padX), y2: String(padTop + plotH * 0.5), stroke: 'currentColor', 'stroke-opacity': '0.08', 'stroke-dasharray': '3 4' }),
      svgEl('line', { x1: String(padX), y1: String(padTop + plotH), x2: String(svgW - padX), y2: String(padTop + plotH), stroke: 'currentColor', 'stroke-opacity': '0.14' }),
      curveBandEl,
      svgEl('path', { d: areaD, fill: `url(#${curveGradId})` }),
      svgEl('path', { d: lineD, fill: 'none', stroke: accent, 'stroke-width': '2.6', 'stroke-linecap': 'round' }),
      curveCursorLine,
      ...nodeGroups
    ]);

    const segThumb = h('div', { className: 'apple-seg-thumb', id: 'prodSegThumb' });
    const segTitleEl = h('div', { className: 'apple-sensory-copy-title', id: 'prodSegTitle' }, layers[0].headline);
    const segDescEl = h('p', { className: 'apple-sensory-copy-text', id: 'prodSegDesc' }, layers[0].narrative);
    const segCopyWrap = h('div', { className: 'apple-sensory-copy-wrap', id: 'prodSegCopyWrap' }, segTitleEl, segDescEl);

    const meterNodes = layers[0].metrics.map((m, mi) => {
      const labelEl = h('span', { id: `prodMeterLabel${mi}` }, m.label);
      const valEl = h('strong', { id: `prodMeterVal${mi}` }, m.val);
      const fillEl = h('div', { className: 'apple-meter-fill', id: `prodMeterFill${mi}`, style: { transform: `scaleX(${m.pct})` } });
      return h('div', { className: 'apple-meter-row' }, h('div', { className: 'apple-meter-meta' }, labelEl, valEl), h('div', { className: 'apple-meter-track' }, fillEl));
    });

    function selectArchLayer(idx) {
      const L = layers[idx] || layers[0];
      segThumb.style.transform = `translate3d(${idx * 100}%, 0, 0)`;
      document.querySelectorAll('#prodSegControl .apple-seg-btn').forEach((b, bi) => {
        b.classList.toggle('active', bi === idx);
        b.setAttribute('aria-selected', bi === idx ? 'true' : 'false');
      });

      ringOrbitEls.forEach((orb, oi) => orb.classList.toggle('active', oi === idx));
      ringPulseEl.setAttribute('r', String(ringRadii[idx] || 142));
      ringPulseEl.classList.remove('pulsing');
      void ringPulseEl.getBoundingClientRect();
      ringPulseEl.classList.add('pulsing');

      ringCenterTabEl.textContent = L.tab;
      ringCenterBadgeEl.textContent = L.badge;
      renderChipsForLayer(idx);

      const band = curveBandRanges[idx] || curveBandRanges[0];
      curveBandEl.setAttribute('x', String(band.x.toFixed(1)));
      curveBandEl.setAttribute('width', String(band.w.toFixed(1)));
      highlightCurvePoint(idx === 0 ? 0 : idx === 1 ? 2 : 4);

      segCopyWrap.classList.add('switching');
      setTimeout(() => {
        segTitleEl.textContent = L.headline;
        segDescEl.textContent = L.narrative;
        segCopyWrap.classList.remove('switching');
      }, 150);

      L.metrics.forEach((m, mi) => {
        const lEl = document.getElementById(`prodMeterLabel${mi}`);
        const vEl = document.getElementById(`prodMeterVal${mi}`);
        const fEl = document.getElementById(`prodMeterFill${mi}`);
        if (lEl) lEl.textContent = m.label;
        if (vEl) vEl.textContent = m.val;
        if (fEl) fEl.style.transform = `scaleX(${m.pct})`;
      });
    }

    const archPanel = h(
      'div',
      { className: 'apple-arch-panel' },
      h(
        'div',
        { className: 'apple-sensory-top' },
        h(
          'div',
          null,
          h('div', { className: 'prod-chromatic-eyebrow', style: { marginBottom: '4px' } }, archMeta.eyebrow),
          h('div', { style: { fontSize: '20px', fontWeight: '600', color: 'var(--pd-ink)' } }, archMeta.panelTitle)
        ),
        h(
          'div',
          { className: 'apple-seg-control', id: 'prodSegControl', role: 'tablist', 'aria-label': '三层结构维度切换' },
          segThumb,
          layers.map((L, idx) =>
            h(
              'button',
              {
                type: 'button',
                role: 'tab',
                'aria-selected': idx === 0 ? 'true' : 'false',
                className: `apple-seg-btn ${idx === 0 ? 'active' : ''}`,
                onClick: () => selectArchLayer(idx)
              },
              L.tab
            )
          )
        )
      ),
      h(
        'div',
        { className: 'apple-arch-stage' },
        h(
          'div',
          { className: 'apple-rings-col' },
          h(
            'div',
            { className: 'apple-rings-svg-wrap' },
            ringSvg,
            h('div', { className: 'apple-rings-center-readout' }, ringCenterTabEl, ringCenterBadgeEl)
          ),
          noteChipsWrap
        ),
        h(
          'div',
          { className: 'apple-arch-detail-col' },
          segCopyWrap,
          h(
            'div',
            { className: 'apple-curve-card' },
            h('div', { className: 'apple-curve-head' }, h('span', { className: 'apple-curve-title' }, archMeta.curveTitle), curveReadoutEl),
            curveSvg
          ),
          h('div', { className: 'apple-meter-stack' }, meterNodes)
        )
      )
    );

    const specsSection = h(
      'section',
      { className: 'prod-specs-dark-section', id: 'prodArchSection' },
      h(
        'div',
        { className: 'prod-specs-dark-inner' },
        h('div', { className: 'prod-chromatic-eyebrow' }, archMeta.eyebrow),
        h('h2', { className: 'prod-highlights-h2', 'data-wipe': true }, archMeta.sectionTitle),
        h('p', { style: { color: 'var(--pd-muted)', fontSize: '17px', marginTop: '12px', maxWidth: '720px', lineHeight: '1.62' } }, p.description),
        archPanel
      )
    );

    // ==================== 模块 3: 中杯 ↔ 大杯 官方双规格瓶型实拍对比滑块 + 立即购买 ====================
    const medImgSrc = getSpecImage(p, 'medium');
    const lrgImgSrc = getSpecImage(p, 'large');
    const compareStageEl = h(
      'div',
      { className: 'spec-compare-stage', id: 'specCompareStage', style: { '--split': '50%', '--med-x': '25%', '--lrg-x': '75%' } },
      h(
        'div',
        { className: `spec-compare-layer layer-medium ${distinctPair ? '' : 'scaled-fallback'}` },
        h('span', { className: 'spec-corner-pill left' }, `${p.specMediumLabel}${distinctPair ? ' · 官拍实瓶' : ''}`),
        h('div', { className: 'spec-bottle-slot' }, h('img', { src: medImgSrc, alt: `${p.brandCn} ${p.name} ${p.specMediumLabel}`, decoding: 'async' }))
      ),
      h(
        'div',
        { className: `spec-compare-layer layer-large ${distinctPair ? '' : 'scaled-fallback'}` },
        h('span', { className: 'spec-corner-pill right' }, `${p.specLargeLabel}${distinctPair ? ' · 官拍实瓶' : ''}`),
        h('div', { className: 'spec-bottle-slot' }, h('img', { src: lrgImgSrc, alt: `${p.brandCn} ${p.name} ${p.specLargeLabel}`, decoding: 'async' }))
      ),
      h(
        'div',
        { className: 'spec-compare-divider' },
        h('div', { className: 'spec-compare-handle', 'aria-hidden': 'true' }, '⇄')
      )
    );

    const presetButtons = [
      { label: '中杯视角', pct: 84 },
      { label: '50:50 同框对比', pct: 50 },
      { label: '大杯视角', pct: 16 }
    ].map((item, pi) =>
      h(
        'button',
        {
          type: 'button',
          className: `spec-preset-btn ${pi === 1 ? 'active' : ''}`,
          onClick: () => setCompareSplit(item.pct, true)
        },
        item.label
      )
    );

    function setCompareSplit(pct, animated = false) {
      const clamped = Math.max(10, Math.min(90, pct));
      compareStageEl.classList.toggle('smooth-glide', animated);
      compareStageEl.style.setProperty('--split', `${clamped.toFixed(1)}%`);
      compareStageEl.style.setProperty('--med-x', `${(clamped * 0.5).toFixed(1)}%`);
      compareStageEl.style.setProperty('--lrg-x', `${(50 + clamped * 0.5).toFixed(1)}%`);
      presetButtons.forEach((btn, bi) => {
        const match = (bi === 0 && clamped >= 68) || (bi === 1 && clamped > 32 && clamped < 68) || (bi === 2 && clamped <= 32);
        btn.classList.toggle('active', match);
      });
    }

    let draggingSplit = false;
    const updateFromPointer = (clientX) => {
      const rect = compareStageEl.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setCompareSplit(pct, false);
    };
    compareStageEl.addEventListener('pointerdown', (ev) => {
      draggingSplit = true;
      compareStageEl.setPointerCapture?.(ev.pointerId);
      updateFromPointer(ev.clientX);
    });
    compareStageEl.addEventListener('pointermove', (ev) => {
      if (!draggingSplit) return;
      updateFromPointer(ev.clientX);
    });
    compareStageEl.addEventListener('pointerup', (ev) => {
      draggingSplit = false;
      compareStageEl.releasePointerCapture?.(ev.pointerId);
    });
    compareStageEl.addEventListener('pointercancel', () => { draggingSplit = false; });

    const specCompareSection = h(
      'section',
      { className: 'prod-spec-compare-section', id: 'prodSpecCompareSection' },
      h(
        'div',
        { className: 'prod-spec-compare-inner' },
        h(
          'div',
          { className: 'spec-compare-head' },
          h(
            'div',
            null,
            h('div', { className: 'prod-chromatic-eyebrow' }, distinctPair ? 'DUAL PACKSHOT · 官方中大杯实瓶对照' : 'SIZE COMPARISON · 双规格比例对照'),
            h('h2', { className: 'prod-highlights-h2', 'data-wipe': true }, '中杯与大杯，一眼见分晓。')
          ),
          h('div', { className: 'spec-preset-pills' }, presetButtons)
        ),
        compareStageEl,
        h(
          'div',
          { className: 'spec-compare-cards' },
          h(
            'div',
            { className: 'spec-compare-card' },
            h('div', null, h('h4', null, p.specMediumLabel), h('p', null, story?.specNoteMedium || '紧凑便携瓶身，适合日常随身与精致初体验。')),
            h('button', { type: 'button', className: 'prod-pill-dark-outline', onClick: () => navigateBuy(p.id, 'medium') }, `选购中杯 ${formatRmb(p.priceMedium)}`)
          ),
          h(
            'div',
            { className: 'spec-compare-card' },
            h('div', null, h('h4', null, p.specLargeLabel), h('p', null, story?.specNoteLarge || '旗舰典藏大容量瓶身，居家陈列与长期回购首选。')),
            h('button', { type: 'button', className: 'apple-pill-solid sm', onClick: () => navigateBuy(p.id, 'large') }, `选购大杯 ${formatRmb(p.priceLarge)}`)
          )
        ),
        h(
          'div',
          { className: 'prod-dark-cta-banner' },
          h(
            'div',
            null,
            h('div', { style: { fontSize: '24px', fontWeight: '700', color: 'var(--pd-ink)' } }, `选购 ${p.brandCn} ${p.name}`),
            h('div', { style: { fontSize: '14.5px', color: 'var(--pd-muted)', marginTop: '6px' } }, `${p.specMediumLabel} 与 ${p.specLargeLabel} 统一 ${formatRmb(p.priceMedium)} · 享免费顺丰送货上门`)
          ),
          h(
            'div',
            { style: { display: 'flex', gap: '12px', flexWrap: 'wrap' } },
            h('button', { type: 'button', className: 'prod-pill-dark-outline', style: { padding: '10px 20px', fontSize: '14.5px' }, onClick: () => navigateCategory(p.category) }, `返回${catMeta.label}全系`),
            h('button', { type: 'button', className: 'apple-pill-solid', onClick: () => navigateBuy(p.id) }, '立即购买')
          )
        )
      )
    );

    mount(root, ribbon, scrollTrackEl, specsSection, specCompareSection);

    // 立即应用首屏扇形姿态（p = 0），零闪烁！
    requestAnimationFrame(() => {
      updateChromaticMorph(window.scrollY || 0);
    });
  }

  // ==================== 5. VIEW 4: Apple Store 商店货架页 (1:1 apple.com.cn/shop/buy-iphone) ====================
  function getShopFilteredProducts() {
    const scoped = getProductsByCategory(state.shopCategory);
    const q = state.shopSearch.trim().toLowerCase();
    return scoped.filter((p) => {
      if (state.shopBrand !== 'ALL' && p.brand !== state.shopBrand) return false;
      if (!q) return true;
      return `${p.brand} ${p.brandCn} ${p.name} ${p.enName} ${p.categoryCn} ${p.tagline}`.toLowerCase().includes(q);
    });
  }

  function updateShopAllGridOnly() {
    const grid = document.getElementById('shopAllProductGrid');
    const countEl = document.getElementById('shopAllCount');
    if (!grid) return;
    const filtered = getShopFilteredProducts();
    if (countEl) countEl.textContent = `共 ${filtered.length} 款`;
    if (filtered.length === 0) {
      mount(grid, h('div', { style: { gridColumn: '1/-1', textAlign: 'center', padding: '52px 20px', color: '#6e6e73', background: '#ffffff', borderRadius: '18px' } }, '未找到匹配款式，请尝试切换品牌或品类。'));
      return;
    }

    const cards = filtered.map((p, idx) => {
      const medShort = (p.specMediumLabel || '中杯 · 50ml').replace('中杯 · ', '');
      const lgShort = (p.specLargeLabel || '大杯 · 100ml').replace('大杯 · ', '');
      return h(
        'article',
        { className: 'apple-shop-card', onClick: () => navigateBuy(p.id) },
        h(
          'div',
          { className: 'shop-card-top' },
          h('span', { className: 'shop-card-eyebrow' }, idx < 6 ? '新款' : p.categoryCn),
          h('span', { className: 'shop-card-brand' }, `${p.brand} ${p.brandCn}`)
        ),
        h('h3', { className: 'shop-card-title' }, p.name),
        h(
          'div',
          { className: 'shop-card-photo' },
          h('img', { src: getDisplayImage(p), alt: p.name, loading: 'lazy', decoding: 'async' }),
          h(
            'button',
            {
              type: 'button',
              className: 'shelf-explore-pill',
              onClick: (ev) => {
                ev.stopPropagation();
                navigateProduct(p.id);
              }
            },
            '深入探索'
          )
        ),
        h('div', { className: 'shop-card-specs-line' }, `中杯 ${medShort} / 大杯 ${lgShort}`),
        h(
          'div',
          { className: 'shop-card-footer' },
          h(
            'div',
            null,
            h('span', { className: 'shop-card-price-main' }, formatRmb(p.priceMedium)),
            p.retailPrice ? h('span', { className: 'shop-card-price-retail' }, `专柜 ${formatRmb(p.retailPrice)}`) : null
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'apple-pill-solid sm',
              onClick: (ev) => {
                ev.stopPropagation();
                navigateBuy(p.id);
              }
            },
            '购买'
          )
        )
      );
    });
    mount(grid, cards);
  }

  function renderShopBrandPillsOnly() {
    const container = document.getElementById('shopBrandPills');
    if (!container) return;
    const scoped = getProductsByCategory(state.shopCategory);
    const brandMap = new Map();
    for (const p of scoped) {
      if (!brandMap.has(p.brand)) brandMap.set(p.brand, { brandCn: p.brandCn, count: 0 });
      brandMap.get(p.brand).count += 1;
    }

    const pills = [
      h(
        'button',
        {
          type: 'button',
          className: `brand-pill ${state.shopBrand === 'ALL' ? 'active' : ''}`,
          onClick: () => {
            state.shopBrand = 'ALL';
            renderShopBrandPillsOnly();
            updateShopAllGridOnly();
          }
        },
        `全部品牌 (${scoped.length})`
      )
    ];
    for (const [brand, info] of brandMap.entries()) {
      pills.push(
        h(
          'button',
          {
            type: 'button',
            className: `brand-pill ${state.shopBrand === brand ? 'active' : ''}`,
            onClick: () => {
              state.shopBrand = brand;
              renderShopBrandPillsOnly();
              updateShopAllGridOnly();
            }
          },
          `${info.brandCn} ${brand} (${info.count})`
        )
      );
    }
    mount(container, pills);
  }

  function renderShopView() {
    const root = document.getElementById('viewShop');
    if (!root) return;
    const meta = getCategoryMeta(state.shopCategory);
    const scoped = getProductsByCategory(state.shopCategory);
    const shelfFeatured = scoped.slice(0, 10);

    const headerBanner = h(
      'div',
      { className: 'shop-hero-banner' },
      h(
        'div',
        { className: 'shop-hero-inner' },
        h(
          'h1',
          { className: 'shop-title-lockup' },
          state.shopCategory === 'ALL' ? '商店' : `选购 ${meta.headline}`,
          h('span', null, state.shopCategory === 'ALL' ? '购买心仪大牌的绝佳方式。' : '统一 RMB 200 起。')
        ),
        h(
          'div',
          { className: 'shop-utility-links' },
          h('button', { type: 'button', onClick: () => openOrdersModal('lookup') }, '查询订单与物流 ↗'),
          h('button', { type: 'button', onClick: handleAccountNavClick }, state.buyer ? `${state.buyer.name} · 我的订单 ↗` : '登录买家账户 ↗')
        )
      ),
      h(
        'div',
        { className: 'shop-anchor-bar' },
        h(
          'div',
          { className: 'shop-cat-links' },
          CATEGORY_META.map((cat) =>
            h(
              'button',
              {
                type: 'button',
                className: `shop-cat-link ${state.shopCategory === cat.key ? 'active' : ''}`,
                onClick: () => {
                  state.shopSearch = '';
                  navigateShop(cat.key);
                }
              },
              cat.shortLabel
            )
          )
        )
      )
    );

    // 1:1 Apple Store "全部款式，随你挑。" 横向大白卡货架（深入探索悬停出现，不压挡瓶身标签）
    const shelfSection = h(
      'section',
      { className: 'shop-shelf-wrap' },
      h(
        'div',
        { className: 'shop-shelf-header' },
        h('h2', { className: 'shop-shelf-heading' }, '全部款式，', h('span', null, '随你挑。'))
      ),
      h(
        'div',
        { className: 'shop-horizontal-shelf', id: 'shopHorizontalShelf' },
        shelfFeatured.map((p, idx) => {
          const dots = DOT_PALETTES[idx % DOT_PALETTES.length];
          return h(
            'article',
            { className: 'apple-shelf-card', onClick: () => navigateBuy(p.id) },
            h('div', { className: 'shelf-card-eyebrow' }, idx < 4 ? '新款' : ''),
            h('h3', { className: 'shelf-card-title' }, `${p.brandCn} ${p.name}`),
            h(
              'div',
              { className: 'shelf-card-photo' },
              h('img', { src: getDisplayImage(p), alt: p.name, decoding: 'async' }),
              h(
                'button',
                {
                  type: 'button',
                  className: 'shelf-explore-pill',
                  onClick: (ev) => {
                    ev.stopPropagation();
                    navigateProduct(p.id);
                  }
                },
                '深入探索'
              )
            ),
            h('div', { className: 'shelf-card-dots' }, dots.map((clr) => h('span', { className: 'apple-dot', style: { backgroundColor: clr } }))),
            h(
              'div',
              { className: 'shelf-card-bottom' },
              h('div', { className: 'shelf-card-price' }, `${formatRmb(p.priceMedium)} 起`, p.retailPrice ? h('span', null, `专柜 ${formatRmb(p.retailPrice)}`) : null),
              h(
                'button',
                {
                  type: 'button',
                  className: 'apple-pill-solid sm',
                  onClick: (ev) => {
                    ev.stopPropagation();
                    navigateBuy(p.id);
                  }
                },
                '购买'
              )
            )
          );
        })
      ),
      h(
        'div',
        { className: 'carousel-nav-controls', style: { maxWidth: '1240px' } },
        h('button', { type: 'button', className: 'carousel-circle-btn', 'aria-label': '上一屏', onClick: () => scrollTrackBy('shopHorizontalShelf', -800) }, '‹'),
        h('button', { type: 'button', className: 'carousel-circle-btn', 'aria-label': '下一屏', onClick: () => scrollTrackBy('shopHorizontalShelf', 800) }, '›')
      )
    );

    const allGridSection = h(
      'section',
      { className: 'shop-all-section' },
      h(
        'div',
        { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' } },
        h('h2', { className: 'shop-shelf-heading' }, '按品牌细选，', h('span', null, state.shopSearch ? `搜索“${state.shopSearch}”。` : '全系现货。')),
        h('span', { id: 'shopAllCount', style: { fontSize: '13.5px', color: '#6e6e73' } }, '')
      ),
      h('div', { className: 'brand-pills', id: 'shopBrandPills' }),
      h('div', { className: 'apple-shop-grid', id: 'shopAllProductGrid' })
    );

    mount(root, headerBanner, shelfSection, allGridSection);
    renderShopBrandPillsOnly();
    updateShopAllGridOnly();
  }

  // ==================== 6. VIEW 5: Apple Store 双栏粘性配置页 (1:1 apple.com.cn/shop/buy-iphone/pro) ====================
  function renderBuyView(productId) {
    const root = document.getElementById('viewBuy');
    if (!root) return;
    const p = (productId ? state.products.find((x) => x.id === productId) : null) || state.buyConfig.product || state.products[0];
    if (!p) return;
    state.buyConfig.product = p;

    const story = getProductStory(p);
    const distinctPair = hasDistinctSpecPhotos(p);
    const { spec, quantity, wantsEngraving, engraving, slideIndex, showSpecHelp, openFaq } = state.buyConfig;
    const unitPrice = spec === 'large' ? p.priceLarge : p.priceMedium;
    const total = Number((unitPrice * quantity).toFixed(2));
    const medLabel = getSpecLabel(p, 'medium');
    const lgLabel = getSpecLabel(p, 'large');
    const isPerfume = p.category === 'perfume';
    const catMeta = getCategoryMeta(p.category);
    const noteLabels = isPerfume
      ? ['前调 TOP NOTES', '中调 HEART NOTES', '后调 BASE NOTES']
      : ['核心功效亮点', '专柜质地与妆效', '适用肤质与搭配'];

    const related = getProductsByCategory(p.category).filter((x) => x.id !== p.id).slice(0, 4);

    const gallerySlide = slideIndex === 0
      ? h(
          'div',
          { className: 'buy-gallery-photo-stage', id: 'buyGalleryStage' },
          h('span', { className: 'buy-gallery-spec-pill', id: 'buyGallerySpecPill' }, `${getSpecLabel(p, spec)}${distinctPair ? ' · 官拍实瓶' : ''}`),
          h('img', {
            src: getSpecImage(p, spec),
            alt: `${p.brandCn} ${p.name} ${getSpecLabel(p, spec)}`,
            id: 'buyGalleryImg',
            className: `buy-gallery-img size-${spec} ${distinctPair ? '' : 'fallback-scale'}`,
            decoding: 'async'
          })
        )
      : h(
          'div',
          { className: 'buy-gallery-spec-slide' },
          h('div', { style: { fontSize: '12px', fontWeight: '600', color: '#bf4800', letterSpacing: '0.06em' } }, `${p.brand} · ${p.brandCn} · ${p.origin}`),
          h('div', { style: { fontSize: '22px', fontWeight: '600', color: '#1d1d1f' } }, p.tagline),
          h('div', { className: 'buy-gallery-spec-card' }, h('div', { className: 'buy-gallery-spec-label' }, noteLabels[0]), h('div', { className: 'buy-gallery-spec-val' }, p.topNotes)),
          h('div', { className: 'buy-gallery-spec-card' }, h('div', { className: 'buy-gallery-spec-label' }, noteLabels[1]), h('div', { className: 'buy-gallery-spec-val' }, p.heartNotes)),
          h('div', { className: 'buy-gallery-spec-card' }, h('div', { className: 'buy-gallery-spec-label' }, noteLabels[2]), h('div', { className: 'buy-gallery-spec-val' }, p.baseNotes))
        );

    const leftGallery = h(
      'div',
      { className: 'buy-gallery-sticky' },
      h(
        'div',
        { className: 'buy-gallery-frame' },
        gallerySlide,
        h('button', { type: 'button', className: 'buy-gallery-arrow prev', 'aria-label': '上一视角', onClick: () => setBuySlide(slideIndex === 0 ? 1 : 0) }, '‹'),
        h('button', { type: 'button', className: 'buy-gallery-arrow next', 'aria-label': '下一视角', onClick: () => setBuySlide(slideIndex === 0 ? 1 : 0) }, '›'),
        h(
          'div',
          { className: 'buy-gallery-dots' },
          h('button', { type: 'button', className: `buy-gallery-dot ${slideIndex === 0 ? 'active' : ''}`, 'aria-label': '主图', onClick: () => setBuySlide(0) }),
          h('button', { type: 'button', className: `buy-gallery-dot ${slideIndex === 1 ? 'active' : ''}`, 'aria-label': '参数', onClick: () => setBuySlide(1) })
        )
      ),
      h(
        'div',
        { style: { marginTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12.5px', color: '#6e6e73', padding: '0 4px', gap: '12px' } },
        h('span', { id: 'buySelectedSpecCaption' }, `当前已选：${spec === 'large' ? (story?.specNoteLarge || lgLabel) : (story?.specNoteMedium || medLabel)}`),
        h('button', { type: 'button', className: 'apple-text-cta', style: { fontSize: '12.5px', flexShrink: '0' }, onClick: () => navigateProduct(p.id) }, `深入探索 ${p.name} ›`)
      )
    );

    const rightSteps = h(
      'div',
      { className: 'buy-steps-col' },
      h(
        'div',
        null,
        h('h2', { className: 'buy-step-heading' }, '规格：', h('span', null, '哪一款适合你？')),
        h(
          'div',
          { className: 'buy-option-stack' },
          h(
            'button',
            { type: 'button', id: 'buySpecBtnMedium', className: `buy-selector-card ${spec === 'medium' ? 'selected' : ''}`, onClick: () => setBuySpec('medium') },
            h('div', null, h('div', { className: 'buy-selector-title' }, medLabel), h('div', { className: 'buy-selector-sub' }, story?.specNoteMedium || (isPerfume ? '经典随行装' : '专柜标准正装'))),
            h('div', { className: 'buy-selector-price' }, h('strong', null, formatRmb(p.priceMedium)), p.retailPrice ? h('small', null, `专柜 ${formatRmb(p.retailPrice)}`) : null)
          ),
          h(
            'button',
            { type: 'button', id: 'buySpecBtnLarge', className: `buy-selector-card ${spec === 'large' ? 'selected' : ''}`, onClick: () => setBuySpec('large') },
            h('div', null, h('div', { className: 'buy-selector-title' }, lgLabel), h('div', { className: 'buy-selector-sub' }, story?.specNoteLarge || (isPerfume ? '典藏尊享装' : '大容量尊享装'))),
            h('div', { className: 'buy-selector-price' }, h('strong', null, formatRmb(p.priceLarge)), h('small', null, '免费送货'))
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'buy-helper-callout',
              onClick: () => {
                state.buyConfig.showSpecHelp = !state.buyConfig.showSpecHelp;
                renderBuyView(p.id);
              }
            },
            h('div', null, h('strong', null, '需要协助选择规格？'), h('span', null, '了解中杯与大杯的容量及使用周期区别。')),
            h('span', { className: 'buy-helper-plus' }, showSpecHelp ? '−' : '+')
          ),
          showSpecHelp
            ? h('div', { className: 'buy-helper-body' }, `中杯（${medLabel}）轻巧便携，大杯（${lgLabel}）容量翻倍更耐用；两款规格当前均享统一体验价 ${formatRmb(p.priceMedium)}。`)
            : null
        )
      ),
      h(
        'div',
        null,
        h('h2', { className: 'buy-step-heading' }, '礼盒贺卡：', h('span', null, '添加个性化留言。')),
        h(
          'div',
          { className: 'buy-option-stack' },
          h(
            'button',
            {
              type: 'button',
              className: `buy-selector-card ${!wantsEngraving ? 'selected' : ''}`,
              onClick: () => {
                state.buyConfig.wantsEngraving = false;
                state.buyConfig.engraving = '';
                renderBuyView(p.id);
              }
            },
            h('div', null, h('div', { className: 'buy-selector-title' }, '不添加贺卡留言'), h('div', { className: 'buy-selector-sub' }, '附赠高定原装礼盒')),
            h('div', { className: 'buy-selector-price' }, h('strong', null, '免费'))
          ),
          h(
            'button',
            {
              type: 'button',
              className: `buy-selector-card ${wantsEngraving ? 'selected' : ''}`,
              onClick: () => {
                state.buyConfig.wantsEngraving = true;
                renderBuyView(p.id);
              }
            },
            h('div', null, h('div', { className: 'buy-selector-title' }, '添加定制贺卡留言'), h('div', { className: 'buy-selector-sub' }, '最多 20 字祝福或姓名缩写')),
            h('div', { className: 'buy-selector-price' }, h('strong', null, '免费'))
          ),
          wantsEngraving
            ? h('input', {
                type: 'text',
                className: 'apple-input',
                maxlength: '20',
                placeholder: '输入定制贺卡留言（最多 20 字）',
                value: engraving,
                onInput: (e) => { state.buyConfig.engraving = e.target.value || ''; }
              })
            : null
        )
      ),
      h(
        'div',
        null,
        h('h2', { className: 'buy-step-heading' }, '数量与结账：', h('span', null, '免费送货上门。')),
        h(
          'div',
          { className: 'buy-summary-box' },
          h('div', { className: 'buy-summary-headline' }, `新 ${p.name} 在招手，等你快入手。`),
          h('div', { id: 'buySummarySpecLine', style: { fontSize: '13.5px', color: '#424245' } }, `${p.brandCn} ${p.name} · ${getSpecLabel(p, spec)}`),
          h(
            'div',
            { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0' } },
            h('span', { style: { fontSize: '14px', fontWeight: '500' } }, '数量'),
            h(
              'div',
              { className: 'qty-stepper' },
              h('button', { type: 'button', onClick: () => changeBuyQty(-1) }, '−'),
              h('span', { id: 'buyQtyDisplay' }, String(quantity)),
              h('button', { type: 'button', onClick: () => changeBuyQty(1) }, '+')
            )
          ),
          h(
            'div',
            { style: { borderTop: '1px solid rgba(0,0,0,0.08)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' } },
            h('span', { style: { fontSize: '13.5px', color: '#6e6e73' } }, '总计'),
            h('strong', { className: 'buy-summary-total', id: 'buySubtotalDisplay' }, formatRmb(total))
          ),
          h('button', { type: 'button', className: 'btn-block-blue', onClick: () => addConfiguredToBag(false) }, '添加到购物袋'),
          h('button', { type: 'button', className: 'btn-block-dark', onClick: () => addConfiguredToBag(true) }, '立即结账')
        )
      )
    );

    const inboxSection = h(
      'section',
      { className: 'buy-inbox-section', 'data-reveal': true },
      h('h2', { className: 'cat-section-h2', style: { fontSize: '34px' } }, '包装内容'),
      h(
        'div',
        { className: 'buy-inbox-grid' },
        h('div', { className: 'buy-inbox-item' }, h('img', { id: 'buyInboxImg', src: getSpecImage(p, spec), alt: p.name, style: { height: '130px', objectFit: 'contain', mixBlendMode: 'multiply' }, loading: 'lazy', decoding: 'async' }), h('h4', null, `${p.brandCn} ${p.name}`), h('p', { id: 'buyInboxSpecLabel' }, getSpecLabel(p, spec))),
        h('div', { className: 'buy-inbox-item' }, h('div', { style: { height: '130px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: '600', color: '#1d1d1f' } }, 'AURA 高定礼盒'), h('h4', null, '高定礼盒与防护包装'), h('p', null, '随单免费附赠品牌礼盒与丝带')),
        h('div', { className: 'buy-inbox-item' }, h('div', { style: { height: '130px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: '600', color: '#0071e3' } }, 'AURA 专属贺卡'), h('h4', null, '免费定制贺卡'), h('p', null, '支持个性化留言定制'))
      )
    );

    const faqs = [
      { q: '中杯和大杯有什么区别？', a: `中杯（${medLabel}）适合随身携带与日常试用，大杯（${lgLabel}）容量更大更持久；两款规格当前均享同等体验价 ${formatRmb(p.priceMedium)}。` },
      { q: '付款后如何查看订单号和物流单号？', a: '扫码完成付款并确认后，页面会立即展示您的专属 AP 订单号。您可点击顶栏右上角购物袋图标，在「个人资料 → 订单 / 凭订单号查询物流」中随时查看发货状态与顺丰单号。' },
      { q: '是否支持免费礼盒与送货上门？', a: '是的，所有订单均享免费顺丰送货上门与高定礼盒包装，无额外运费。' }
    ];

    const faqSection = h(
      'section',
      { className: 'buy-faq-section', 'data-reveal': true },
      h('h2', { className: 'cat-section-h2', style: { fontSize: '32px', marginBottom: '20px' } }, '常见问题解答'),
      faqs.map((item, idx) =>
        h(
          'div',
          { className: 'faq-item' },
          h(
            'button',
            {
              type: 'button',
              className: 'faq-trigger',
              onClick: () => {
                state.buyConfig.openFaq = openFaq === idx ? -1 : idx;
                renderBuyView(p.id);
              }
            },
            h('span', null, item.q),
            h('span', { style: { fontSize: '22px', fontWeight: '300', color: '#6e6e73' } }, openFaq === idx ? '−' : '+')
          ),
          openFaq === idx ? h('div', { className: 'faq-answer' }, item.a) : null
        )
      )
    );

    const relatedSection = related.length
      ? h(
          'section',
          { className: 'buy-related-section', 'data-reveal': true },
          h('h2', { className: 'cat-section-h2', style: { fontSize: '34px', textAlign: 'center' } }, `哪款${catMeta.label}适合你？`),
          h(
            'div',
            { className: 'buy-related-grid' },
            related.map((rp, idx) =>
              h(
                'article',
                { className: 'apple-shop-card', style: { background: '#f5f5f7', boxShadow: 'none' }, onClick: () => navigateBuy(rp.id) },
                h('div', { className: 'shop-card-eyebrow' }, idx === 0 ? '热销' : rp.brandCn),
                h('h3', { className: 'shop-card-title', style: { fontSize: '17px', minHeight: '44px' } }, rp.name),
                h('div', { className: 'shop-card-photo', style: { height: '165px' } }, h('img', { src: getDisplayImage(rp), alt: rp.name, style: { mixBlendMode: 'multiply' }, loading: 'lazy', decoding: 'async' })),
                h(
                  'div',
                  { className: 'shop-card-footer' },
                  h('span', { className: 'shop-card-price-main', style: { fontSize: '14.5px' } }, formatRmb(rp.priceMedium)),
                  h('button', { type: 'button', className: 'apple-text-cta', style: { fontSize: '13.5px' } }, '购买 ›')
                )
              )
            )
          )
        )
      : null;

    mount(
      root,
      h(
        'div',
        { className: 'buy-page-shell' },
        h('button', { type: 'button', className: 'buy-back-btn', onClick: () => navigateShop(p.category) }, `‹ 返回选购${catMeta.label}`),
        h(
          'div',
          { className: 'buy-page-header' },
          h('div', { className: 'buy-page-eyebrow' }, '新款'),
          h('h1', { className: 'buy-page-title' }, `购买 ${p.brandCn} ${p.name}`),
          h('p', { className: 'buy-page-subtitle' }, `${formatRmb(unitPrice)} 起（专柜参考价 ${formatRmb(p.retailPrice || 680)}）`),
          h('p', { className: 'buy-page-perk' }, '免费顺丰送货上门，随单附赠高定礼盒包装。')
        ),
        h('div', { className: 'buy-two-col' }, leftGallery, rightSteps),
        inboxSection,
        faqSection,
        relatedSection
      )
    );

    if (slideIndex === 0) {
      requestAnimationFrame(() => {
        const stage = document.getElementById('buyGalleryStage');
        const img = document.getElementById('buyGalleryImg');
        if (!stage || !img) return;
        let rafId = 0;
        stage.onmousemove = (ev) => {
          if (rafId) return;
          rafId = requestAnimationFrame(() => {
            rafId = 0;
            const rect = stage.getBoundingClientRect();
            const nx = ((ev.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((ev.clientY - rect.top) / rect.height - 0.5) * 2;
            const sc = hasDistinctSpecPhotos(p) ? 1 : (state.buyConfig.spec === 'large' ? 1.05 : 0.84);
            img.style.transform = `scale(${sc}) rotateY(${(nx * 8).toFixed(2)}deg) rotateX(${(-ny * 6).toFixed(2)}deg)`;
          });
        };
        stage.onmouseleave = () => {
          img.style.transform = '';
        };
      });
    }
  }

  function setBuySlide(idx) {
    state.buyConfig.slideIndex = idx;
    if (state.buyConfig.product) renderBuyView(state.buyConfig.product.id);
  }

  function setBuySpec(spec) {
    const nextSpec = spec === 'large' ? 'large' : 'medium';
    const p = state.buyConfig.product;
    if (!p) return;
    if (state.buyConfig.spec === nextSpec) return;
    state.buyConfig.spec = nextSpec;

    const story = getProductStory(p);
    const distinctPair = hasDistinctSpecPhotos(p);
    const nextImgUrl = getSpecImage(p, nextSpec);
    const nextLabel = getSpecLabel(p, nextSpec);
    const unit = nextSpec === 'large' ? p.priceLarge : p.priceMedium;
    const total = Number((unit * state.buyConfig.quantity).toFixed(2));

    document.getElementById('buySpecBtnMedium')?.classList.toggle('selected', nextSpec === 'medium');
    document.getElementById('buySpecBtnLarge')?.classList.toggle('selected', nextSpec === 'large');

    const pillEl = document.getElementById('buyGallerySpecPill');
    if (pillEl) pillEl.textContent = `${nextLabel}${distinctPair ? ' · 官拍实瓶' : ''}`;
    const capEl = document.getElementById('buySelectedSpecCaption');
    if (capEl) capEl.textContent = `当前已选：${nextSpec === 'large' ? (story?.specNoteLarge || nextLabel) : (story?.specNoteMedium || nextLabel)}`;
    const sumLine = document.getElementById('buySummarySpecLine');
    if (sumLine) sumLine.textContent = `${p.brandCn} ${p.name} · ${nextLabel}`;
    const subEl = document.getElementById('buySubtotalDisplay');
    if (subEl) subEl.textContent = formatRmb(total);
    const inboxImg = document.getElementById('buyInboxImg');
    if (inboxImg) inboxImg.src = nextImgUrl;
    const inboxLbl = document.getElementById('buyInboxSpecLabel');
    if (inboxLbl) inboxLbl.textContent = nextLabel;

    // 3 段式 Apple Materialize 瓶身跨规格平滑过渡（起手柔焦微缩 → 切换实拍图 → 缓动弹簧锐化落位）
    const img = document.getElementById('buyGalleryImg');
    if (img && state.buyConfig.slideIndex === 0) {
      img.style.transform = '';
      img.classList.add('spec-morph-out');
      setTimeout(() => {
        img.src = nextImgUrl;
        img.alt = `${p.brandCn} ${p.name} ${nextLabel}`;
        img.classList.toggle('size-medium', nextSpec === 'medium');
        img.classList.toggle('size-large', nextSpec === 'large');
        img.classList.toggle('fallback-scale', !distinctPair);
        requestAnimationFrame(() => {
          img.classList.remove('spec-morph-out');
        });
      }, 175);
    } else {
      renderBuyView(p.id);
    }
  }

  function changeBuyQty(delta) {
    state.buyConfig.quantity = Math.max(1, Math.min(99, state.buyConfig.quantity + delta));
    const p = state.buyConfig.product;
    if (!p) return;
    const unit = state.buyConfig.spec === 'large' ? p.priceLarge : p.priceMedium;
    const sub = Number((unit * state.buyConfig.quantity).toFixed(2));
    const qEl = document.getElementById('buyQtyDisplay');
    const sEl = document.getElementById('buySubtotalDisplay');
    if (qEl) qEl.textContent = String(state.buyConfig.quantity);
    if (sEl) sEl.textContent = formatRmb(sub);
  }

  function addConfiguredToBag(goCheckoutNow = false) {
    const { product: p, spec, quantity, wantsEngraving, engraving } = state.buyConfig;
    if (!p) return;
    const cleanEngraving = wantsEngraving ? engraving.trim() : '';
    const existing = state.bag.find(
      (x) => x.productId === p.id && x.spec === spec && (x.engraving || '') === cleanEngraving
    );
    if (existing) existing.quantity += quantity;
    else state.bag.push({ productId: p.id, spec, quantity, engraving: cleanEngraving });
    saveBag();

    if (goCheckoutNow) {
      startCheckout();
    } else {
      showToast(`已将「${p.brandCn} ${p.name}」加入购物袋`);
      toggleBagFlyout();
    }
  }

  // ==================== 7. 买家登录与注册 ====================
  function handleAccountNavClick() {
    if (state.buyer) openOrdersModal('my');
    else openAuthModal('login');
  }

  function openAuthModal(tab = 'login') {
    switchAuthTab(tab);
    document.getElementById('authModalBackdrop').classList.add('open');
  }

  function closeAuthModal() {
    state.pendingCheckoutAfterAuth = false;
    document.getElementById('authModalBackdrop').classList.remove('open');
  }

  function switchAuthTab(tab) {
    const isLogin = tab === 'login';
    document.getElementById('tabLoginBtn').classList.toggle('active', isLogin);
    document.getElementById('tabRegisterBtn').classList.toggle('active', !isLogin);
    document.getElementById('buyerLoginForm').style.display = isLogin ? 'flex' : 'none';
    document.getElementById('buyerRegisterForm').style.display = isLogin ? 'none' : 'flex';
    document.getElementById('authModalHeadline').textContent = isLogin ? '登录账户' : '注册新账户';
    document.getElementById('loginErrorMsg').style.display = 'none';
    document.getElementById('regErrorMsg').style.display = 'none';
  }

  async function submitLogin(e) {
    e.preventDefault();
    const errEl = document.getElementById('loginErrorMsg');
    errEl.style.display = 'none';
    try {
      const account = document.getElementById('loginAccount').value.trim();
      const password = document.getElementById('loginPassword').value;
      const data = await apiFetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ account, password }) });
      state.buyerToken = data.token;
      state.buyer = data.buyer;
      localStorage.setItem('aura_buyer_token', data.token);
      const resumeCheckout = state.pendingCheckoutAfterAuth;
      closeAuthModal();
      showToast(`欢迎回来，${data.buyer.name}`);
      if (resumeCheckout) openCheckoutShippingStep();
    } catch (err) {
      errEl.textContent = err.message;
      errEl.style.display = 'block';
    }
  }

  async function submitRegister(e) {
    e.preventDefault();
    const errEl = document.getElementById('regErrorMsg');
    errEl.style.display = 'none';
    const account = document.getElementById('regAccount').value.trim();
    const name = document.getElementById('regName').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regPasswordConfirm').value;
    if (password !== confirm) {
      errEl.textContent = '两次输入的密码不一致';
      errEl.style.display = 'block';
      return;
    }
    try {
      const data = await apiFetch('/api/auth/register', { method: 'POST', body: JSON.stringify({ account, name, phone: account, password }) });
      state.buyerToken = data.token;
      state.buyer = data.buyer;
      localStorage.setItem('aura_buyer_token', data.token);
      const resumeCheckout = state.pendingCheckoutAfterAuth;
      closeAuthModal();
      showToast(`注册成功，欢迎您 ${data.buyer.name}`);
      if (resumeCheckout) openCheckoutShippingStep();
    } catch (err) {
      errEl.textContent = err.message;
      errEl.style.display = 'block';
    }
  }

  async function logoutBuyer() {
    try { await apiFetch('/api/auth/logout', { method: 'POST' }); } catch (_) {}
    state.buyerToken = '';
    state.buyer = null;
    localStorage.removeItem('aura_buyer_token');
    closeOrdersModal();
    showToast('已退出登录');
  }

  // ==================== 8. 结账、支付宝扫码收款与生成订单号 ====================
  function startCheckout() {
    const { list } = getHydratedBag();
    if (list.length === 0) {
      showToast('购物袋为空，请先选购商品');
      return;
    }
    if (!state.buyer) {
      state.pendingCheckoutAfterAuth = true;
      showToast('请先登录或注册账户');
      openAuthModal('login');
      return;
    }
    openCheckoutShippingStep();
  }

  function openCheckoutShippingStep() {
    const { list, total } = getHydratedBag();
    if (list.length === 0) return;

    state.checkoutDraft.recipientName = state.checkoutDraft.recipientName || state.buyer?.name || '';
    state.checkoutDraft.recipientPhone = state.checkoutDraft.recipientPhone || state.buyer?.phone || '';
    state.checkoutDraft.shippingAddress = state.checkoutDraft.shippingAddress || state.buyer?.defaultAddress || '';

    const summaryBox = h(
      'div',
      { style: { background: '#f5f5f7', borderRadius: '16px', padding: '14px 16px', marginBottom: '18px' } },
      list.map((it) =>
        h(
          'div',
          { style: { display: 'flex', justifyContent: 'space-between', fontSize: '14px', padding: '4px 0' } },
          h('span', null, `${it.product.brandCn} ${it.product.name}（${it.specLabel}）× ${it.quantity}`),
          h('strong', null, formatRmb(it.subtotal))
        )
      ),
      h(
        'div',
        { style: { borderTop: '1px solid rgba(0,0,0,0.08)', marginTop: '8px', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', fontSize: '17px' } },
        h('strong', null, '应付总额'),
        h('strong', { style: { color: '#0071e3' } }, formatRmb(total))
      )
    );

    const form = h(
      'form',
      { style: { display: 'flex', flexDirection: 'column', gap: '14px' }, onSubmit: proceedToQrPayment },
      h(
        'div',
        { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' } },
        h('div', { className: 'apple-input-group' }, h('label', null, '收货人姓名 *'), h('input', { type: 'text', className: 'apple-input', id: 'chkName', value: state.checkoutDraft.recipientName, required: true })),
        h('div', { className: 'apple-input-group' }, h('label', null, '联系手机号码 *'), h('input', { type: 'tel', className: 'apple-input', id: 'chkPhone', value: state.checkoutDraft.recipientPhone, required: true }))
      ),
      h('div', { className: 'apple-input-group' }, h('label', null, '详细收货地址 *'), h('textarea', { className: 'apple-input', id: 'chkAddress', required: true }, state.checkoutDraft.shippingAddress)),
      h('div', { className: 'apple-input-group' }, h('label', null, '订单备注（选填）'), h('input', { type: 'text', className: 'apple-input', id: 'chkNote', value: state.checkoutDraft.buyerNote })),
      h('button', { type: 'submit', className: 'btn-block-blue', style: { marginTop: '6px' } }, `继续：扫码支付（${formatRmb(total)}）`)
    );

    mount(
      document.getElementById('checkoutModalBody'),
      h('div', null, h('h2', { style: { fontSize: '26px', fontWeight: '600', marginBottom: '12px' } }, '填写收货信息'), summaryBox, form)
    );
    document.getElementById('checkoutModalBackdrop').classList.add('open');
  }

  function proceedToQrPayment(e) {
    e.preventDefault();
    state.checkoutDraft.recipientName = document.getElementById('chkName').value.trim();
    state.checkoutDraft.recipientPhone = document.getElementById('chkPhone').value.trim();
    state.checkoutDraft.shippingAddress = document.getElementById('chkAddress').value.trim();
    state.checkoutDraft.buyerNote = document.getElementById('chkNote').value.trim();

    const { total } = getHydratedBag();
    mount(
      document.getElementById('checkoutModalBody'),
      h(
        'div',
        null,
        h('h2', { style: { fontSize: '26px', fontWeight: '600', marginBottom: '6px' } }, '支付宝扫码付款'),
        h('p', { style: { fontSize: '13.5px', color: '#6e6e73' } }, '付款完成后点击确认，即刻生成您的专属订单号。'),
        h(
          'div',
          { className: 'qr-payment-card' },
          h('div', { style: { fontSize: '13px', color: '#0071e3', fontWeight: '600' } }, '应付金额'),
          h('div', { className: 'qr-amount-display' }, formatMoney(total)),
          h('div', { className: 'qr-img-frame' }, h('img', { src: state.settings.qrImageUrl, alt: '支付宝收款码' })),
          h('p', { style: { fontSize: '12.5px', color: '#6e6e73' } }, '打开支付宝扫一扫支付 ', h('strong', null, formatMoney(total)))
        ),
        h(
          'div',
          { className: 'apple-input-group', style: { marginBottom: '14px' } },
          h('label', null, '付款人备注（选填）'),
          h('input', { type: 'text', className: 'apple-input', id: 'chkPayerNote', placeholder: '支付宝昵称或手机号后四位', value: state.checkoutDraft.payerNote })
        ),
        h('div', { id: 'checkoutSubmitError', style: { color: '#d93025', fontSize: '13px', marginBottom: '10px', display: 'none' } }),
        h(
          'div',
          { style: { display: 'flex', gap: '12px' } },
          h('button', { type: 'button', className: 'btn-card-anim', style: { height: '48px', flex: '0.45' }, onClick: openCheckoutShippingStep }, '‹ 返回'),
          h('button', { type: 'button', className: 'btn-block-blue', id: 'confirmPaidBtn', onClick: confirmQrPaidAndCreateOrder }, '已完成付款 · 获取订单号')
        )
      )
    );
  }

  async function confirmQrPaidAndCreateOrder() {
    const btn = document.getElementById('confirmPaidBtn');
    const errEl = document.getElementById('checkoutSubmitError');
    if (errEl) errEl.style.display = 'none';
    state.checkoutDraft.payerNote = document.getElementById('chkPayerNote')?.value.trim() || '';

    const { list } = getHydratedBag();
    if (list.length === 0) return;

    try {
      if (btn) { btn.disabled = true; btn.textContent = '正在生成订单号...'; }
      const payload = {
        recipientName: state.checkoutDraft.recipientName,
        recipientPhone: state.checkoutDraft.recipientPhone,
        shippingAddress: state.checkoutDraft.shippingAddress,
        buyerNote: state.checkoutDraft.buyerNote,
        payerNote: state.checkoutDraft.payerNote,
        items: list.map((x) => ({ productId: x.productId, spec: x.spec, quantity: x.quantity, engraving: x.engraving }))
      };
      const data = await apiFetch('/api/orders', { method: 'POST', body: JSON.stringify(payload) });
      state.bag = [];
      saveBag();
      if (state.buyer) {
        state.buyer.phone = payload.recipientPhone;
        state.buyer.defaultAddress = payload.shippingAddress;
      }
      renderOrderSuccessScreen(data.order);
    } catch (err) {
      if (errEl) { errEl.textContent = err.message; errEl.style.display = 'block'; }
      if (btn) { btn.disabled = false; btn.textContent = '已完成付款 · 获取订单号'; }
    }
  }

  const SUPPORT_WECHAT = 'xjm666777999';

  function openSupportModal() {
    closeAllFlyouts();
    const el = document.getElementById('supportModalBackdrop');
    if (el) el.classList.add('open');
  }

  function closeSupportModal() {
    const el = document.getElementById('supportModalBackdrop');
    if (el) el.classList.remove('open');
  }

  function renderOrderSuccessScreen(order) {
    mount(
      document.getElementById('checkoutModalBody'),
      h(
        'div',
        { className: 'order-success-card' },
        h('div', { className: 'success-check-circle' }, '✓'),
        h('h2', { style: { fontSize: '28px', fontWeight: '600' } }, '感谢惠顾，你的订单已确认。'),
        h(
          'div',
          { className: 'order-no-banner' },
          h('div', { style: { fontSize: '12px', color: '#6e6e73', marginBottom: '4px' } }, '专属订单号'),
          h('div', { className: 'order-no-code', id: 'generatedOrderNoText' }, order.orderNo),
          h('button', { type: 'button', className: 'btn-card-anim', style: { marginTop: '10px', padding: '0 18px', height: '34px', flex: 'none' }, onClick: () => copyText(order.orderNo, '订单号已复制') }, '复制订单号')
        ),
        h(
          'div',
          { className: 'order-support-notice', id: 'orderSuccessSupportNotice' },
          h(
            'div',
            { className: 'order-support-notice-text' },
            '如遇到问题请联系微信 ',
            h('strong', { className: 'order-support-wechat' }, SUPPORT_WECHAT)
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'order-support-copy-btn',
              onClick: () => copyText(SUPPORT_WECHAT, `客服微信号 ${SUPPORT_WECHAT} 已复制`)
            },
            '复制微信号'
          )
        ),
        h(
          'div',
          { style: { display: 'flex', gap: '12px' } },
          h('button', { type: 'button', className: 'btn-card-anim', style: { height: '46px' }, onClick: closeCheckoutModal }, '继续浏览'),
          h('button', { type: 'button', className: 'btn-block-blue', style: { height: '46px' }, onClick: () => { closeCheckoutModal(); openOrdersModal('my'); } }, '查看我的订单')
        )
      )
    );
  }

  function closeCheckoutModal() {
    document.getElementById('checkoutModalBackdrop').classList.remove('open');
  }

  function copyText(text, successMsg = '已复制') {
    const fallbackCopy = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (_) {}
      showToast(successMsg);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  // ==================== 9. 订单与物流查询 ====================
  function buildOrderCardNode(o, allowConfirmReceipt = false) {
    const isShipped = o.fulfillmentStatus === 'shipped' || o.fulfillmentStatus === 'delivered';
    const isDelivered = o.fulfillmentStatus === 'delivered';
    const statusMap = { pending_shipment: '已付款 · 准备发货', shipped: '已发货 · 运输中', delivered: '已签收' };

    return h(
      'div',
      { className: 'order-history-card' },
      h(
        'div',
        { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', paddingBottom: '10px', borderBottom: '1px solid rgba(0,0,0,0.07)' } },
        h(
          'div',
          null,
          h('span', { style: { fontSize: '12px', color: '#6e6e73' } }, '订单号：'),
          h('strong', { style: { fontFamily: 'monospace', fontSize: '15px', color: '#0071e3' } }, o.orderNo),
          h('button', { type: 'button', style: { marginLeft: '6px', border: 'none', background: '#f5f5f7', padding: '2px 8px', borderRadius: '6px', fontSize: '11px', cursor: 'pointer' }, onClick: () => copyText(o.orderNo, '订单号已复制') }, '复制')
        ),
        h('span', { style: { fontSize: '12.5px', fontWeight: '600', color: isShipped ? '#1d8348' : '#bf4800' } }, statusMap[o.fulfillmentStatus] || o.fulfillmentStatus)
      ),
      h(
        'div',
        { className: 'order-progress-track' },
        h('div', { className: 'progress-step done' }, h('div', { className: 'bar' }), '1. 已付款'),
        h('div', { className: `progress-step ${isShipped ? 'done' : ''}` }, h('div', { className: 'bar' }), '2. 已发货'),
        h('div', { className: `progress-step ${isDelivered ? 'done' : ''}` }, h('div', { className: 'bar' }), '3. 已签收')
      ),
      h(
        'div',
        { style: { fontSize: '13.5px', display: 'flex', flexDirection: 'column', gap: '4px' } },
        (o.items || []).map((it) =>
          h('div', { style: { display: 'flex', justifyContent: 'space-between' } }, h('span', null, `${it.brandCn} ${it.name} [${it.specLabel}] × ${it.quantity}`), h('strong', null, formatRmb(it.subtotal)))
        )
      ),
      o.trackingNumber
        ? h(
            'div',
            { className: 'logistics-highlight' },
            h(
              'div',
              { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' } },
              h('div', null, h('strong', null, `${o.shippingCarrier || '顺丰速运'} `), h('span', { style: { fontFamily: 'monospace', fontSize: '14px', color: '#0071e3', fontWeight: '700' } }, o.trackingNumber)),
              h(
                'div',
                { style: { display: 'flex', gap: '8px' } },
                h('button', { type: 'button', className: 'btn-card-anim', style: { flex: 'none', height: '30px', padding: '0 14px', fontSize: '12px' }, onClick: () => copyText(o.trackingNumber, '物流单号已复制') }, '复制单号'),
                allowConfirmReceipt && o.fulfillmentStatus === 'shipped'
                  ? h('button', { type: 'button', className: 'btn-card-buy', style: { flex: 'none', height: '30px', padding: '0 14px', fontSize: '12px' }, onClick: () => confirmOrderReceipt(o.orderNo) }, '确认收货')
                  : null
              )
            )
          )
        : h('div', { style: { marginTop: '10px', background: '#fafafa', borderRadius: '10px', padding: '9px 12px', fontSize: '12.5px', color: '#6e6e73' } }, '等待商家填写发货单号。'),
      h(
        'div',
        { className: 'order-card-support-foot' },
        h('span', null, '如遇到问题请联系微信 ', h('strong', null, SUPPORT_WECHAT)),
        h('button', { type: 'button', className: 'order-card-support-copy', onClick: () => copyText(SUPPORT_WECHAT, `客服微信号 ${SUPPORT_WECHAT} 已复制`) }, '复制微信号')
      )
    );
  }

  async function openOrdersModal(mode = 'my') {
    const body = document.getElementById('ordersModalBody');
    document.getElementById('ordersModalBackdrop').classList.add('open');
    const activeMy = mode === 'my' && Boolean(state.buyer);

    const tabContainer = h('div', { id: 'ordersTabContainer' }, '正在加载...');
    mount(
      body,
      h(
        'div',
        null,
        h(
          'div',
          { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingRight: '36px' } },
          h('h2', { style: { fontSize: '26px', fontWeight: '600' } }, '订单与物流'),
          state.buyer ? h('button', { type: 'button', className: 'btn-card-anim', style: { flex: 'none', padding: '0 14px', height: '32px', fontSize: '12px' }, onClick: logoutBuyer }, `退出 (${state.buyer.name})`) : null
        ),
        h(
          'div',
          { className: 'auth-segmented', style: { margin: '16px 0' } },
          h('button', { type: 'button', className: activeMy ? 'active' : '', onClick: () => openOrdersModal('my') }, '我的订单'),
          h('button', { type: 'button', className: !activeMy ? 'active' : '', onClick: () => openOrdersModal('lookup') }, '订单号查询')
        ),
        tabContainer
      )
    );

    if (activeMy) {
      try {
        const data = await apiFetch('/api/orders/my');
        mount(tabContainer, data.orders.length === 0 ? h('div', { style: { textAlign: 'center', padding: '42px 16px', color: '#6e6e73' } }, '暂无订单。') : data.orders.map((o) => buildOrderCardNode(o, true)));
      } catch (err) {
        mount(tabContainer, h('div', { style: { color: '#d93025', padding: '20px' } }, err.message));
      }
    } else if (mode === 'my' && !state.buyer) {
      mount(
        tabContainer,
        h(
          'div',
          { style: { textAlign: 'center', padding: '32px 16px' } },
          h('p', { style: { color: '#6e6e73', marginBottom: '14px' } }, '请先登录账户查看历史订单，或使用订单号查询。'),
          h('button', { type: 'button', className: 'apple-pill-solid sm', onClick: () => { closeOrdersModal(); openAuthModal('login'); } }, '登录账户')
        )
      );
    } else {
      mount(
        tabContainer,
        h(
          'div',
          null,
          h(
            'form',
            { style: { display: 'flex', gap: '10px', marginBottom: '18px' }, onSubmit: submitOrderLookup },
            h('input', { type: 'text', className: 'apple-input', id: 'lookupOrderInput', placeholder: '输入订单号，例如 AP-20261124-878958', required: true }),
            h('button', { type: 'submit', className: 'btn-block-blue', style: { flex: 'none', padding: '0 24px', height: '46px' } }, '查询')
          ),
          h('div', { id: 'lookupOrderResult' })
        )
      );
    }
  }

  async function submitOrderLookup(e) {
    e.preventDefault();
    const orderNo = document.getElementById('lookupOrderInput').value.trim();
    const resBox = document.getElementById('lookupOrderResult');
    mount(resBox, h('div', { style: { color: '#6e6e73', fontSize: '14px' } }, '正在查询...'));
    try {
      const data = await apiFetch(`/api/orders/lookup?orderNo=${encodeURIComponent(orderNo)}`);
      mount(resBox, buildOrderCardNode(data.order, false));
    } catch (err) {
      mount(resBox, h('div', { style: { color: '#d93025', background: '#fef2f2', padding: '12px 16px', borderRadius: '12px', fontSize: '13.5px' } }, err.message));
    }
  }

  async function confirmOrderReceipt(orderNo) {
    try {
      await apiFetch(`/api/orders/${encodeURIComponent(orderNo)}/confirm-receipt`, { method: 'POST' });
      showToast('已确认收货');
      openOrdersModal('my');
    } catch (err) {
      showToast(err.message);
    }
  }

  function closeOrdersModal() {
    document.getElementById('ordersModalBackdrop').classList.remove('open');
  }

  // ==================== 启动初始化 ====================
  async function init() {
    updateBagBadge();
    try {
      const data = await apiFetch('/api/bootstrap');
      state.products = data.products || [];
      state.categories = data.categories || [];
      state.settings = data.settings || state.settings;

      const validIds = new Set(state.products.map((p) => p.id));
      const prunedBag = state.bag.filter((item) => validIds.has(item.productId));
      if (prunedBag.length !== state.bag.length) {
        state.bag = prunedBag;
        saveBag();
      }

      if (data.buyer) state.buyer = data.buyer;
      else if (state.buyerToken) {
        state.buyerToken = '';
        localStorage.removeItem('aura_buyer_token');
      }

      syncFromHash();
    } catch (err) {
      console.error('Bootstrap failed:', err);
    }

    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('scroll', onWindowScroll, { passive: true });
    window.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        closeAllFlyouts();
        closeSupportModal();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);

  return {
    onLogoClick,
    scheduleNavFlyout,
    openNavFlyout,
    onHeaderMouseEnter,
    onHeaderMouseLeave,
    toggleSearchFlyout,
    onGlobalSearchInput,
    submitGlobalSearch,
    toggleBagFlyout,
    closeAllFlyouts,
    openSupportModal,
    closeSupportModal,
    navigateHome,
    navigateCategory,
    navigateProduct,
    navigateShop,
    navigateBuy,
    handleAccountNavClick,
    openAuthModal,
    closeAuthModal,
    switchAuthTab,
    submitLogin,
    submitRegister,
    logoutBuyer,
    startCheckout,
    openCheckoutShippingStep,
    proceedToQrPayment,
    confirmQrPaidAndCreateOrder,
    closeCheckoutModal,
    copyText,
    openOrdersModal,
    closeOrdersModal
  };
})();
