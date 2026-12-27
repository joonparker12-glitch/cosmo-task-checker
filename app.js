const $ = id => document.getElementById(id);
const local = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const opt = (v, t) => new Option(t, v);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
// Remembered on this device only. The team code is never stored.
const load = k => { try { return JSON.parse(localStorage.getItem("cosmo-" + k)); } catch { return null; } };
const save = (k, v) => { try { localStorage.setItem("cosmo-" + k, JSON.stringify(v)); } catch {} };
const today = () => local(new Date());
const daysUntil = d => Math.round((new Date(d + "T12:00") - new Date(today() + "T12:00")) / 864e5);
const nice = d => new Date(d + "T12:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
const when = n => n < -1 ? `${-n} days overdue` : n === -1 ? "1 day overdue" : n === 0 ? "due today" : n === 1 ? "due tomorrow" : `${n} days left`;
const sentKey = () => "checked-" + $("member").value;
const mine = () => TASKS.filter(t => t.owner === $("member").value || (t.with || []).includes($("member").value)).sort((a, b) => a.due.localeCompare(b.due));
const tone = t => (load(sentKey()) || []).includes(t.id) ? "green" : daysUntil(t.due) < 0 ? "red" : daysUntil(t.due) <= 3 ? "amber" : "";

// ---------- delegation chain: captain -> leads -> members
const isLead = n => n === TEAM.captain || !!TEAM.leads[n];
const leadFor = n => Object.keys(TEAM.leads).find(l => TEAM.leads[l].crew.includes(n) && TEAM.leads[l].boss === TEAM.captain)
  || Object.keys(TEAM.leads).find(l => TEAM.leads[l].crew.includes(n)) || TEAM.captain;
for (const t of TASKS) { t.orig = t.owner; if (!t.lead) t.lead = TEAM.leads[t.owner] ? t.owner : leadFor(t.owner); }
function setChecker(t) {
  if (!t.id.startsWith("P")) return;                       // older tasks keep the checker they were given
  t.checker = t.owner === t.lead ? (TEAM.leads[t.lead] ? TEAM.leads[t.lead].boss : TEAM.captain) : t.lead;
}
TASKS.forEach(setChecker);
const DELEG = load("deleg") || {};
// A hand-out counts if the person who made it may assign that task: the captain, the task's lead, or the lead who holds it now.
function allowed(d, t) {
  if (!t || !ROSTER.includes(d.to)) return false;
  if (d.by === TEAM.captain) return true;
  return (d.by === t.lead || (d.by === t.ownerBefore && TEAM.leads[d.by])) && crewOf(d.by).includes(d.to);
}
function applyDeleg() {
  for (const t of TASKS) { t.owner = t.orig; }
  const list = Object.values(DELEG).sort((a, b) => String(a.at).localeCompare(String(b.at)));
  for (const d of list) { const t = TASKS.find(x => x.id === d.task); if (!t) continue; t.ownerBefore = t.owner; if (allowed(d, t)) t.owner = d.to; }
  TASKS.forEach(setChecker);
}
applyDeleg();
async function pullDeleg() {
  if (!SCRIPT_URL) return;
  try {
    const r = await (await fetch(SCRIPT_URL + "?action=delegations")).json();
    if (!r.ok) return;
    for (const k of Object.keys(DELEG)) delete DELEG[k];
    for (const d of r.delegations) DELEG[d.task] = d;          // newest row per task wins
    save("deleg", DELEG); applyDeleg(); fillMember();
  } catch { /* offline or backend not updated yet: keep the last copy */ }
}

const names = [...ROSTER].sort();
$("member").append(opt("", "Choose your name"), ...names.map(n => opt(n, n)));
$("date").value = today();

const tabs = [...document.querySelectorAll("[role=tab]")];
function show(id, focus) {
  for (const t of tabs) {
    const on = t.id === id;
    t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
    $(t.getAttribute("aria-controls")).hidden = !on;
    if (on && focus) t.focus();
  }
  document.querySelector(".send").hidden = id === "t-guide" || id === "t-lead" || id === "t-team";
}
tabs.forEach((t, i) => {
  t.onclick = () => { show(t.id); if (scrollY > 250) $("main").scrollIntoView(); };
  t.onkeydown = e => {
    const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (n === undefined) return;
    e.preventDefault(); show(tabs[(n + tabs.length) % tabs.length].id, true);
  };
});

function note(kind, title, text) { const n = el("div", "note " + kind); n.append(el("strong", "", title), el("span", "", text)); return n; }
function howTo(t) {
  const [, done, proof] = GUIDES[t.id] || ["", "Ask your checker what finished looks like.", "A photo or note."];
  const box = el("div");
  for (const [k, v] of [["Done when: ", done], ["Send as proof: ", proof], ["Then: ", `tick "Ready for a check" so ${t.checker} can review it.`]]) {
    const p = el("p"); p.append(el("strong", "", k), v); box.append(p);
  }
  return box;
}
function card(t) {
  const k = tone(t), c = el("article", "card " + k), team = (GUIDES[t.id] || ["Team"])[0];
  c.append(el("span", "tag", team), el("span", "tag " + k, k === "green" ? "Check requested" : when(daysUntil(t.due))));
  c.append(el("p", "title", t.task), el("p", "hint", `Deadline: ${nice(t.due)} · Checker: ${t.checker}` + (t.lead && t.lead !== t.owner ? ` · From: ${t.lead}` : "")));
  if (t.owner === $("member").value && isLead(t.owner) && t.lead === t.owner && crewOf(t.owner).length) {
    const h = el("button", "pill secondary", "Hand this out (Leads tab)"); h.type = "button";
    h.onclick = () => { show("t-lead", true); $("main").scrollIntoView(); };
    c.append(h);
  }
  const d = el("details"); d.append(el("summary", "", "How to finish this"), howTo(t));
  const b = el("button", "pill secondary", "Send update on this task"); b.type = "button";
  b.onclick = () => { $("task").value = t.id; $("task").onchange(); show("t-update", true); $("main").scrollIntoView(); };
  c.append(d, b); return c;
}
function renderTasks() {
  const list = mine(), name = $("member").value;
  $("list").replaceChildren(); $("remind").replaceChildren();
  $("ics").hidden = !name;
  if (!name) {
    $("list").append(el("p", "", "Pick your name above."));
    $("remind").append(note("", "Start here", "Pick your name to see your deadlines."));
  } else {
    const open = list.filter(t => tone(t) !== "green");
    const late = open.filter(t => daysUntil(t.due) < 0), soon = open.filter(t => daysUntil(t.due) >= 0 && daysUntil(t.due) <= 3);
    const say = ts => ts.map(t => `${t.task} (${nice(t.due)})`).join("; ");
    if (late.length) $("remind").append(note("red", `${late.length} past deadline`, say(late)));
    if (soon.length) $("remind").append(note("amber", `${soon.length} due in the next 3 days`, say(soon)));
    if (!late.length && !soon.length) {
      const n = open.find(t => daysUntil(t.due) >= 0);
      $("remind").append(note("green", "Nothing urgent", n ? `Next: ${n.task} (${nice(n.due)})` : "No open deadlines. Claim a Flex Crew role below so you keep contributing."));
    }
    const groups = [["Past deadline", t => tone(t) !== "green" && daysUntil(t.due) < 0], ["Due in the next 7 days", t => tone(t) !== "green" && daysUntil(t.due) >= 0 && daysUntil(t.due) <= 7],
      ["Later", t => tone(t) !== "green" && daysUntil(t.due) > 7], ["Check requested", t => tone(t) === "green"]];
    for (const [title, test] of groups) { const g = list.filter(test); if (g.length) $("list").append(el("h3", "", title), ...g.map(card)); }
  }
  const urgent = name ? list.filter(t => tone(t) !== "green" && daysUntil(t.due) <= 3).length : 0;
  $("b-tasks").hidden = !urgent; $("b-tasks").textContent = urgent;
}

const short = d => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
let week, grid;
for (let d = new Date(today() + "T12:00"); local(d) <= LAST_DATE; d.setDate(d.getDate() + 1)) {
  const mon = new Date(d); mon.setDate(d.getDate() - (d.getDay() + 6) % 7);
  if (local(mon) !== week) {
    const box = el("details"); box.open = !week; week = local(mon);
    grid = el("div", "days");
    const row = el("div");
    const g = grid;
    for (const v of ["Yes", "No"]) {
      const b = el("button", "pill secondary", "All " + v); b.type = "button";
      b.onclick = () => { g.querySelectorAll("select").forEach(s => s.value = v); renderAvail(); };
      row.append(b);
    }
    row.style.marginBottom = "14px";
    box.append(el("summary", "", "Week of " + short(mon)), row, grid); $("avail").append(box);
  }
  const l = el("label", "", nice(local(d)));
  const s = el("select"); s.dataset.date = local(d);
  s.append(opt("", "No answer"), ...["Yes","Late","Maybe","No"].map(v => opt(v, v)));
  s.onchange = () => renderAvail();
  l.append(s); grid.append(l);
}
function renderAvail() {
  const name = $("member").value, sent = load("avail-" + name) || {};
  const missing = [...$("avail").querySelectorAll("select")].filter(s => daysUntil(s.dataset.date) < 7 && !s.value && !sent[s.dataset.date]).length;
  const n = $("aremind");
  n.className = "note " + (!name ? "" : missing ? "amber" : "green");
  n.textContent = !name ? "Pick your name to see your reminder."
    : missing ? `Reminder: ${missing} of the next 7 days still need an answer.` : "The next 7 days are answered.";
  $("b-avail").hidden = !name || !missing; $("b-avail").textContent = missing;
  summary();
}
const answers = () => [...$("avail").querySelectorAll("select")].filter(s => s.value).map(s => ({date: s.dataset.date, answer: s.value}));
let rid = newId();

function newId(){ return crypto.randomUUID().replace(/-/g, "").slice(0, 20); }


function summary() {
  const parts = [];
  if ($("task").value) parts.push("1 task update");
  if ($("hrs").checked) parts.push("hours");
  const n = answers().length; if (n) parts.push(`${n} availability day${n > 1 ? "s" : ""}`);
  $("summary").textContent = parts.length ? "Ready to send: " + parts.join(", ") + "." : "Nothing filled in yet.";
}
const claims = ROLES.map(r => ({ id: r[0], task: "Open role claim: " + r[1], due: "", checker: "Joon" }));
const findTask = id => TASKS.concat(claims).find(x => x.id === id);
function renderRoles() {
  const asked = load(sentKey()) || [];
  $("roles").replaceChildren(...ROLES.map(([id, role, what, team, hours, level]) => {
    const done = $("member").value && asked.includes(id), c = el("article", "card" + (done ? " green" : ""));
    c.append(el("span", "tag", team), el("span", "tag", level), el("p", "title", role), el("p", "", what), el("p", "hint", hours + " hours a week"));
    const b = el("button", "pill secondary", done ? "Requested" : "Claim this role"); b.type = "button"; b.disabled = done;
    b.setAttribute("aria-label", b.textContent + ": " + role);
    b.onclick = () => {
      if (!$("member").value) { $("member").focus(); return; }
      $("task").value = id; $("task").onchange(); $("check").checked = true; show("t-update", true); $("main").scrollIntoView();
      $("msg").textContent = "Add a note on when you can help, then press Send.";
    };
    c.append(b); return c;
  }));
}
// ---------- Leads tab
function assigner(t, me) {
  const box = el("div", "assign"), sel = el("select"), msg = el("p", "hint");
  const crew = crewOf(me).filter(n => n !== t.owner);
  sel.append(opt("", "Hand to…"), ...crew.map(n => opt(n, n + (TEAM.leads[n] ? " (lead)" : ""))));
  if (t.suggest && crew.includes(t.suggest) && t.owner === t.lead) sel.value = t.suggest;
  const b = el("button", "pill primary", t.owner === me ? "Hand out" : "Reassign"); b.type = "button";
  b.onclick = async () => {
    if (!sel.value) { msg.textContent = "Pick a person."; return; }
    if (!$("code").value) { msg.textContent = "Enter the team code at the top first."; $("code").focus(); return; }
    if (!SCRIPT_URL) { msg.textContent = "Not connected yet: the captain still needs to add the script URL."; return; }
    b.disabled = true; msg.textContent = "Sending…";
    const d = { task: t.id, to: sel.value, by: me, at: new Date().toISOString() };
    try {
      const r = await (await fetch(SCRIPT_URL, { method: "POST", body: JSON.stringify({ rid: newId(), code: $("code").value, name: me, delegate: d }) })).json();
      if (!r.ok) throw new Error(r.error);
      DELEG[t.id] = d; save("deleg", DELEG); applyDeleg(); fillMember(); show("t-lead");
    } catch (e) { msg.textContent = "Couldn't send: " + e.message; b.disabled = false; }
  };
  box.append(sel, b, msg); return box;
}
function leadCard(t, me) {
  const k = tone(t), c = el("article", "card " + k), team = (GUIDES[t.id] || ["Team"])[0];
  c.append(el("span", "tag", team), el("span", "tag " + k, when(daysUntil(t.due))), el("span", "tag", t.owner === me ? "Not handed out" : "With " + t.owner));
  c.append(el("p", "title", t.task));
  const g = GUIDES[t.id]; if (g) c.append(el("p", "hint", "Done when: " + g[1]));
  if (t.suggest && t.owner === me) c.append(el("p", "hint", "Suggested: " + t.suggest));
  c.append(assigner(t, me)); return c;
}
function renderLead() {
  const me = $("member").value, box = $("leadview"); box.replaceChildren();
  const fresh = t => t.id.startsWith("P") || daysUntil(t.due) >= -7;   // skip old December tasks
  const pending = TASKS.filter(t => t.owner === me && t.lead === me && isLead(me) && fresh(t));
  $("b-lead").hidden = !pending.length; $("b-lead").textContent = pending.length;
  if (!me) { box.append(el("p", "", "Pick your name above.")); return; }
  if (!isLead(me)) {
    const l = leadFor(me); box.append(note("", "This tab is for leads", `Your lead is ${l}. Work they hand you shows up on your Tasks tab.`)); return;
  }
  const info = me === TEAM.captain ? "You assign work to the leads. Each lead hands it to a crew member." :
    `You lead ${TEAM.leads[me].area}. Hand each task to someone in your crew: ${TEAM.leads[me].crew.join(", ")}. You check their work; ${TEAM.leads[me].boss} checks yours.`;
  box.append(note("", "How hand-outs work", info));
  if (me === TEAM.captain) {
    const rows = Object.entries(TEAM.leads).map(([l, x]) => {
      const mineL = TASKS.filter(t => t.lead === l && fresh(t)), waiting = mineL.filter(t => t.owner === l && t.lead === l && t.id.startsWith("P"));
      const late = mineL.filter(t => daysUntil(t.due) < 0 && tone(t) !== "green");
      const d = el("details"); d.append(el("summary", "", `${l} · ${x.area} · ${waiting.length} not handed out · ${late.length} overdue`));
      d.append(...mineL.filter(t => daysUntil(t.due) >= -14).sort((a, b) => a.due.localeCompare(b.due)).map(t => leadCard(t, me)));
      return d;
    });
    box.append(el("h3", "", "Every lead"), ...rows); return;
  }
  if (pending.length) box.append(el("h3", "", `Waiting for you to hand out (${pending.length})`), ...pending.sort((a, b) => a.due.localeCompare(b.due)).map(t => leadCard(t, me)));
  else box.append(note("green", "All handed out", "Everything you lead has an owner."));
  const out = TASKS.filter(t => fresh(t) && (t.lead === me || TEAM.leads[me].crew.includes(t.owner) && t.checker === me) && t.owner !== me);
  if (out.length) {
    box.append(el("h3", "", "Your crew's work"));
    for (const n of [...new Set(out.map(t => t.owner))].sort()) {
      const ts = out.filter(t => t.owner === n), late = ts.filter(t => daysUntil(t.due) < 0 && tone(t) !== "green").length;
      const d = el("details"); d.append(el("summary", "", `${n} · ${ts.length} task${ts.length > 1 ? "s" : ""}` + (late ? ` · ${late} overdue` : "")));
      d.append(...ts.sort((a, b) => a.due.localeCompare(b.due)).map(t => leadCard(t, me))); box.append(d);
    }
  }
}
function fillMember() {
  const list = mine();
  const group = el("optgroup"); group.label = "Claim a Flex Crew role"; group.append(...claims.map(t => opt(t.id, t.task)));
  $("task").replaceChildren(opt("", "No task"), ...list.map(t => opt(t.id, t.task)), group);
  $("task").onchange(); renderTasks(); renderAvail(); renderRoles(); renderLead();
}
$("task").onchange = () => {
  const t = TASKS.find(x => x.id === $("task").value);   // role claims have no guide
  $("how").hidden = !t; $("how").replaceChildren(...(t ? [howTo(t)] : [])); summary();
};
$("member").onchange = () => {
  save("name", $("member").value);
  $("avail").querySelectorAll("select").forEach(s => s.value = "");
  fillMember();
};

$("frules").append(...FLEX_RULES.map(r => el("li", "", r)));
$("pipeline").append(...PIPELINE.map(([k, v]) => { const li = el("li"); li.append(el("strong", "", k + ": "), v); return li; }));
$("judges").append(...JUDGES.map(r => el("li", "", r)));
for (const [award, a] of Object.entries(AWARDS)) {
  const d = el("details"); d.append(el("summary", "", `${award} Award (${a.cat})`));
  const lead = el("p"); lead.append(el("strong", "", "Our owner: "), a.lead); d.append(lead);
  d.append(el("h3", "", "Required")); const r = el("ul"); r.append(...a.req.map(x => el("li", "", x))); d.append(r);
  if (a.enc.length) { d.append(el("h3", "", "Encouraged")); const e = el("ul"); e.append(...a.enc.map(x => el("li", "", x))); d.append(e); }
  const o = el("p"); o.append(el("strong", "", "How we aim at it: "), a.ours); d.append(o);
  const ex = OUTREACH.filter(x => x[0] === award);
  if (ex.length) {
    d.append(el("h3", "", "Example ideas to start your brainstorm (not assignments)"));
    for (const [, idea, crit, who, often, depth, budget] of ex) {
      const c = el("article", "card"); c.append(el("p", "title", idea));
      for (const [k, v] of [["Meets: ", crit], ["Who and how many: ", who], ["How often: ", often], ["Depth: ", depth], ["Budget estimate: ", budget]]) { const p = el("p"); p.append(el("strong", "", k), v); c.append(p); }
      d.append(c);
    }
  }
  $("awards").append(d);
}
const subteams = $("teams");
for (const [team, [goal, rules]] of Object.entries(SUBTEAMS)) {
  const d = el("details"), ul = el("ul"), dl = el("ul");
  ul.append(...rules.map(r => el("li", "", r)));
  for (const t of TASKS.filter(t => (GUIDES[t.id] || [])[0] === team).sort((a, b) => a.due.localeCompare(b.due))) {
    const li = el("li"); li.append(el("strong", "", `${nice(t.due)}, ${t.owner}: `), t.task, el("div", "hint", "Done when: " + GUIDES[t.id][1])); dl.append(li);
  }
  d.append(el("summary", "", team), el("p", "", goal), el("h3", "", "How we work"), ul, el("h3", "", "Deadlines"), dl);
  subteams.append(d);
}

// Calendar file: each open deadline with a reminder the day before, plus a Sunday availability reminder.
$("ics").onclick = () => {
  const ymd = d => d.replace(/-/g, ""), esc = s => s.replace(/([\;,])/g, "\\$1");
  const stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, "");
  const ev = (uid, start, title, extra, trigger) => ["BEGIN:VEVENT", "UID:" + uid + "@cosmo", "DTSTAMP:" + stamp, start, ...extra, "SUMMARY:" + esc(title),
    "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + esc(title), "TRIGGER:" + trigger, "END:VALARM", "END:VEVENT"];
  const sunday = new Date(today() + "T12:00"); sunday.setDate(sunday.getDate() + (7 - sunday.getDay()) % 7);
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Cosmobotics//Task Checker//EN",
    ...mine().filter(t => t.due >= today()).flatMap(t => ev(t.id, "DTSTART;VALUE=DATE:" + ymd(t.due), "Due: " + t.task, [], "-PT6H")),
    ...ev("avail-" + $("member").value.replace(/ /g, ""), "DTSTART:" + ymd(local(sunday)) + "T180000", "Mark your Cosmo availability",
      ["DURATION:PT15M", "RRULE:FREQ=WEEKLY;UNTIL=" + ymd(LAST_DATE) + "T235959"], "PT0S"),
    "END:VCALENDAR"];
  const a = el("a"); a.href = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" }));
  a.download = "cosmo-deadlines.ics"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$("hrs").onchange = () => { $("hbox").hidden = !$("hrs").checked; summary(); };
$("remote").onchange = () => { $("times").hidden = $("remote").checked; $("abox").hidden = !$("remote").checked; };

async function shrink(file){
  const img = await createImageBitmap(file);
  const k = Math.min(1, 1600 / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.8).split(",")[1];
}
function problem(files){
  const task = $("task").value, hrs = $("hrs").checked;
  if (!task && !hrs && !answers().length) return "Pick a task, log hours or mark availability.";
  if (!task && (files.length || $("check").checked)) return "Pick the task these belong to.";
  if (files.length > 3) return "Choose 3 photos or fewer.";
  if (task && !hrs && !files.length && !$("check").checked && !$("note").value.trim()) return "Add a photo, a note or a check request.";
  if (!hrs) return "";
  if (!$("date").value || $("date").value > local(new Date())) return "Pick today or an earlier date.";
  if (!$("work").value.trim()) return "Say what you worked on.";
  if ($("remote").checked) { const a = +$("approx").value; return a >= 0.25 && a <= 20 ? "" : "Enter 0.25 to 20 hours."; }
  const s = $("start").value, e = $("end").value;
  if (!s || !e) return "Enter when you arrived and left.";
  const mins = t => +t.slice(0,2)*60 + +t.slice(3);
  const m = mins(e) - mins(s) + ($("next").checked ? 1440 : 0);
  return m > 0 && m <= 1200 ? "" : "Check your times.";
}
$("f").onsubmit = async ev => {
  ev.preventDefault();
  const say = t => $("msg").textContent = t;
  const files = [...$("photos").files];
  const bad = !$("member").value ? "Pick your name at the top." : !$("code").value ? "Enter the team code at the top." : problem(files);
  if (bad) return say(bad);
  if (!SCRIPT_URL) return say("Not connected yet: the captain still needs to add the script URL.");
  $("go").disabled = true; say("Sending…");
  try {
    const t = findTask($("task").value);
    const body = { rid, availability: answers(), code: $("code").value, name: $("member").value,
      task: t || null, check: $("check").checked, note: $("note").value,
      photos: await Promise.all(files.map(shrink)),
      hours: $("hrs").checked ? { team: $("team").value, remote: $("remote").checked, date: $("date").value,
        start: $("start").value, end: $("end").value, next: $("next").checked, approx: $("approx").value, work: $("work").value } : null };
    const r = await (await fetch(SCRIPT_URL, { method: "POST", body: JSON.stringify(body) })).json();
    if (!r.ok) throw new Error(r.error);
    say("Sent. The captain will review it.");
    if (body.check && t) save(sentKey(), [...new Set([...(load(sentKey()) || []), t.id])]);
    if (body.availability.length) save("avail-" + body.name, Object.assign(load("avail-" + body.name) || {}, Object.fromEntries(body.availability.map(x => [x.date, x.answer]))));
    rid = newId();
    ["note","work","photos","approx"].forEach(i => $(i).value = ""); $("check").checked = false;
    $("avail").querySelectorAll("select").forEach(s => s.value = "");
    $("task").value = ""; $("task").onchange(); renderTasks(); renderAvail(); renderRoles();
  } catch (e) { say("Couldn't send: " + e.message); }
  $("go").disabled = false;
};

const remembered = load("name");
if (names.includes(remembered)) $("member").value = remembered;
fillMember();
show("t-tasks");
pullDeleg();

// Team tab: weekly hours next to each member's open tasks, so leads can balance work.
function renderTeam() {
  const open = n => TASKS.filter(t => (t.owner === n || (t.with || []).includes(n)) && t.due && daysUntil(t.due) >= -7).length;
  const hrs = n => (HOURS.perWeek[n] ?? null);
  const rows = names.map(n => ({ n, h: hrs(n), o: open(n), lead: n === TEAM.captain ? "captain" : TEAM.leads[n] ? "lead" : (leadFor(n) || "") }))
    .sort((x, y) => (y.h ?? -1) - (x.h ?? -1) || x.n.localeCompare(y.n));
  const tb = el("table", "tt"), head = el("tr");
  ["Member", "Hours/week", "Open tasks", "Lead"].forEach(t => head.append(el("th", "", t)));
  tb.append(head);
  for (const r of rows) {
    const tr = el("tr", r.h !== null && r.h < 2 ? "low" : "");
    tr.append(el("td", "", r.n), el("td", "n", r.h === null ? "not logged" : r.h + (HOURS.note[r.n] ? " *" : "")),
      el("td", "n", String(r.o)), el("td", "", r.lead));
    tb.append(tr);
  }
  $("teamview").replaceChildren(tb);
  const notes = Object.entries(HOURS.note).map(([k, v]) => k + ": " + v).join("; ");
  $("teamhint").textContent = "Week of " + nice(HOURS.week) + ". Open tasks are due within the last week or later. Pink rows are under 2 hours a week. * " + notes + ".";
}
renderTeam();
