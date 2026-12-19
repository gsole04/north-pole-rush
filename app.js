// ============================================================
// APP.JS — lògica de l'aplicació
// ------------------------------------------------------------
// Aquest fitxer NO s'hauria de tocar per canviar el pla.
// Tots els textos i tasques viuen a plan-data.js.
// ============================================================

const ANCHOR = new Date(ANCHOR_DATE + "T00:00:00");

function computeCycle(date) {
  const msPerWeek = 7 * 24 * 60 * 60 * 1000;
  const diffWeeks = Math.floor((date - ANCHOR) / msPerWeek);
  const weekInCycle = (((diffWeeks % 4) + 4) % 4) + 1;
  const cycleIndex = Math.floor(diffWeeks / 4);
  const torn = ((((cycleIndex % 2) + 2) % 2) === 0) ? 1 : 2;
  const monthInCycle = (((cycleIndex % 6) + 6) % 6) + 1;
  return { weekInCycle, torn, monthInCycle };
}

function rotativaContentFor(t, weekInCycle, torn, monthInCycle) {
  if (weekInCycle === 4) {
    const item = t.cicle[monthInCycle];
    return `<b>${t.rot[4].title}</b> — ${item.trim} (${item.trimTime}) + ${item.sem} (${item.semTime})`;
  }
  const r = t.rot[weekInCycle];
  const desc = (torn === 1) ? r.t1 : r.t2;
  return `<b>${r.title}</b> — ${desc}`;
}

function renderFixedList(t, rotativaContent) {
  const ul = document.getElementById('fixedList');
  ul.innerHTML = t.fixed.map(([time, title, desc]) => {
    const content = (title === t.fixed[6][1]) ? rotativaContent : `<b>${title}</b> — ${desc}`;
    return `<li><span class="time">${time}</span><span>${content}</span></li>`;
  }).join('');
}

function renderFullPlan(t) {
  document.getElementById('fullPlanToggle').textContent = t.fullPlanToggle;
  document.getElementById('fixedFullHeader').textContent = t.fixedFullHeader;
  document.getElementById('rotativaFullHeader').textContent = t.rotativaFullHeader;
  document.getElementById('cicleFullHeader').textContent = t.cicleFullHeader;

  const fixedFullUl = document.getElementById('fixedFullList');
  fixedFullUl.innerHTML = t.fixed.map(([time, title, desc]) =>
    `<li><span class="time">${time}</span><span><b>${title}</b> — ${desc}</span></li>`
  ).join('');

  const rotUl = document.getElementById('rotativaFullList');
  rotUl.innerHTML = [1, 2, 3].map(w => {
    const r = t.rot[w];
    return `<li><span class="time">${t.colSetmana} ${w}</span><span><b>${r.title}</b><br>
      <i>${t.colTorn1}:</i> ${r.t1}<br><i>${t.colTorn2}:</i> ${r.t2}</span></li>`;
  }).join('') + `<li><span class="time">${t.colSetmana} 4</span><span><b>${t.rot[4].title}</b> — ${t.cicleFullHeader}</span></li>`;

  const table = document.getElementById('cicleFullTable');
  const rows = [1, 2, 3, 4, 5, 6].map(m => {
    const item = t.cicle[m];
    return `<tr><td>${m}</td><td>${item.trim} (${item.trimTime})</td><td>${item.sem} (${item.semTime})</td></tr>`;
  }).join('');
  table.innerHTML = `<tr><th>${t.colMes}</th><th>${t.colTrim}</th><th>${t.colSem}</th></tr>${rows}`;
}

function render() {
  const lang = document.getElementById('langpick').value;
  const t = PLAN_DATA[lang];
  const dateStr = document.getElementById('datepick').value;
  const date = new Date(dateStr + "T00:00:00");
  const { weekInCycle, torn, monthInCycle } = computeCycle(date);

  document.getElementById('pageTitle').textContent = t.pageTitle;
  document.getElementById('subtitle').textContent = t.subtitle;
  document.getElementById('dayLabel').textContent = t.dayLabel;
  document.getElementById('langLabel').textContent = t.langLabel;
  document.getElementById('fixedHeader').textContent = t.fixedHeader;
  document.getElementById('footer').textContent = t.footer;

  const dateLabel = date.toLocaleDateString(t.locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const tag = t.weekTag.replace('{week}', weekInCycle).replace('{date}', dateLabel);
  document.getElementById('weekTag').textContent = tag;

  const rotativaContent = rotativaContentFor(t, weekInCycle, torn, monthInCycle);
  renderFixedList(t, rotativaContent);
  renderFullPlan(t);
}

const input = document.getElementById('datepick');
const today = new Date();
input.value = today.toISOString().slice(0, 10);
document.getElementById('langpick').addEventListener('change', render);
input.addEventListener('change', render);
render();
