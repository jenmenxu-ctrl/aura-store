// AURA 商家管理后台主控（订单发货物流单号设置、200款商品11大品类筛选/批量与单品改价、新增商品、买家管理、收款码管理）

const AdminApp = (() => {
  const CATEGORY_OPTIONS = [
    { key: 'ALL', label: '全部商品' },
    { key: 'perfume', label: '大牌香水' },
    { key: 'serum', label: '精华/眼霜' },
    { key: 'lipstick', label: '口红/唇釉' },
    { key: 'cushion', label: '气垫/防晒' },
    { key: 'foundation', label: '粉底液' },
    { key: 'essence', label: '精华水' },
    { key: 'cream', label: '面霜' },
    { key: 'powder', label: '散粉' },
    { key: 'eyeshadow', label: '眼影' },
    { key: 'bodywash', label: '沐浴露' },
    { key: 'cleanser', label: '洁面/卸妆' }
  ];

  const CARRIERS = ['顺丰速运', '京东物流', 'EMS邮政速递', '中通快递', '圆通速递', '韵达快递', '申通快递', '德邦快递'];

  const state = {
    token: localStorage.getItem('aura_admin_token') || '',
    activeTab: 'orders',
    orderFilter: 'ALL',
    orderSearch: '',
    productCategory: 'ALL',
    productSearch: '',
    stats: {},
    orders: [],
    products: [],
    buyers: [],
    settings: {}
  };

  function h(tag, props, ...children) {
    const node = document.createElement(tag);
    if (props) {
      for (const [key, val] of Object.entries(props)) {
        if (val === undefined || val === null || val === false) continue;
        if (key === 'className') node.className = val;
        else if (key === 'style' && typeof val === 'object') Object.assign(node.style, val);
        else if (key.startsWith('on') && typeof val === 'function') node.addEventListener(key.slice(2).toLowerCase(), val);
        else if (key === 'value' || key === 'checked' || key === 'disabled' || key === 'required' || key === 'selected') node[key] = val;
        else node.setAttribute(key, val === true ? '' : String(val));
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

  function mount(container, ...nodes) {
    if (!container) return;
    container.replaceChildren(...nodes.flat().filter(Boolean));
  }

  function showToast(msg) {
    const el = document.getElementById('appleToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  const CLOUD_API_BASE = 'https://itiprjeqzpyjalscsryj.supabase.co/functions/v1/aura-api';
  let knownOrderNos = null;
  let pollTimer = null;

  function playNewOrderChime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.36);
    } catch (_) {}
  }

  function startOrderAutoPoll() {
    if (pollTimer) clearInterval(pollTimer);
    pollTimer = setInterval(async () => {
      if (!state.token || document.hidden) return;
      try {
        const data = await adminFetch('/api/admin/overview');
        const incoming = data.orders || [];
        if (knownOrderNos) {
          const fresh = incoming.filter((o) => !knownOrderNos.has(o.orderNo));
          if (fresh.length > 0) {
            fresh.forEach((o) => knownOrderNos.add(o.orderNo));
            state.stats = data.stats;
            state.orders = incoming;
            state.products = data.products;
            state.buyers = data.buyers;
            state.settings = data.settings;
            renderKpis();
            if (state.activeTab === 'orders') renderActiveTab();
            playNewOrderChime();
            const first = fresh[0];
            showToast(`🔔 收到 ${fresh.length} 笔新订单：${first.orderNo}（${first.recipientName} · RMB ${first.totalAmount}）`);
            document.title = `(${fresh.length} 笔新订单) AURA 商家管理后台`;
          }
        } else {
          knownOrderNos = new Set(incoming.map((o) => o.orderNo));
        }
      } catch (_) {}
    }, 15000);
  }

  async function adminFetch(url, options = {}) {
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    if (state.token) headers['Authorization'] = `Bearer ${state.token}`;
    const targetUrl = url.startsWith('/api/') ? CLOUD_API_BASE + url : url;
    const res = await fetch(targetUrl, { ...options, headers });
    const data = await res.json().catch(() => ({ ok: false, error: '请求异常' }));
    if (res.status === 401 && url !== '/api/admin/login') {
      state.token = '';
      localStorage.removeItem('aura_admin_token');
      if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
      showLoginView();
      throw new Error('登录状态已过期，请重新登录');
    }
    if (!res.ok || !data.ok) {
      throw new Error(data.error || '操作失败');
    }
    return data;
  }

  function showLoginView() {
    document.getElementById('adminLoginScreen').style.display = 'block';
    document.getElementById('adminMainConsole').style.display = 'none';
    document.getElementById('adminLogoutBtn').style.display = 'none';
    const u = document.getElementById('admUser');
    if (u) u.value = '';
    const p = document.getElementById('admPass');
    if (p) p.value = '';
  }

  function showConsoleView() {
    document.getElementById('adminLoginScreen').style.display = 'none';
    document.getElementById('adminMainConsole').style.display = 'block';
    document.getElementById('adminLogoutBtn').style.display = 'inline-flex';
  }

  async function submitLogin(e) {
    e.preventDefault();
    const errEl = document.getElementById('admLoginErr');
    errEl.style.display = 'none';
    try {
      const username = document.getElementById('admUser').value.trim();
      const password = document.getElementById('admPass').value;
      const data = await adminFetch('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ username, password })
      });
      state.token = data.token;
      localStorage.setItem('aura_admin_token', data.token);
      showConsoleView();
      await refreshData();
      showToast('已登录商家管理后台');
    } catch (err) {
      errEl.textContent = err.message;
      errEl.style.display = 'block';
    }
  }

  function logout() {
    state.token = '';
    localStorage.removeItem('aura_admin_token');
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
    showLoginView();
    showToast('已退出管理后台');
  }

  async function refreshData() {
    try {
      const data = await adminFetch('/api/admin/overview');
      state.stats = data.stats || {};
      state.orders = data.orders || [];
      knownOrderNos = new Set(state.orders.map((o) => o.orderNo));
      document.title = 'AURA 商家管理后台 — 200 款热销大牌商品、订单发货与物流单号中心';
      startOrderAutoPoll();
      state.products = data.products || [];
      state.buyers = data.buyers || [];
      state.settings = data.settings || {};
      renderKpis();
      renderActiveTab();
    } catch (err) {
      console.error(err);
    }
  }

  function renderKpis() {
    const s = state.stats;
    mount(
      document.getElementById('adminKpiGrid'),
      h('div', { className: 'kpi-card' }, h('div', { className: 'kpi-label' }, '在售大牌商品总数'), h('div', { className: 'kpi-value' }, `${s.productCount || 0}`)),
      h('div', { className: 'kpi-card' }, h('div', { className: 'kpi-label' }, '累计扫码收款额'), h('div', { className: 'kpi-value', style: { color: '#0071e3' } }, `¥${s.totalRevenue ?? 0}`)),
      h('div', { className: 'kpi-card' }, h('div', { className: 'kpi-label' }, '待填写单号发货'), h('div', { className: 'kpi-value', style: { color: '#bf4800' } }, `${s.pendingShipmentCount || 0}`)),
      h('div', { className: 'kpi-card' }, h('div', { className: 'kpi-label' }, '已发货 / 已签收'), h('div', { className: 'kpi-value', style: { color: '#1d8348' } }, `${(s.shippedCount || 0) + (s.deliveredCount || 0)}`)),
      h('div', { className: 'kpi-card' }, h('div', { className: 'kpi-label' }, '注册买家总数'), h('div', { className: 'kpi-value' }, `${s.buyerCount || 0}`))
    );
  }

  function switchTab(tab) {
    state.activeTab = tab;
    ['orders', 'products', 'buyers', 'settings'].forEach((t) => {
      const id = 'admTab' + t.charAt(0).toUpperCase() + t.slice(1);
      document.getElementById(id)?.classList.toggle('active', t === tab);
    });
    renderActiveTab();
  }

  function renderActiveTab() {
    const vp = document.getElementById('adminTabViewport');
    if (state.activeTab === 'orders') renderOrdersPanel(vp);
    else if (state.activeTab === 'products') renderProductsPanel(vp);
    else if (state.activeTab === 'buyers') renderBuyersPanel(vp);
    else renderSettingsPanel(vp);
  }

  // ==================== Tab 1: 订单与发货单号录入中心 ====================
  function getFilteredOrders() {
    const q = state.orderSearch.trim().toLowerCase();
    return state.orders.filter((o) => {
      if (state.orderFilter !== 'ALL' && o.fulfillmentStatus !== state.orderFilter) return false;
      if (!q) return true;
      const hay = `${o.orderNo} ${o.buyerAccount} ${o.recipientName} ${o.recipientPhone} ${o.shippingAddress} ${o.trackingNumber}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function updateOrderCardsOnly() {
    const listWrap = document.getElementById('adminOrderCards');
    if (!listWrap) return;
    const filtered = getFilteredOrders();
    mount(
      listWrap,
      filtered.length === 0
        ? h('div', { style: { textAlign: 'center', padding: '54px 20px', color: '#6e6e73' } }, '当前筛选条件下暂无订单。买家在前台扫码支付后，订单将第一时间出现在此处。')
        : filtered.map((o) => buildAdminOrderCard(o))
    );
  }

  function renderOrdersPanel(vp) {
    const filterBtns = [
      ['ALL', `全部订单 (${state.orders.length})`],
      ['pending_shipment', `待发货 (${state.orders.filter((x) => x.fulfillmentStatus === 'pending_shipment').length})`],
      ['shipped', `已发货 (${state.orders.filter((x) => x.fulfillmentStatus === 'shipped').length})`],
      ['delivered', `已签收 (${state.orders.filter((x) => x.fulfillmentStatus === 'delivered').length})`]
    ].map(([val, label]) =>
      h('button', { type: 'button', className: `brand-pill ${state.orderFilter === val ? 'active' : ''}`, onClick: () => setOrderFilter(val) }, label)
    );

    const searchInput = h('input', {
      type: 'search',
      className: 'apple-input',
      style: { width: 'min(300px, 100%)', height: '40px' },
      placeholder: '搜索订单号 AP-... / 手机号 / 姓名 / 物流单号',
      value: state.orderSearch,
      onInput: (e) => setOrderSearch(e.target.value)
    });

    const cardsWrap = h('div', { id: 'adminOrderCards' });

    mount(
      vp,
      h(
        'div',
        { className: 'admin-panel' },
        h(
          'div',
          { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '14px', marginBottom: '20px' } },
          h('div', { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } }, filterBtns),
          searchInput
        ),
        cardsWrap
      )
    );
    updateOrderCardsOnly();
  }

  function buildAdminOrderCard(o) {
    const cls = o.fulfillmentStatus === 'pending_shipment' ? 'pending' : (o.fulfillmentStatus === 'shipped' ? 'shipped' : 'delivered');
    const badgeMap = {
      pending_shipment: { text: '已扫码付款 · 待填单号发货', bg: '#fff3e6', color: '#bf4800' },
      shipped: { text: '已发货 · 运输中', bg: '#e8f2ff', color: '#0071e3' },
      delivered: { text: '买家已签收', bg: '#e8f8ef', color: '#1d8348' }
    };
    const bInfo = badgeMap[o.fulfillmentStatus] || { text: o.fulfillmentStatus, bg: '#f5f5f7', color: '#515154' };
    const timeStr = new Date(o.createdAt).toLocaleString('zh-CN', { hour12: false });
    const fullAddrCopy = `${o.recipientName} ${o.recipientPhone} ${o.shippingAddress}`;

    const carrierSel = h(
      'select',
      { className: 'apple-input', style: { height: '40px' }, id: `carrier_${o.orderNo}` },
      CARRIERS.map((c) => h('option', { value: c, selected: (o.shippingCarrier || '顺丰速运') === c }, c))
    );

    return h(
      'div',
      { className: `admin-order-card ${cls}` },
      h(
        'div',
        { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', paddingBottom: '12px', borderBottom: '1px solid rgba(0,0,0,0.07)' } },
        h(
          'div',
          { style: { display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' } },
          h('strong', { style: { fontFamily: 'monospace', fontSize: '17px', color: '#0071e3' } }, o.orderNo),
          h('span', { style: { background: bInfo.bg, color: bInfo.color, padding: '4px 10px', borderRadius: '980px', fontSize: '12px', fontWeight: '600' } }, bInfo.text),
          h('span', { style: { fontSize: '12.5px', color: '#6e6e73' } }, `下单时间：${timeStr}`),
          h('span', { style: { fontSize: '12.5px', color: '#6e6e73' } }, '买家账号：', h('strong', null, o.buyerAccount || '-')),
          o.payerNote ? h('span', { style: { fontSize: '12px', background: '#f0fdf4', color: '#166534', padding: '2px 8px', borderRadius: '6px' } }, `付款备注：${o.payerNote}`) : null
        ),
        h(
          'div',
          { style: { display: 'flex', alignItems: 'center', gap: '12px' } },
          h('div', { style: { fontSize: '19px', fontWeight: '700', color: '#1d1d1f' } }, `实付 ¥${o.totalAmount}`),
          h(
            'button',
            {
              type: 'button',
              className: 'admin-delete-order-btn',
              style: {
                height: '30px', padding: '0 12px', fontSize: '12px', fontWeight: '500',
                borderRadius: '980px', border: '1px solid rgba(217, 48, 37, 0.28)',
                background: '#fff5f5', color: '#d93025', cursor: 'pointer', whiteSpace: 'nowrap'
              },
              onClick: () => deleteOrder(o.orderNo)
            },
            '删除订单'
          )
        )
      ),
      h(
        'div',
        { style: { margin: '12px 0', display: 'flex', flexDirection: 'column', gap: '6px' } },
        (o.items || []).map((it) =>
          h(
            'div',
            { style: { display: 'flex', justifyContent: 'space-between', fontSize: '14px', background: '#fafafa', padding: '8px 12px', borderRadius: '10px' } },
            h(
              'span',
              null,
              h('strong', null, `${it.brandCn} ${it.name}`),
              h('span', { style: { color: '#0071e3', fontWeight: '600', marginLeft: '6px' } }, `[${it.specLabel}]`),
              ` × ${it.quantity}`,
              it.engraving ? h('span', { style: { marginLeft: '8px', color: '#bf4800' } }, `（定制留言：${it.engraving}）`) : null
            ),
            h('strong', null, `¥${it.subtotal}`)
          )
        )
      ),
      h(
        'div',
        { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', fontSize: '13.5px' } },
        h(
          'div',
          null,
          h('strong', null, '收件人信息：'),
          `${o.recipientName} · `,
          h('strong', null, o.recipientPhone),
          ` · ${o.shippingAddress}`,
          o.buyerNote ? h('span', { style: { color: '#bf4800', marginLeft: '8px' } }, `（买家留言：${o.buyerNote}）`) : null
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'btn-card-anim',
            style: { flex: 'none', height: '30px', padding: '0 12px', fontSize: '12px', whiteSpace: 'nowrap' },
            onClick: () => copyText(fullAddrCopy, '收件人地址已复制，可直接粘贴打单')
          },
          '复制收货地址'
        )
      ),
      h(
        'div',
        { className: 'ship-form-grid' },
        h('div', { className: 'apple-input-group' }, h('label', null, '快递物流公司'), carrierSel),
        h(
          'div',
          { className: 'apple-input-group' },
          h('label', null, '物流运单号（必填，买家端实时同步显示）'),
          h('input', {
            type: 'text',
            className: 'apple-input',
            style: { height: '40px', fontFamily: 'monospace', fontWeight: '600' },
            id: `track_${o.orderNo}`,
            placeholder: '请输入快递单号，如 SF168899001122',
            value: o.trackingNumber || ''
          })
        ),
        h(
          'div',
          { className: 'apple-input-group' },
          h('label', null, '发货说明 / 预计送达备注（选填）'),
          h('input', {
            type: 'text',
            className: 'apple-input',
            style: { height: '40px' },
            id: `note_${o.orderNo}`,
            placeholder: '例如：上海仓已顺丰发出',
            value: o.shippingNote || ''
          })
        ),
        h(
          'div',
          { style: { display: 'flex', gap: '8px' } },
          h(
            'button',
            {
              type: 'button',
              className: 'btn-apple-primary',
              style: { height: '40px', padding: '0 18px', fontSize: '13.5px', borderRadius: '10px', whiteSpace: 'nowrap' },
              onClick: () => saveShipment(o.orderNo, 'shipped')
            },
            o.trackingNumber ? '更新物流单号' : '确认发货'
          ),
          o.fulfillmentStatus === 'shipped'
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'btn-card-anim',
                  style: { height: '40px', padding: '0 14px', fontSize: '13px', borderRadius: '10px', whiteSpace: 'nowrap' },
                  onClick: () => saveShipment(o.orderNo, 'delivered')
                },
                '标记签收'
              )
            : null
        )
      )
    );
  }

  function setOrderFilter(f) {
    state.orderFilter = f;
    renderActiveTab();
  }

  function setOrderSearch(val) {
    state.orderSearch = val || '';
    updateOrderCardsOnly();
  }

  async function saveShipment(orderNo, status = 'shipped') {
    const shippingCarrier = document.getElementById(`carrier_${orderNo}`)?.value || '顺丰速运';
    const trackingNumber = document.getElementById(`track_${orderNo}`)?.value.trim() || '';
    const shippingNote = document.getElementById(`note_${orderNo}`)?.value.trim() || '';

    if (!trackingNumber) {
      showToast('请先输入快递物流单号');
      document.getElementById(`track_${orderNo}`)?.focus();
      return;
    }

    try {
      await adminFetch(`/api/admin/orders/${encodeURIComponent(orderNo)}/ship`, {
        method: 'PUT',
        body: JSON.stringify({ shippingCarrier, trackingNumber, shippingNote, fulfillmentStatus: status })
      });
      showToast(`订单 ${orderNo} 发货物流单号已保存并同步至买家端！`);
      await refreshData();
    } catch (err) {
      showToast(err.message);
    }
  }

  async function deleteOrder(orderNo) {
    if (!window.confirm(`确定要永久删除订单 ${orderNo} 吗？删除后无法恢复。`)) return;
    try {
      await adminFetch(`/api/admin/orders/${encodeURIComponent(orderNo)}`, { method: 'DELETE' });
      showToast(`订单 ${orderNo} 已删除`);
      await refreshData();
    } catch (err) {
      showToast(err.message);
    }
  }

  // ==================== Tab 2: 200 款中国热销大牌商品 11 大品类筛选、批量与单品改价 ====================
  function getFilteredProducts() {
    const q = state.productSearch.trim().toLowerCase();
    return state.products.filter((p) => {
      if (state.productCategory !== 'ALL' && p.category !== state.productCategory) return false;
      if (!q) return true;
      return `${p.brand} ${p.brandCn} ${p.name} ${p.enName} ${p.categoryCn}`.toLowerCase().includes(q);
    });
  }

  function buildProductRow(p) {
    return h(
      'tr',
      null,
      h(
        'td',
        { style: { width: '66px' } },
        h('img', {
          src: p.imageUrl,
          alt: p.name,
          loading: 'lazy',
          style: { width: '52px', height: '56px', objectFit: 'contain', background: '#ffffff', padding: '3px', borderRadius: '10px', border: '1px solid rgba(0,0,0,0.08)' }
        })
      ),
      h(
        'td',
        null,
        h('div', { style: { fontSize: '12px', color: '#3657e6', fontWeight: '600' } }, `${p.brand} · ${p.brandCn}`),
        h('div', { style: { fontWeight: '600', fontSize: '14.5px' } }, p.name),
        h('div', { style: { fontSize: '12px', color: '#6e6e73' } }, `${p.categoryCn} · 专柜价 ¥${p.retailPrice || 680}`)
      ),
      h('td', { style: { fontSize: '12.5px', color: '#515154', whiteSpace: 'nowrap' } }, `${p.specMediumLabel} / ${p.specLargeLabel}`),
      h(
        'td',
        { style: { whiteSpace: 'nowrap' } },
        '¥ ',
        h('input', { type: 'number', step: '0.01', min: '0', className: 'price-mini-input', id: `pMed_${p.id}`, value: String(p.priceMedium) })
      ),
      h(
        'td',
        { style: { whiteSpace: 'nowrap' } },
        '¥ ',
        h('input', { type: 'number', step: '0.01', min: '0', className: 'price-mini-input', id: `pLg_${p.id}`, value: String(p.priceLarge) })
      ),
      h(
        'td',
        { style: { whiteSpace: 'nowrap' } },
        h(
          'label',
          { style: { display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', cursor: 'pointer' } },
          h('input', { type: 'checkbox', id: `pAct_${p.id}`, checked: Boolean(p.active) }),
          p.active ? '在售' : '下架'
        )
      ),
      h(
        'td',
        null,
        h(
          'button',
          {
            type: 'button',
            className: 'btn-card-buy',
            style: { height: '34px', padding: '0 16px', flex: 'none', whiteSpace: 'nowrap' },
            onClick: () => saveSingleProduct(p.id)
          },
          '保存'
        )
      )
    );
  }

  function updateProductRowsOnly() {
    const tbody = document.getElementById('adminProductRows');
    const heading = document.getElementById('adminProdCountHeading');
    if (!tbody) return;
    const filtered = getFilteredProducts();
    if (heading) {
      heading.textContent = `单品改价与上下架（当前显示 ${filtered.length} / 共 ${state.products.length} 款）`;
    }
    mount(
      tbody,
      filtered.length === 0
        ? h('tr', null, h('td', { colspan: '7', style: { textAlign: 'center', padding: '32px', color: '#6e6e73' } }, '未找到匹配商品，请尝试其他关键词或品类'))
        : filtered.map((p) => buildProductRow(p))
    );
  }

  function renderProductsPanel(vp) {
    const batchCatSelect = h(
      'select',
      { className: 'apple-input', style: { width: '180px', height: '42px' }, id: 'batchCategorySelect' },
      CATEGORY_OPTIONS.map((c) => h('option', { value: c.key }, c.key === 'ALL' ? `全站全部 (${state.products.length} 款)` : `仅 ${c.label}`))
    );

    const batchPanel = h(
      'div',
      { className: 'admin-panel', style: { marginBottom: '22px' } },
      h('h2', { style: { fontSize: '20px', fontWeight: '600', marginBottom: '6px' } }, '全站 / 分品类一键批量改价'),
      h('p', { style: { fontSize: '13.5px', color: '#6e6e73', marginBottom: '16px' } }, '当前全系 200 款中国销量榜专柜 ¥300+ 商品的中杯与大杯已默认统一设为 ¥200。可按全店或 11 大品类一键调价，或在下方表格逐款精调。'),
      h(
        'form',
        { style: { display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'end' }, onSubmit: submitBatchPrice },
        h('div', { className: 'apple-input-group' }, h('label', null, '适用范围'), batchCatSelect),
        h(
          'div',
          { className: 'apple-input-group' },
          h('label', null, '「中杯」统一售价 (¥)'),
          h('input', { type: 'number', step: '0.01', min: '0', className: 'apple-input', style: { width: '170px', height: '42px' }, id: 'batchMedInput', value: '200', required: true })
        ),
        h(
          'div',
          { className: 'apple-input-group' },
          h('label', null, '「大杯」统一售价 (¥)'),
          h('input', { type: 'number', step: '0.01', min: '0', className: 'apple-input', style: { width: '170px', height: '42px' }, id: 'batchLgInput', value: '200', required: true })
        ),
        h('button', { type: 'submit', className: 'btn-apple-primary', style: { height: '42px', borderRadius: '10px' } }, '一键应用价格')
      )
    );

    const catPills = CATEGORY_OPTIONS.map((c) => {
      const cnt = c.key === 'ALL' ? state.products.length : state.products.filter((p) => p.category === c.key).length;
      return h(
        'button',
        {
          type: 'button',
          className: `brand-pill ${state.productCategory === c.key ? 'active' : ''}`,
          onClick: () => setProductCategory(c.key)
        },
        `${c.label} (${cnt})`
      );
    });

    const prodSearchInput = h('input', {
      type: 'search',
      className: 'apple-input',
      style: { width: 'min(280px, 100%)', height: '40px' },
      placeholder: '搜索品牌、商品名、品类...',
      value: state.productSearch,
      onInput: (e) => setProductSearch(e.target.value)
    });

    const tbody = h('tbody', { id: 'adminProductRows' });

    const tablePanel = h(
      'div',
      { className: 'admin-panel', style: { marginBottom: '22px' } },
      h(
        'div',
        { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '16px' } },
        h('h2', { id: 'adminProdCountHeading', style: { fontSize: '20px', fontWeight: '600' } }, ''),
        prodSearchInput
      ),
      h('div', { style: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' } }, catPills),
      h(
        'div',
        { style: { overflowX: 'auto' } },
        h(
          'table',
          { className: 'admin-prod-table' },
          h(
            'thead',
            null,
            h(
              'tr',
              null,
              h('th', null, '官方主图'),
              h('th', null, '品牌 / 名称 / 专柜价'),
              h('th', null, '双规格配置'),
              h('th', null, '中杯售价'),
              h('th', null, '大杯售价'),
              h('th', null, '状态'),
              h('th', null, '操作')
            )
          ),
          tbody
        )
      )
    );

    const addPanel = h(
      'div',
      { className: 'admin-panel' },
      h('h2', { style: { fontSize: '20px', fontWeight: '600', marginBottom: '12px' } }, '新增上架大牌商品（专柜价 ≥ ¥300）'),
      h(
        'form',
        { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '12px' }, onSubmit: submitNewProduct },
        h(
          'div',
          { className: 'apple-input-group' },
          h('label', null, '所属品类'),
          h(
            'select',
            { className: 'apple-input', id: 'newCategory' },
            CATEGORY_OPTIONS.filter((c) => c.key !== 'ALL').map((c) => h('option', { value: c.key }, c.label))
          )
        ),
        h('div', { className: 'apple-input-group' }, h('label', null, '品牌英文 (如 PRADA)'), h('input', { className: 'apple-input', id: 'newBrand', required: true })),
        h('div', { className: 'apple-input-group' }, h('label', null, '品牌中文 (如 普拉达)'), h('input', { className: 'apple-input', id: 'newBrandCn', required: true })),
        h('div', { className: 'apple-input-group' }, h('label', null, '商品中文名称'), h('input', { className: 'apple-input', id: 'newName', required: true })),
        h('div', { className: 'apple-input-group' }, h('label', null, '专柜官网参考价 (≥300)'), h('input', { type: 'number', min: '300', step: '1', className: 'apple-input', id: 'newRetail', value: '680', required: true })),
        h('div', { className: 'apple-input-group' }, h('label', null, '中杯售价 (¥)'), h('input', { type: 'number', min: '0', step: '0.01', className: 'apple-input', id: 'newMed', value: '200', required: true })),
        h('div', { className: 'apple-input-group' }, h('label', null, '大杯售价 (¥)'), h('input', { type: 'number', min: '0', step: '0.01', className: 'apple-input', id: 'newLg', value: '200', required: true })),
        h(
          'div',
          { className: 'apple-input-group' },
          h('label', null, '官方白底主图'),
          h(
            'select',
            { className: 'apple-input', id: 'newBottle' },
            h('option', { value: './assets/perfumes/chanel-bleu.jpg' }, '香奈儿蔚蓝白底主图（大牌香水）'),
            h('option', { value: './assets/beauty/srm-estee-anr.webp' }, '雅诗兰黛小棕瓶主图（精华/眼霜）'),
            h('option', { value: './assets/beauty/lip-dior-999.jpg' }, '迪奥烈艳蓝金 999 主图（口红/唇釉）'),
            h('option', { value: './assets/beauty/csh-ysl-leather.jpg' }, 'YSL 黑皮革气垫主图（气垫/防晒）'),
            h('option', { value: './assets/beauty/fdn-armani-ls.jpg' }, '阿玛尼大师粉底液主图（粉底液）'),
            h('option', { value: './assets/beauty/ess-skii-fte.jpg' }, 'SK-II 神仙水主图（精华水）'),
            h('option', { value: './assets/beauty/crm-lamer-creme.webp' }, '海蓝之谜面霜主图（面霜）'),
            h('option', { value: './assets/beauty/pwd-givenchy-prisme.webp' }, '纪梵希四宫格散粉主图（散粉）'),
            h('option', { value: './assets/beauty/eye-tf-quad.webp' }, '汤姆福特眼影盘主图（眼影）'),
            h('option', { value: './assets/beauty/bw-hermes-orange.webp' }, '爱马仕沐浴露主图（沐浴露）'),
            h('option', { value: './assets/beauty/cln-shuuemura-amber.jpg' }, '植村秀琥珀洁颜油主图（洁面/卸妆）')
          )
        ),
        h('div', { style: { gridColumn: '1/-1' } }, h('button', { type: 'submit', className: 'btn-apple-primary' }, '上架新商品'))
      )
    );

    mount(vp, batchPanel, tablePanel, addPanel);
    updateProductRowsOnly();
  }

  function setProductCategory(cat) {
    state.productCategory = cat || 'ALL';
    renderActiveTab();
  }

  function setProductSearch(val) {
    state.productSearch = val || '';
    updateProductRowsOnly();
  }

  async function submitBatchPrice(e) {
    e.preventDefault();
    const category = document.getElementById('batchCategorySelect')?.value || 'ALL';
    const priceMedium = Number(document.getElementById('batchMedInput').value);
    const priceLarge = Number(document.getElementById('batchLgInput').value);
    try {
      await adminFetch('/api/admin/products/batch-price', {
        method: 'POST',
        body: JSON.stringify({ category, priceMedium, priceLarge })
      });
      const scopeLabel = CATEGORY_OPTIONS.find((c) => c.key === category)?.label || '全站商品';
      showToast(`${scopeLabel} 价格已统一更新为：中杯 ¥${priceMedium} / 大杯 ¥${priceLarge}`);
      await refreshData();
    } catch (err) {
      showToast(err.message);
    }
  }

  async function saveSingleProduct(prodId) {
    const medRaw = document.getElementById(`pMed_${prodId}`)?.value.trim() ?? '';
    const lgRaw = document.getElementById(`pLg_${prodId}`)?.value.trim() ?? '';
    const priceMedium = Number(medRaw);
    const priceLarge = Number(lgRaw);
    if (medRaw === '' || lgRaw === '' || !Number.isFinite(priceMedium) || priceMedium < 0 || !Number.isFinite(priceLarge) || priceLarge < 0) {
      showToast('请输入有效且不小于 0 的中杯与大杯售价');
      return;
    }
    const active = Boolean(document.getElementById(`pAct_${prodId}`).checked);
    try {
      await adminFetch(`/api/admin/products/${encodeURIComponent(prodId)}`, {
        method: 'PUT',
        body: JSON.stringify({ priceMedium, priceLarge, active })
      });
      showToast('商品价格与状态已保存');
      await refreshData();
    } catch (err) {
      showToast(err.message);
    }
  }

  async function submitNewProduct(e) {
    e.preventDefault();
    try {
      await adminFetch('/api/admin/products', {
        method: 'POST',
        body: JSON.stringify({
          category: document.getElementById('newCategory').value,
          brand: document.getElementById('newBrand').value,
          brandCn: document.getElementById('newBrandCn').value,
          name: document.getElementById('newName').value,
          retailPrice: Number(document.getElementById('newRetail').value),
          priceMedium: Number(document.getElementById('newMed').value),
          priceLarge: Number(document.getElementById('newLg').value),
          imageUrl: document.getElementById('newBottle').value
        })
      });
      showToast('新品已成功上架至前台官网！');
      await refreshData();
    } catch (err) {
      showToast(err.message);
    }
  }

  // ==================== Tab 3: 注册买家名录 ====================
  function renderBuyersPanel(vp) {
    mount(
      vp,
      h(
        'div',
        { className: 'admin-panel' },
        h('h2', { style: { fontSize: '20px', fontWeight: '600', marginBottom: '14px' } }, `已注册买家账户（共 ${state.buyers.length} 位）`),
        state.buyers.length === 0
          ? h('div', { style: { padding: '36px', textAlign: 'center', color: '#6e6e73' } }, '暂无注册买家')
          : h(
              'div',
              { style: { overflowX: 'auto' } },
              h(
                'table',
                { className: 'admin-prod-table' },
                h(
                  'thead',
                  null,
                  h(
                    'tr',
                    null,
                    h('th', null, 'ID'),
                    h('th', null, '登录账号'),
                    h('th', null, '买家姓名'),
                    h('th', null, '联系电话'),
                    h('th', null, '默认收货地址'),
                    h('th', null, '订单数'),
                    h('th', null, '累计实付'),
                    h('th', null, '注册时间')
                  )
                ),
                h(
                  'tbody',
                  null,
                  state.buyers.map((b) =>
                    h(
                      'tr',
                      null,
                      h('td', null, `#${b.id}`),
                      h('td', null, h('strong', null, b.account)),
                      h('td', null, b.name),
                      h('td', null, b.phone || '-'),
                      h('td', { style: { maxWidth: '280px', color: '#515154' } }, b.defaultAddress || '未填写'),
                      h('td', null, h('strong', null, `${b.orderCount}`), ' 单'),
                      h('td', { style: { color: '#0071e3', fontWeight: '600' } }, `¥${b.totalSpent}`),
                      h('td', { style: { fontSize: '12px', color: '#6e6e73' } }, new Date(b.createdAt).toLocaleString('zh-CN', { hour12: false }))
                    )
                  )
                )
              )
            )
      )
    );
  }

  // ==================== Tab 4: 支付宝收款码与系统设置 ====================
  function renderSettingsPanel(vp) {
    mount(
      vp,
      h(
        'div',
        { className: 'admin-panel', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(320px,100%),1fr))', gap: '28px' } },
        h(
          'div',
          null,
          h('h2', { style: { fontSize: '20px', fontWeight: '600', marginBottom: '8px' } }, '当前结账收款二维码'),
          h('p', { style: { fontSize: '13.5px', color: '#6e6e73', marginBottom: '14px' } }, '所有买家在结账最后一步都将扫描此支付宝二维码付款。'),
          h('div', { className: 'qr-img-frame', style: { margin: '0 0 14px 0' } }, h('img', { src: state.settings.qrImageUrl || './assets/alipay-qr.jpg', alt: '当前支付宝收款码' })),
          h(
            'div',
            { className: 'apple-input-group', style: { marginBottom: '12px' } },
            h('label', null, '上传更换收款码图片（可选）'),
            h('input', { type: 'file', accept: 'image/*', onChange: handleQrUpload })
          )
        ),
        h(
          'form',
          { style: { display: 'flex', flexDirection: 'column', gap: '16px' }, onSubmit: saveSystemSettings },
          h('h2', { style: { fontSize: '20px', fontWeight: '600' } }, '商城横幅公告与管理员密码'),
          h(
            'div',
            { className: 'apple-input-group' },
            h('label', null, '首页顶部礼遇通知栏文案'),
            h('textarea', { className: 'apple-input', id: 'setNoticeInput' }, state.settings.storeNotice || '')
          ),
          h(
            'div',
            { className: 'apple-input-group' },
            h('label', null, '修改后台管理员新密码（留空则保持原密码不变）'),
            h('input', { type: 'password', className: 'apple-input', id: 'setNewAdminPass', placeholder: '如需修改请输入至少 6 位新密码', minlength: '6' })
          ),
          h('button', { type: 'submit', className: 'btn-apple-primary', style: { alignSelf: 'flex-start' } }, '保存系统设置')
        )
      )
    );
  }

  function handleQrUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        await adminFetch('/api/admin/settings', {
          method: 'PUT',
          body: JSON.stringify({ qrBase64: reader.result })
        });
        showToast('新的收款二维码已更新生效！');
        await refreshData();
      } catch (err) {
        showToast(err.message);
      }
    };
    reader.readAsDataURL(file);
  }

  async function saveSystemSettings(e) {
    e.preventDefault();
    const storeNotice = document.getElementById('setNoticeInput').value.trim();
    const newAdminPassword = document.getElementById('setNewAdminPass').value;
    try {
      await adminFetch('/api/admin/settings', {
        method: 'PUT',
        body: JSON.stringify({ storeNotice, newAdminPassword })
      });
      showToast('商城设置已保存');
      await refreshData();
    } catch (err) {
      showToast(err.message);
    }
  }

  function copyText(text, msg = '已复制') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => showToast(msg));
    } else {
      showToast(msg);
    }
  }

  async function init() {
    if (!state.token) {
      showLoginView();
      return;
    }
    showConsoleView();
    await refreshData();
  }

  document.addEventListener('DOMContentLoaded', init);

  return {
    submitLogin,
    logout,
    refreshData,
    switchTab,
    setOrderFilter,
    setOrderSearch,
    setProductCategory,
    setProductSearch,
    saveShipment,
    submitBatchPrice,
    saveSingleProduct,
    submitNewProduct,
    handleQrUpload,
    saveSystemSettings,
    copyText
  };
})();
