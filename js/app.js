/* ============================================================
   中学受験サポート - 画面ロジック（ブラウザ内だけで動きます）
   ============================================================ */

const HOME_KEY = "jh-exam-home-v2";
const view = document.getElementById("view");

/* ---------- 共通ヘルパー ---------- */
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const WD = ["日", "月", "火", "水", "木", "金", "土"];
function parseDate(str) { const d = new Date(str + "T00:00:00"); return isNaN(d) ? null : d; }
function fmtDate(str, withYear = true) {
  const d = parseDate(str);
  if (!d) return esc(str);
  return `${withYear ? d.getFullYear() + "年" : ""}${d.getMonth() + 1}月${d.getDate()}日（${WD[d.getDay()]}）`;
}
function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function fmtYen(n) { return n == null ? "—" : Number(n).toLocaleString("ja-JP") + "円"; }
function daysUntil(dateStr) {
  const t = parseDate(todayStr()), d = parseDate(dateStr);
  return Math.round((d - t) / 86400000);
}
const TIER = {
  "挑戦": { cls: "t-challenge", desc: "挑戦校" },
  "相応": { cls: "t-match", desc: "実力相応校" },
  "安全": { cls: "t-safe", desc: "安全校" }
};

/* ---------- 設定（ルート検索の出発駅） ---------- */
function loadHome() {
  try { const h = JSON.parse(localStorage.getItem(HOME_KEY)); if (h && h.stationName) return h; } catch (e) {}
  return { ...DEFAULT_HOME };
}
let HOME = loadHome();
function routeUrl(s) {
  return "https://www.google.com/maps/dir/?api=1&travelmode=transit&origin=" +
    encodeURIComponent(HOME.stationName) + "&destination=" + encodeURIComponent(s.access.address);
}

/* ---------- 予定（カレンダー連携） ---------- */
function allEvents() {
  const list = [];
  SCHOOLS.forEach((s) => (s.events || []).forEach((e, i) =>
    list.push({ ...e, school: s, uid: `${s.id}-${e.date}-${i}` })));
  return list.sort((a, b) => (a.date + (a.start || "")).localeCompare(b.date + (b.start || "")));
}
function upcomingEvents() { const t = todayStr(); return allEvents().filter((e) => e.date >= t); }

function addMinutes(hhmm, min) {
  const [h, m] = hhmm.split(":").map(Number);
  const t = h * 60 + m + min;
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function endOf(e) { return e.end || addMinutes(e.start, 60); }
function evTitle(e) { return `【${e.school.short}】${e.title}`; }
function evDetails(e) {
  const lines = [];
  if (e.note) lines.push(e.note);
  if (!e.end) lines.push("※終了時刻は学校の案内に書かれていません（仮に1時間で登録）。");
  lines.push("必ず学校の公式サイトで最新情報を確認してください: " + e.school.eventUrl);
  return lines.join("\n");
}
/* Googleカレンダーの「予定を追加」画面を開くリンク */
function gcalUrl(e) {
  const d = e.date.replace(/-/g, "");
  const st = e.start.replace(":", "") + "00", en = endOf(e).replace(":", "") + "00";
  const p = new URLSearchParams({
    action: "TEMPLATE", text: evTitle(e), dates: `${d}T${st}/${d}T${en}`, ctz: "Asia/Tokyo",
    details: evDetails(e), location: e.place || ""
  });
  return "https://calendar.google.com/calendar/render?" + p.toString();
}
/* .ics（iPhone・Googleカレンダー共通の予定ファイル） */
function icsEscape(s) { return String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n"); }
function toUtcStamp(dateStr, hhmm) {
  const [y, mo, d] = dateStr.split("-").map(Number); const [h, mi] = hhmm.split(":").map(Number);
  const t = new Date(Date.UTC(y, mo - 1, d, h - 9, mi)); // 日本時間 → UTC
  return t.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}
function buildIcs(events) {
  const now = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const out = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//jh-exam-support//JA", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
  events.forEach((e) => {
    out.push("BEGIN:VEVENT", `UID:${e.uid}@jh-exam-support`, `DTSTAMP:${now}`,
      `DTSTART:${toUtcStamp(e.date, e.start)}`, `DTEND:${toUtcStamp(e.date, endOf(e))}`,
      `SUMMARY:${icsEscape(evTitle(e))}`, `DESCRIPTION:${icsEscape(evDetails(e))}`,
      `LOCATION:${icsEscape(e.place)}`, "END:VEVENT");
  });
  out.push("END:VCALENDAR");
  return out.join("\r\n");
}
function downloadIcs(events, filename) {
  const blob = new Blob([buildIcs(events)], { type: "text/calendar;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function eventCard(e, showSchool = true) {
  const left = daysUntil(e.date);
  const when = `${fmtDate(e.date)} ${esc(e.start)}${e.end ? "〜" + esc(e.end) : "〜"}`;
  const soon = left === 0 ? "今日" : left > 0 ? `あと${left}日` : "終了";
  return `
    <div class="ev">
      <div class="ev-date"><span class="ev-m">${parseDate(e.date).getMonth() + 1}月</span><span class="ev-d">${parseDate(e.date).getDate()}</span><span class="ev-w">${WD[parseDate(e.date).getDay()]}</span></div>
      <div class="ev-body">
        <div class="ev-top">${showSchool ? `<span class="chip ${TIER[e.school.tier].cls}">${esc(e.school.short)}</span>` : ""}<span class="chip kind">${esc(e.kind)}</span><span class="soon">${soon}</span></div>
        <div class="ev-title">${esc(e.title)}</div>
        <div class="ev-when">${when}</div>
        ${e.note ? `<div class="ev-note">${esc(e.note)}</div>` : ""}
        <div class="ev-actions">
          <a class="btn sm" href="${esc(gcalUrl(e))}" target="_blank" rel="noopener">Googleカレンダーに追加</a>
          <button class="btn sm ghost" data-ics="${esc(e.uid)}">iPhone等（.ics）</button>
        </div>
      </div>
    </div>`;
}
function bindIcsButtons() {
  view.querySelectorAll("[data-ics]").forEach((b) => b.addEventListener("click", () => {
    const e = allEvents().find((x) => x.uid === b.dataset.ics);
    if (e) downloadIcs([e], `${e.uid}.ics`);
  }));
}

/* ---------- 学校一覧 ---------- */
function levelPanel() {
  const j = STUDENT.latestJudge;
  return `
    <section class="panel level">
      <div class="level-head">いまの位置（${esc(j.month)}・${esc(j.name)}）</div>
      <div class="level-nums">
        <div><span class="big">${j.four}</span><span class="lbl">4科偏差値</span></div>
        <div><span class="big">${j.two}</span><span class="lbl">2科偏差値</span></div>
        <div><span class="big">${STUDENT.examYear}<small>年1月</small></span><span class="lbl">受験</span></div>
      </div>
      <p class="muted">${esc(STUDENT.scaleNote)}</p>
    </section>`;
}
function gapBar(line, me) {
  // 20%〜80%ラインの帯と、自分の位置を表示
  const lo = Math.min(line.p20, me) - 3, hi = Math.max(line.p80, me) + 3;
  const pos = (v) => ((v - lo) / (hi - lo)) * 100;
  return `
    <div class="gap">
      <div class="gap-track">
        <div class="gap-band b20" style="left:${pos(line.p20)}%;width:${pos(line.p50) - pos(line.p20)}%"></div>
        <div class="gap-band b50" style="left:${pos(line.p50)}%;width:${pos(line.p80) - pos(line.p50)}%"></div>
        <div class="gap-me" style="left:${pos(me)}%"><span>${me}</span></div>
      </div>
      <div class="gap-legend"><span>20% ${line.p20}</span><span>50% ${line.p50}</span><span>80% ${line.p80}</span></div>
    </div>`;
}
function schoolCard(s) {
  const next = (s.events || []).filter((e) => e.date >= todayStr())[0];
  const line = s.judge.lines[0];
  return `
    <a class="card" href="#/s/${esc(s.id)}">
      <div class="card-head">
        <span class="chip ${TIER[s.tier].cls}">${TIER[s.tier].desc}</span>
        <span class="chip plain">${esc(s.type)}</span>
      </div>
      <h2>${esc(s.name)}</h2>
      ${line
        ? `<div class="judge-mini">${esc(line.round)}（${esc(line.subjects)}）: 50%ライン <b>${line.p50}</b>／今の合格可能性 <b>${esc(line.chance)}</b></div>${gapBar(line, STUDENT.latestJudge.two)}`
        : `<div class="judge-mini">${esc(s.judge.eikohList || s.judge.other)}</div>`}
      <div class="card-foot">
        ${next ? `<span>次の予定: ${fmtDate(next.date, false)} ${esc(next.title)}</span>` : `<span class="muted">次の予定: 2027年分は未発表</span>`}
        <span class="arrow">›</span>
      </div>
    </a>`;
}
function renderList() {
  const order = { "挑戦": 0, "相応": 1, "安全": 2 };
  const schools = [...SCHOOLS].sort((a, b) => order[a.tier] - order[b.tier]);
  view.innerHTML = levelPanel() + `<div class="cards">${schools.map(schoolCard).join("")}</div>`;
}

/* ---------- 学校の詳細 ---------- */
function renderDetail(id) {
  const s = SCHOOLS.find((x) => x.id === id);
  if (!s) { location.hash = "#/"; return; }
  const up = (s.events || []).map((e, i) => ({ ...e, school: s, uid: `${s.id}-${e.date}-${i}` })).filter((e) => e.date >= todayStr());
  view.innerHTML = `
    <a class="back" href="#/">‹ 学校一覧</a>
    <section class="hero">
      <div class="card-head"><span class="chip ${TIER[s.tier].cls}">${TIER[s.tier].desc}</span><span class="chip plain">${esc(s.type)}</span></div>
      <h1>${esc(s.name)}</h1>
      <p class="muted">${esc(s.capacity)}</p>
      <div class="hero-links">
        <a class="btn sm" href="${esc(s.url)}" target="_blank" rel="noopener">公式サイト</a>
        <a class="btn sm ghost" href="${esc(routeUrl(s))}" target="_blank" rel="noopener">${esc(HOME.stationName)}からの行き方</a>
      </div>
    </section>

    <section class="panel">
      <h3>栄光の判定（息子さん 2科${STUDENT.latestJudge.two}・4科${STUDENT.latestJudge.four}）</h3>
      <p class="muted">${esc(s.judge.source)}</p>
      ${s.judge.lines.map((l) => `
        <div class="judge-row">
          <div><b>${esc(l.round)}</b>（${esc(l.subjects)}） 合格可能性 <b>${esc(l.chance)}</b></div>
          ${gapBar(l, STUDENT.latestJudge.two)}
        </div>`).join("")}
      ${s.judge.eikohList ? `<p>${esc(s.judge.eikohList)}</p>` : ""}
      ${s.judge.other ? `<p class="muted">参考: ${esc(s.judge.other)}</p>` : ""}
    </section>

    <section class="panel">
      <h3>これからの予定</h3>
      ${up.length ? up.map((e) => eventCard(e, false)).join("") : `<p class="muted">2027年の予定はまだ発表されていません。</p>`}
      <h4>去年（2026年）の行事・今年の目安</h4>
      <ul class="plain-list">${s.lastYear.map((l) => `<li><b>${esc(l.when)}</b> ${esc(l.what)}</li>`).join("")}</ul>
      <a class="link" href="${esc(s.eventUrl)}" target="_blank" rel="noopener">学校のイベントページを見る ›</a>
    </section>

    <section class="panel">
      <h3>入試日程</h3>
      <div class="notice">息子さんが受ける2029年1月入試の日程は未発表です。下は2027年1月入試の日程（参考）です。</div>
      <div class="table-wrap"><table>
        <thead><tr><th>回</th><th>日にち</th><th>時間</th><th>科目</th><th>募集</th><th>発表</th></tr></thead>
        <tbody>${s.exams2027.map((x) => `<tr><td>${esc(x.name)}</td><td>${fmtDate(x.date, false)}</td><td>${esc(x.time)}</td><td>${esc(x.subjects)}</td><td>${esc(x.capacity)}</td><td>${esc(x.result)}</td></tr>`).join("")}</tbody>
      </table></div>
      <p class="muted">${esc(s.examNote)}</p>
    </section>

    <section class="panel">
      <h3>アクセス</h3>
      <p>${esc(s.access.address)}</p>
      <ul class="plain-list">${s.access.lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
    </section>

    <section class="panel">
      <h3>費用と特色</h3>
      <div class="fees"><div><span class="lbl">入学時</span><b>${fmtYen(s.fees.entrance)}</b></div><div><span class="lbl">初年度の目安</span><b>${fmtYen(s.fees.firstYear)}</b></div></div>
      <p class="muted">${esc(s.fees.note)}</p>
      <ul class="plain-list">${s.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
    </section>`;
  bindIcsButtons();
  window.scrollTo(0, 0);
}

/* ---------- 予定（カレンダー） ---------- */
function renderPlan() {
  const up = upcomingEvents();
  view.innerHTML = `
    <section class="panel">
      <h3>これからの予定（発表済み）</h3>
      <p class="muted">ボタンを押すと、自分のカレンダーに1件ずつ追加できます。まとめて入れるときは下の「全部まとめて」を使ってください。</p>
      ${up.length ? `<button class="btn wide" id="icsAll">全部まとめて（.ics・${up.length}件）</button>` : ""}
    </section>
    ${up.length ? up.map((e) => eventCard(e)).join("") : `<p class="muted pad">発表済みの予定はありません。</p>`}
    <section class="panel">
      <h3>まだ発表されていない予定</h3>
      <p class="muted">文化祭や夏の説明会は、2027年の日程がまだ出ていません。去年の時期を目安にしてください。</p>
      ${SCHOOLS.map((s) => `<h4>${esc(s.short)}</h4><ul class="plain-list">${s.lastYear.map((l) => `<li><b>${esc(l.when)}</b> ${esc(l.what)}</li>`).join("")}</ul>`).join("")}
    </section>`;
  const b = document.getElementById("icsAll");
  if (b) b.addEventListener("click", () => downloadIcs(up, "jhs-events.ics"));
  bindIcsButtons();
}

/* ---------- 成績と設定 ---------- */
function renderMe() {
  view.innerHTML = `
    ${levelPanel()}
    <section class="panel">
      <h3>アタックテストの推移</h3>
      <div class="table-wrap"><table>
        <thead><tr><th>回</th><th>国</th><th>算</th><th>社</th><th>理</th><th>2科</th><th>4科</th></tr></thead>
        <tbody>${STUDENT.history.map((h) => `<tr><td>${esc(h.name)}<br><small>${esc(h.month)}</small></td>${["kokugo", "sansu", "shakai", "rika", "two", "four"].map((k) => `<td>${h[k] == null ? "—" : h[k]}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>
      ${STUDENT.history.filter((h) => h.note).map((h) => `<p class="muted">${esc(h.name)}: ${esc(h.note)}</p>`).join("")}
    </section>
    <section class="panel">
      <h3>設定</h3>
      <label class="field">行き方を調べるときの出発駅
        <input id="homeName" value="${esc(HOME.stationName)}" />
      </label>
      <button class="btn" id="saveHome">保存</button>
      <p class="muted">この設定はこの端末だけに保存されます。</p>
    </section>`;
  document.getElementById("saveHome").addEventListener("click", () => {
    const v = document.getElementById("homeName").value.trim();
    if (!v) return;
    HOME = { stationName: v };
    localStorage.setItem(HOME_KEY, JSON.stringify(HOME));
    alert("保存しました");
  });
}

/* ---------- 画面の切り替え ---------- */
function route() {
  const h = location.hash || "#/";
  let tab = "list";
  if (h.startsWith("#/s/")) renderDetail(decodeURIComponent(h.slice(4)));
  else if (h === "#/plan") { tab = "plan"; renderPlan(); }
  else if (h === "#/me") { tab = "me"; renderMe(); }
  else renderList();
  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === tab));
}
window.addEventListener("hashchange", route);
route();
