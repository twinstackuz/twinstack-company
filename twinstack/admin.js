/* ============================================
   TwinStack — admin.js
   Admin panel logic:
   - Login gate (email + password check)
   - Projects CRUD
   - Orders management (status)
   - Messages view
   - Dashboard stats
   - Supabase optional
============================================ */

// ===== SUPABASE (optional) =====
const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';
// ADMIN emails — bu ro'yxatdagi emaillar admin hisoblanadi
const ADMIN_EMAILS = ['admin@twinstack.uz'];
// Demo admin credentials (Supabase yo'q bo'lsa)
const DEMO_ADMIN_EMAIL = 'admin@twinstack.uz';
const DEMO_ADMIN_PASS  = 'admin123';

let supabase = null;
try {
  if (typeof window.supabase !== 'undefined') {
    supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
} catch(e) {}

// ===== STATE =====
let adminUser = null;
let projects = [];
let orders = [];
let messages = [];
let currentTheme = localStorage.getItem('ts_theme') || 'dark';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(currentTheme);
  loadData();

  // Check if already logged in
  const saved = localStorage.getItem('ts_admin_user');
  if (saved) {
    try {
      adminUser = JSON.parse(saved);
      showDashboard();
    } catch(e) { showGate(); }
  } else {
    showGate();
  }

  // Theme toggle
  document.getElementById('themeToggle')?.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(currentTheme);
  });

  // Sidebar toggle
  document.getElementById('sidebarToggle')?.addEventListener('click', () => {
    const sidebar = document.getElementById('adminSidebar');
    const main = document.querySelector('.admin-main');
    if (window.innerWidth <= 900) {
      sidebar.classList.toggle('open');
    } else {
      sidebar.classList.toggle('collapsed');
      main.classList.toggle('expanded');
    }
  });

  // Sidebar nav
  document.querySelectorAll('.sidebar-link[data-tab]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      switchTab(link.dataset.tab);
    });
  });

  // Gate Enter key
  document.getElementById('gatePassword')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') adminLogin();
  });

  // Close modals on overlay click
  document.getElementById('projectFormModal')?.addEventListener('click', e => {
    if (e.target.id === 'projectFormModal') closeProjectFormModal();
  });
  document.getElementById('orderDetailModal')?.addEventListener('click', e => {
    if (e.target.id === 'orderDetailModal') e.target.classList.remove('open');
  });
});

// ===== THEME =====
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('themeIcon');
  if (icon) icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  localStorage.setItem('ts_theme', theme);
}

// ===== GATE =====
function showGate() {
  document.getElementById('adminGate').style.display = 'flex';
  document.getElementById('adminDashboard').style.display = 'none';
}

function showDashboard() {
  document.getElementById('adminGate').style.display = 'none';
  document.getElementById('adminDashboard').style.display = 'flex';
  const name = adminUser.name || adminUser.email?.split('@')[0] || 'Admin';
  document.getElementById('adminName').textContent = name;
  document.getElementById('adminAvatar').textContent = name[0].toUpperCase();
  refreshDashboard();
}

async function adminLogin() {
  const email = document.getElementById('gateEmail').value.trim();
  const pass  = document.getElementById('gatePassword').value;
  const btn   = document.getElementById('gateLoginBtn');

  if (!email || !pass) { showToast('Email va parolni kiriting', true); return; }

  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Tekshirilmoqda...';

  if (supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password: pass });
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-shield-halved"></i> Kirish';
    if (error) { showToast('Noto\'g\'ri email yoki parol', true); return; }
    if (!ADMIN_EMAILS.includes(data.user.email)) {
      await supabase.auth.signOut();
      showToast('Siz admin emassiz!', true); return;
    }
    adminUser = { email: data.user.email, name: data.user.user_metadata?.full_name || 'Admin', id: data.user.id };
  } else {
    // Demo mode
    await new Promise(r => setTimeout(r, 800)); // fake delay
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-shield-halved"></i> Kirish';
    if (email !== DEMO_ADMIN_EMAIL || pass !== DEMO_ADMIN_PASS) {
      showToast('Noto\'g\'ri email yoki parol', true); return;
    }
    adminUser = { email, name: 'Admin', id: 'demo' };
  }

  localStorage.setItem('ts_admin_user', JSON.stringify(adminUser));
  showToast('Xush kelibsiz, Admin!');
  showDashboard();
}

function adminLogout() {
  if (supabase) supabase.auth.signOut();
  localStorage.removeItem('ts_admin_user');
  adminUser = null;
  showGate();
}
window.adminLogout = adminLogout;

// ===== DATA =====
function loadData() {
  // Load projects
  const savedProjects = localStorage.getItem('ts_admin_projects');
  if (savedProjects) {
    try { projects = JSON.parse(savedProjects); } catch(e) { projects = getDefaultProjects(); }
  } else {
    projects = getDefaultProjects();
    saveProjects();
  }

  // Load orders (from main site form submissions)
  const savedOrders = localStorage.getItem('ts_orders');
  if (savedOrders) {
    try { orders = JSON.parse(savedOrders); } catch(e) { orders = getDemoOrders(); }
  } else {
    orders = getDemoOrders();
    saveOrders();
  }

  // Load messages
  const savedMsgs = localStorage.getItem('ts_messages');
  if (savedMsgs) {
    try { messages = JSON.parse(savedMsgs); } catch(e) { messages = getDemoMessages(); }
  } else {
    messages = getDemoMessages();
    saveMessages();
  }
}

function saveProjects() { localStorage.setItem('ts_admin_projects', JSON.stringify(projects)); }
function saveOrders()   { localStorage.setItem('ts_orders', JSON.stringify(orders)); }
function saveMessages() { localStorage.setItem('ts_messages', JSON.stringify(messages)); }

function getDefaultProjects() {
  return [
    { id: 1, title: 'EduPlatform UZ', category: 'web', desc: "O'zbekiston uchun zamonaviy onlayn ta'lim platformasi.", tech: ['React','Node.js','PostgreSQL'], imgUrl: null, url: '', status: 'active', date: '2024-01-15' },
    { id: 2, title: 'DelivoApp', category: 'mobile', desc: 'Toshkent shahri uchun yetkazib berish ilovasi.', tech: ['Flutter','Firebase'], imgUrl: null, url: '', status: 'active', date: '2024-02-20' },
    { id: 3, title: 'FinTrack Dashboard', category: 'web', desc: 'Moliyaviy analitika va boshqaruv paneli.', tech: ['Vue.js','Python'], imgUrl: null, url: '', status: 'active', date: '2024-03-10' },
    { id: 4, title: 'MedConnect', category: 'mobile', desc: "Shifokorlar va bemorlarni bog'laydigan platforma.", tech: ['React Native','MongoDB'], imgUrl: null, url: '', status: 'active', date: '2024-04-05' },
    { id: 5, title: 'TechBrand Identity', category: 'design', desc: "IT kompaniyasi uchun to'liq brend identifikatsiyasi.", tech: ['Figma'], imgUrl: null, url: '', status: 'active', date: '2024-04-22' },
    { id: 6, title: 'AgriBot AI', category: 'web', desc: "Qishloq xo'jaligi uchun AI analitika tizimi.", tech: ['Python','TensorFlow'], imgUrl: null, url: '', status: 'draft', date: '2024-05-01' },
  ];
}

function getDemoOrders() {
  return [
    { id: 1, name: 'Jasur Toshmatov', phone: '+998901234567', email: 'jasur@mail.com', service: 'Web Dasturlash', budget: '$1,000 – $5,000', desc: 'Kichik biznes uchun web sayt kerak.', status: 'new', date: '2024-06-01', file: null },
    { id: 2, name: 'Malika Yusupova', phone: '+998907654321', email: 'malika@mail.com', service: 'Mobil Ilovalar', budget: '$5,000 – $15,000', desc: 'Delivery app kerak iOS va Android uchun.', status: 'inprogress', date: '2024-05-28', file: null },
    { id: 3, name: 'Bobur Karimov', phone: '+998991112233', email: 'bobur@mail.com', service: 'UI/UX Dizayn', budget: '$500 – $1,000', desc: 'Kompaniyamiz uchun logo va branding.', status: 'done', date: '2024-05-20', file: null },
  ];
}

function getDemoMessages() {
  return [
    { id: 1, name: 'Sardor Mirzayev', email: 'sardor@mail.com', text: 'Assalomu alaykum, narxlar haqida ma\'lumot olmoqchi edim.', date: '2024-06-02', read: false },
    { id: 2, name: 'Nilufar Hasanova', email: 'nilufar@mail.com', text: 'Sizning xizmatlaringiz bilan tanishib chiqdim, hamkorlik qilish istagi bor.', date: '2024-06-01', read: true },
  ];
}

// ===== SWITCH TAB =====
function switchTab(tabName) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.sidebar-link[data-tab]').forEach(l => l.classList.remove('active'));

  const panel = document.getElementById('tab-' + tabName);
  const link  = document.querySelector(`.sidebar-link[data-tab="${tabName}"]`);
  if (panel) panel.classList.add('active');
  if (link)  link.classList.add('active');

  const titles = { overview:'Dashboard', projects:'Loyihalar', orders:'Buyurtmalar', messages:'Xabarlar', settings:'Sozlamalar' };
  const topbarTitle = document.getElementById('topbarTitle');
  if (topbarTitle) topbarTitle.textContent = titles[tabName] || tabName;

  if (tabName === 'overview')  refreshDashboard();
  if (tabName === 'projects')  renderAdminProjects();
  if (tabName === 'orders')    renderOrders();
  if (tabName === 'messages')  renderMessages();

  // Mobile: close sidebar
  document.getElementById('adminSidebar')?.classList.remove('open');
}
window.switchTab = switchTab;

// ===== DASHBOARD =====
function refreshDashboard() {
  document.getElementById('sc-projects').textContent = projects.length;
  document.getElementById('sc-orders').textContent   = orders.length;
  document.getElementById('sc-msgs').textContent     = messages.length;
  const pending = orders.filter(o => o.status === 'new').length;
  document.getElementById('sc-pending').textContent  = pending;

  // Badges
  const ob = document.getElementById('newOrdersBadge');
  const mb = document.getElementById('newMsgsBadge');
  if (pending > 0) { ob.textContent = pending; ob.classList.add('visible'); }
  else ob.classList.remove('visible');
  const unread = messages.filter(m => !m.read).length;
  if (unread > 0) { mb.textContent = unread; mb.classList.add('visible'); }
  else mb.classList.remove('visible');

  // Recent orders
  const ro = document.getElementById('recentOrders');
  if (ro) {
    const recent = [...orders].sort((a,b) => new Date(b.date)-new Date(a.date)).slice(0,4);
    ro.innerHTML = recent.length ? recent.map(o => `
      <div class="recent-item" onclick="showOrderDetail(${o.id})">
        <div class="recent-item-icon"><i class="fa-solid fa-inbox"></i></div>
        <div class="recent-item-info">
          <div class="recent-item-name">${o.name}</div>
          <div class="recent-item-sub">${o.service}</div>
        </div>
        <span class="order-status ${o.status}">${statusLabel(o.status)}</span>
      </div>
    `).join('') : '<p style="color:var(--text3);font-size:0.85rem;text-align:center;padding:1rem">Buyurtma yo\'q</p>';
  }

  // Recent messages
  const rm = document.getElementById('recentMsgs');
  if (rm) {
    const recent = [...messages].sort((a,b) => new Date(b.date)-new Date(a.date)).slice(0,4);
    rm.innerHTML = recent.length ? recent.map(m => `
      <div class="recent-item" onclick="markMsgRead(${m.id})">
        <div class="recent-item-icon"><i class="fa-solid fa-envelope"></i></div>
        <div class="recent-item-info">
          <div class="recent-item-name">${m.name} ${!m.read ? '🔵' : ''}</div>
          <div class="recent-item-sub">${m.text.substring(0,50)}...</div>
        </div>
        <span class="recent-item-time">${formatDate(m.date)}</span>
      </div>
    `).join('') : '<p style="color:var(--text3);font-size:0.85rem;text-align:center;padding:1rem">Xabar yo\'q</p>';
  }
}

// ===== PROJECTS =====
function renderAdminProjects() {
  const grid = document.getElementById('adminProjectsGrid');
  if (!grid) return;
  grid.innerHTML = projects.length ? projects.map(p => `
    <div class="admin-proj-card">
      ${p.imgUrl
        ? `<img class="admin-proj-img" src="${p.imgUrl}" alt="${p.title}">`
        : `<div class="admin-proj-placeholder"><i class="fa-solid fa-image"></i></div>`}
      <div class="admin-proj-info">
        <h4>${p.title}</h4>
        <p>${p.desc}</p>
        <div class="admin-proj-meta">
          <span class="proj-status ${p.status}">${p.status === 'active' ? 'Aktiv' : 'Qoralama'}</span>
          <div class="proj-actions">
            ${p.url ? `<a href="${p.url}" target="_blank" class="icon-btn" title="Ko'rish"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}
            <button class="icon-btn" onclick="editProject(${p.id})" title="Tahrirlash"><i class="fa-solid fa-pen"></i></button>
            <button class="icon-btn delete" onclick="deleteProject(${p.id})" title="O'chirish"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      </div>
    </div>
  `).join('') : '<p style="color:var(--text3);grid-column:1/-1;text-align:center;padding:2rem">Loyiha yo\'q</p>';
}

function openAddProjectModal() {
  document.getElementById('projFormTitle').textContent = "Loyiha qo'shish";
  document.getElementById('projEditId').value = '';
  document.getElementById('projTitle').value = '';
  document.getElementById('projDesc').value = '';
  document.getElementById('projCategory').value = 'web';
  document.getElementById('projStatus').value = 'active';
  document.getElementById('projTech').value = '';
  document.getElementById('projUrl').value = '';
  document.getElementById('projImgPreview').innerHTML = '';
  document.getElementById('projectFormModal').classList.add('open');
}
window.openAddProjectModal = openAddProjectModal;

function closeProjectFormModal() {
  document.getElementById('projectFormModal').classList.remove('open');
}
window.closeProjectFormModal = closeProjectFormModal;

function editProject(id) {
  const p = projects.find(x => x.id === id);
  if (!p) return;
  document.getElementById('projFormTitle').textContent = 'Loyihani tahrirlash';
  document.getElementById('projEditId').value = id;
  document.getElementById('projTitle').value = p.title;
  document.getElementById('projDesc').value = p.desc;
  document.getElementById('projCategory').value = p.category;
  document.getElementById('projStatus').value = p.status;
  document.getElementById('projTech').value = p.tech.join(', ');
  document.getElementById('projUrl').value = p.url || '';
  document.getElementById('projImgPreview').innerHTML = p.imgUrl
    ? `<img src="${p.imgUrl}" alt="preview">`
    : '';
  document.getElementById('projectFormModal').classList.add('open');
}
window.editProject = editProject;

function saveProject() {
  const title    = document.getElementById('projTitle').value.trim();
  const desc     = document.getElementById('projDesc').value.trim();
  const category = document.getElementById('projCategory').value;
  const status   = document.getElementById('projStatus').value;
  const techRaw  = document.getElementById('projTech').value.trim();
  const url      = document.getElementById('projUrl').value.trim();
  const editId   = document.getElementById('projEditId').value;

  if (!title || !desc) { showToast('Iltimos, nom va tavsifni to\'ldiring.', true); return; }

  const tech = techRaw ? techRaw.split(',').map(s => s.trim()).filter(Boolean) : [];
  const imgPreview = document.querySelector('#projImgPreview img');
  const imgUrl = imgPreview ? imgPreview.src : null;

  if (editId) {
    const idx = projects.findIndex(p => p.id == editId);
    if (idx > -1) {
      projects[idx] = { ...projects[idx], title, desc, category, status, tech, url, imgUrl };
      showToast('Loyiha yangilandi!');
    }
  } else {
    const newP = { id: Date.now(), title, desc, category, status, tech, url, imgUrl, date: new Date().toISOString().split('T')[0] };
    projects.push(newP);
    showToast('Loyiha qo\'shildi!');
  }

  saveProjects();
  // Sync to main site
  localStorage.setItem('ts_admin_projects', JSON.stringify(projects));
  closeProjectFormModal();
  renderAdminProjects();
  refreshDashboard();
}
window.saveProject = saveProject;

function deleteProject(id) {
  if (!confirm('Bu loyihani o\'chirishni xohlaysizmi?')) return;
  projects = projects.filter(p => p.id !== id);
  saveProjects();
  renderAdminProjects();
  refreshDashboard();
  showToast('Loyiha o\'chirildi.');
}
window.deleteProject = deleteProject;

function previewProjImg(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    document.getElementById('projImgPreview').innerHTML = `<img src="${e.target.result}" alt="preview">`;
  };
  reader.readAsDataURL(file);
}
window.previewProjImg = previewProjImg;

// ===== ORDERS =====
function renderOrders() {
  const filter = document.getElementById('orderFilter')?.value || 'all';
  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);
  const tbody = document.getElementById('ordersTableBody');
  if (!tbody) return;

  tbody.innerHTML = filtered.length ? filtered.map((o, i) => `
    <tr>
      <td>${i + 1}</td>
      <td><strong>${o.name}</strong></td>
      <td>${o.phone}</td>
      <td>${o.service}</td>
      <td>${o.budget}</td>
      <td>${formatDate(o.date)}</td>
      <td>
        <select class="status-select" onchange="updateOrderStatus(${o.id}, this.value)">
          <option value="new"        ${o.status==='new'?'selected':''}>Yangi</option>
          <option value="inprogress" ${o.status==='inprogress'?'selected':''}>Jarayonda</option>
          <option value="done"       ${o.status==='done'?'selected':''}>Bajarildi</option>
        </select>
      </td>
      <td>
        <button class="icon-btn" onclick="showOrderDetail(${o.id})" title="Ko'rish"><i class="fa-solid fa-eye"></i></button>
        <button class="icon-btn delete" onclick="deleteOrder(${o.id})" title="O'chirish" style="margin-left:4px"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>
  `).join('') : `<tr><td colspan="8" style="text-align:center;padding:2rem;color:var(--text3)">Buyurtma yo'q</td></tr>`;
}
window.renderOrders = renderOrders;

function updateOrderStatus(id, status) {
  const o = orders.find(x => x.id === id);
  if (o) { o.status = status; saveOrders(); refreshDashboard(); showToast('Status yangilandi!'); }
}
window.updateOrderStatus = updateOrderStatus;

function deleteOrder(id) {
  if (!confirm('Bu buyurtmani o\'chirishni xohlaysizmi?')) return;
  orders = orders.filter(o => o.id !== id);
  saveOrders(); renderOrders(); refreshDashboard();
  showToast('Buyurtma o\'chirildi.');
}
window.deleteOrder = deleteOrder;

function showOrderDetail(id) {
  const o = orders.find(x => x.id === id);
  if (!o) return;
  const content = document.getElementById('orderDetailContent');
  content.innerHTML = `
    <div class="order-detail">
      <span class="order-status ${o.status}" style="align-self:flex-start">${statusLabel(o.status)}</span>
      <h2>${o.name}</h2>
      <div class="detail-row"><span class="detail-label"><i class="fa-solid fa-phone"></i> Telefon:</span><span class="detail-val">${o.phone}</span></div>
      ${o.email ? `<div class="detail-row"><span class="detail-label"><i class="fa-solid fa-envelope"></i> Email:</span><span class="detail-val">${o.email}</span></div>` : ''}
      <div class="detail-row"><span class="detail-label"><i class="fa-solid fa-wrench"></i> Xizmat:</span><span class="detail-val">${o.service}</span></div>
      <div class="detail-row"><span class="detail-label"><i class="fa-solid fa-wallet"></i> Byudjet:</span><span class="detail-val">${o.budget}</span></div>
      <div class="detail-row"><span class="detail-label"><i class="fa-solid fa-calendar"></i> Sana:</span><span class="detail-val">${formatDate(o.date)}</span></div>
      <div>
        <div class="detail-label" style="margin-bottom:6px"><i class="fa-solid fa-align-left"></i> Tavsif:</div>
        <div style="padding:12px;background:var(--surface2);border-radius:10px;font-size:0.88rem;color:var(--text2);line-height:1.6">${o.desc}</div>
      </div>
      <div style="margin-top:0.5rem">
        <label class="detail-label">Status o'zgartirish:</label>
        <select class="status-select" style="margin-top:6px" onchange="updateOrderStatus(${o.id}, this.value)">
          <option value="new"        ${o.status==='new'?'selected':''}>Yangi</option>
          <option value="inprogress" ${o.status==='inprogress'?'selected':''}>Jarayonda</option>
          <option value="done"       ${o.status==='done'?'selected':''}>Bajarildi</option>
        </select>
      </div>
    </div>
  `;
  document.getElementById('orderDetailModal').classList.add('open');
}
window.showOrderDetail = showOrderDetail;

// ===== MESSAGES =====
function renderMessages() {
  const list = document.getElementById('messagesList');
  if (!list) return;
  const sorted = [...messages].sort((a, b) => new Date(b.date) - new Date(a.date));
  list.innerHTML = sorted.length ? sorted.map(m => `
    <div class="msg-card ${m.read ? '' : 'unread'}" id="msg-${m.id}">
      <div class="msg-card-header">
        <span class="msg-name">${m.name} ${!m.read ? '<span style="font-size:0.72rem;color:var(--accent2);background:rgba(108,99,255,0.12);padding:2px 8px;border-radius:5px">Yangi</span>' : ''}</span>
        <span class="msg-time">${formatDate(m.date)}</span>
      </div>
      <div class="msg-email"><i class="fa-solid fa-envelope" style="font-size:0.75rem"></i> ${m.email}</div>
      <div class="msg-text">${m.text}</div>
      <div class="msg-actions">
        ${!m.read ? `<button class="btn-primary" style="padding:6px 14px;font-size:0.8rem" onclick="markMsgRead(${m.id})"><i class="fa-solid fa-check"></i> O'qildi</button>` : ''}
        <a href="mailto:${m.email}" class="btn-outline" style="padding:6px 14px;font-size:0.8rem"><i class="fa-solid fa-reply"></i> Javob berish</a>
        <button class="icon-btn delete" onclick="deleteMsg(${m.id})" title="O'chirish"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>
  `).join('') : '<p style="color:var(--text3);text-align:center;padding:2rem">Xabar yo\'q</p>';
}

function markMsgRead(id) {
  const m = messages.find(x => x.id === id);
  if (m) { m.read = true; saveMessages(); renderMessages(); refreshDashboard(); }
}
window.markMsgRead = markMsgRead;

function deleteMsg(id) {
  messages = messages.filter(m => m.id !== id);
  saveMessages(); renderMessages(); refreshDashboard();
  showToast('Xabar o\'chirildi.');
}
window.deleteMsg = deleteMsg;

// ===== SETTINGS =====
function saveSettings() {
  const email = document.getElementById('settingsEmail').value.trim();
  const pass  = document.getElementById('settingsPass').value;
  if (!email) { showToast('Email kiriting', true); return; }
  localStorage.setItem('ts_admin_settings', JSON.stringify({ email, pass }));
  showToast('Sozlamalar saqlandi!');
}
window.saveSettings = saveSettings;

function saveBotSettings() {
  const token  = document.getElementById('botToken').value.trim();
  const chatId = document.getElementById('chatId').value.trim();
  localStorage.setItem('ts_bot_settings', JSON.stringify({ token, chatId }));
  showToast('Bot sozlamalari saqlandi!');
}
window.saveBotSettings = saveBotSettings;

function clearAllData() {
  if (!confirm('Barcha buyurtmalar va xabarlarni o\'chirishni xohlaysizmi? Bu amalni qaytarib bo\'lmaydi!')) return;
  orders = []; messages = [];
  saveOrders(); saveMessages();
  refreshDashboard();
  showToast('Ma\'lumotlar tozalandi.');
}
window.clearAllData = clearAllData;

// ===== HELPERS =====
function statusLabel(s) {
  const labels = { new: 'Yangi', inprogress: 'Jarayonda', done: 'Bajarildi' };
  return labels[s] || s;
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('uz-UZ', { year:'numeric', month:'short', day:'numeric' });
}

function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isPass = input.type === 'password';
  input.type = isPass ? 'text' : 'password';
  const icon = btn.querySelector('i');
  if (icon) icon.className = isPass ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
}
window.togglePassword = togglePassword;

function showToast(msg, isError = false) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  if (!toast || !toastMsg) return;
  toastMsg.textContent = msg;
  toast.className = 'toast' + (isError ? ' error' : '');
  const icon = toast.querySelector('i');
  if (icon) icon.className = isError ? 'fa-solid fa-circle-xmark' : 'fa-solid fa-check-circle';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}
