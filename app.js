const todayEl = document.getElementById('today');
const membershipState = document.getElementById('membershipState');
const visitsState = document.getElementById('visitsState');
const membershipRows = document.getElementById('membershipRows');
const visitRows = document.getElementById('visitRows');
const stats = document.getElementById('stats');
const typeFilter = document.getElementById('typeFilter');
const searchInput = document.getElementById('search');
const resetBtn = document.getElementById('resetFilters');
const sidebar = document.getElementById('sidebar');

document.getElementById('toggleSidebar').addEventListener('click', () => {
  sidebar.classList.toggle('open');
});

todayEl.textContent = new Date().toLocaleDateString('ar-EG');

const state = {
  search: '',
  type: 'all',
  data: {
    memberships: [
      { id: 1, name: 'غدير القصير', phone: '0791839104', from: '2026-03-03', to: '2026-04-04', fee: 10, paid: 0, visitsLeft: null },
      { id: 2, name: 'رغد العيسى', phone: '0788081032', from: '2026-03-05', to: '2026-04-05', fee: 20, paid: 20, visitsLeft: null }
    ],
    visits: [
      { id: 1, name: 'عبير نادر', phone: '0798597940', from: '2026-03-11', to: '2026-04-11', fee: 15, paid: 15, visitsLeft: 2 },
      { id: 2, name: 'لورا ابو عياش', phone: '0791033083', from: '2026-03-10', to: '2026-04-10', fee: 15, paid: 15, visitsLeft: 1 },
      { id: 3, name: 'غرام عامر', phone: '—', from: '2026-03-09', to: '2026-04-09', fee: 15, paid: 15, visitsLeft: 1 },
      { id: 4, name: 'سهاد العكري', phone: '—', from: '2026-03-09', to: '2026-04-10', fee: 20, paid: 20, visitsLeft: 3 }
    ]
  }
};

function safeText(v) {
  return String(v ?? '').replace(/[<>&"']/g, (ch) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' })[ch]);
}

function renderStats() {
  const m = state.data.memberships;
  const v = state.data.visits;
  const active = m.length + v.length;
  const debts = [...m, ...v].reduce((sum, row) => sum + Math.max(0, row.fee - row.paid), 0);
  const paid = [...m, ...v].reduce((sum, row) => sum + row.paid, 0);
  const todayVisits = v.reduce((sum, row) => sum + row.visitsLeft, 0);

  const items = [
    ['المشتركين الفعالين', active, 'green'],
    ['إجمالي الديون', debts.toFixed(2), 'orange'],
    ['المبالغ المحصلة', paid.toFixed(2), 'blue'],
    ['الزيارات المتبقية', todayVisits, 'purple']
  ];

  stats.innerHTML = items
    .map(([label, value, color]) => `<article class="stat ${color}"><h3>${safeText(label)}</h3><div class="value">${safeText(value)}</div></article>`)
    .join('');
}

function renderTable(rows, target, stateEl, isVisits) {
  const filterSearch = state.search.trim().toLowerCase();
  const filtered = rows.filter((row) => {
    if (!filterSearch) return true;
    return row.name.toLowerCase().includes(filterSearch) || row.phone.includes(filterSearch);
  });

  if (!filtered.length) {
    target.parentElement.hidden = true;
    stateEl.hidden = false;
    stateEl.className = 'state empty';
    stateEl.textContent = 'لا توجد نتائج مطابقة للبحث الحالي.';
    return;
  }

  target.innerHTML = filtered
    .map((row) => {
      const remaining = isVisits ? row.visitsLeft : (row.fee - row.paid).toFixed(2);
      return `
      <tr>
        <td>${safeText(row.id)}</td>
        <td>${safeText(row.name)}</td>
        <td>${safeText(row.phone)}</td>
        <td>${safeText(row.from)}</td>
        <td>${safeText(row.to)}</td>
        <td>${safeText(row.fee.toFixed(2))}</td>
        <td>${safeText(row.paid.toFixed(2))}</td>
        <td>${safeText(remaining)}</td>
      </tr>`;
    })
    .join('');

  stateEl.hidden = true;
  target.parentElement.hidden = false;
}

function render() {
  renderStats();

  const showMembership = state.type === 'all' || state.type === 'membership';
  const showVisits = state.type === 'all' || state.type === 'visits';

  if (showMembership) {
    membershipState.className = 'state';
    membershipState.textContent = 'جاري عرض البيانات...';
    renderTable(state.data.memberships, membershipRows, membershipState, false);
  } else {
    membershipRows.parentElement.hidden = true;
    membershipState.hidden = false;
    membershipState.className = 'state empty';
    membershipState.textContent = 'تم إخفاء هذا القسم حسب الفلتر.';
  }

  if (showVisits) {
    visitsState.className = 'state';
    visitsState.textContent = 'جاري عرض البيانات...';
    renderTable(state.data.visits, visitRows, visitsState, true);
  } else {
    visitRows.parentElement.hidden = true;
    visitsState.hidden = false;
    visitsState.className = 'state empty';
    visitsState.textContent = 'تم إخفاء هذا القسم حسب الفلتر.';
  }
}

searchInput.addEventListener('input', (event) => {
  state.search = event.target.value.slice(0, 100);
  render();
});

typeFilter.addEventListener('change', (event) => {
  state.type = event.target.value;
  render();
});

resetBtn.addEventListener('click', () => {
  state.search = '';
  state.type = 'all';
  searchInput.value = '';
  typeFilter.value = 'all';
  render();
});

setTimeout(render, 300);
