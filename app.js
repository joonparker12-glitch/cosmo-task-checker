const $ = id => document.getElementById(id);
const local = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const opt = (v, t) => new Option(t, v);
const names = [...new Set(TASKS.map(t => t.owner))].sort();
$("member").append(opt("", "Choose your name"), ...names.map(n => opt(n, n)));
$("date").value = local(new Date());
const short = d => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
let week, grid;
for (let d = new Date(local(new Date()) + "T12:00"); local(d) <= LAST_DATE; d.setDate(d.getDate() + 1)) {
  const mon = new Date(d); mon.setDate(d.getDate() - (d.getDay() + 6) % 7);
  if (local(mon) !== week) {
    const box = document.createElement("details"), title = document.createElement("summary");
    box.open = !week; week = local(mon); title.textContent = "Week of " + short(mon);
    grid = document.createElement("div"); grid.className = "days";
    box.append(title, grid); $("avail").append(box);
  }
  const l = document.createElement("label");
  l.textContent = d.toDateString().slice(0, 10);
  const s = document.createElement("select"); s.dataset.date = local(d);
  s.append(opt("", "No answer"), ...["Yes","Late","Maybe","No"].map(v => opt(v, v)));
  l.append(s); grid.append(l);
}
const answers = () => [...$("avail").querySelectorAll("select")].filter(s => s.value).map(s => ({date: s.dataset.date, answer: s.value}));
let rid = newId();
function newId(){ return crypto.randomUUID().replace(/-/g, "").slice(0, 20); }

$("member").onchange = () => {
  const mine = TASKS.filter(t => t.owner === $("member").value);
  $("list").replaceChildren(...mine.map(t => {
    const li = document.createElement("li");
    li.textContent = `${t.task} (due ${t.due}, checked by ${t.checker})`;
    if (t.due < local(new Date())) li.className = "late";
    return li;
  }));
  $("task").replaceChildren(opt("", "No task, hours only"), ...mine.map(t => opt(t.id, t.task)));
};
$("hrs").onchange = () => $("hbox").hidden = !$("hrs").checked;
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
  const bad = problem(files); if (bad) return say(bad);
  if (!SCRIPT_URL) return say("Not connected yet: the captain still needs to add the script URL.");
  $("go").disabled = true; say("Sending…");
  try {
    const t = TASKS.find(x => x.id === $("task").value);
    const body = { rid, availability: answers(), code: $("code").value, name: $("member").value,
      task: t || null, check: $("check").checked, note: $("note").value,
      photos: await Promise.all(files.map(shrink)),
      hours: $("hrs").checked ? { team: $("team").value, remote: $("remote").checked, date: $("date").value,
        start: $("start").value, end: $("end").value, next: $("next").checked, approx: $("approx").value, work: $("work").value } : null };
    const r = await (await fetch(SCRIPT_URL, { method: "POST", body: JSON.stringify(body) })).json();
    if (!r.ok) throw new Error(r.error);
    say("Sent. The captain will review it.");
    rid = newId();
    ["note","work","photos","approx"].forEach(i => $(i).value = ""); $("check").checked = false;
    $("avail").querySelectorAll("select").forEach(s => s.value = "");
  } catch (e) { say("Couldn't send: " + e.message); }
  $("go").disabled = false;
};
