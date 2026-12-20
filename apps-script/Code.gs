// Backend for Cosmo Task Checker. Run setup() once, then deploy as a web app
// (Execute as: Me. Who has access: Anyone). setup() makes a random TEAM_CODE and emails it to you.
const TEAMS = ["Build","Design","Programming","Outreach","Documentation","Leadership"];
const NAMES = ["Andrew","Anvitha","David","Haven","Jeremy","Joon","Joshua","Kaan","Kennedy","Lasaya","Marc",
  "Max Lim","Maya","Nithin","Noyan","Reaya","Rohan","Rylee","Sophia","Sy","Vishwa"];

// Who may hand work to whom. Keep in step with team.js on the site.
const CAPTAIN = "Joon";
const CREWS = {
  "Kaan": ["Andrew","Jeremy","Noyan","Nithin","Max Lim","Sy","Sophia"],
  "Marc": ["Vishwa"],
  "Kennedy": ["David","Joshua","Sy"],
  "Lasaya": ["Haven","Reaya","Anvitha","Maya","Rylee","Sophia","Rohan","Max Lim"],
  "Haven": ["Maya","Rylee"],
  "Reaya": ["Sophia"],
  "Anvitha": ["Rohan","Max Lim"]
};

function setup() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty("SHEET_ID")) {
    const ss = SpreadsheetApp.create("Cosmo Task Checker submissions");
    ss.getSheets()[0].setName("Submissions").appendRow(
      ["Received","Name","Task ID","Task","Checker","Check requested","Note","Photos","Hours","Review status","ID"]);
    p.setProperty("SHEET_ID", ss.getId());
  }
  if (!p.getProperty("FOLDER_ID")) p.setProperty("FOLDER_ID", DriveApp.createFolder("Cosmo task photos").getId());
  if (!p.getProperty("TEAM_CODE")) p.setProperty("TEAM_CODE", Utilities.getUuid().replace(/-/g, "").slice(0, 10));
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "Cosmo Task Checker team code",
    "Share this code with the team privately: " + p.getProperty("TEAM_CODE"));
}

// Hand-outs are public to the site (task IDs and first names only), so leads' choices show for everyone.
function doGet(e) {
  if (!e || !e.parameter || e.parameter.action !== "delegations") return reply({ok:false, error:"Unknown request"});
  const p = PropertiesService.getScriptProperties();
  const ss = SpreadsheetApp.openById(p.getProperty("SHEET_ID"));
  const sh = ss.getSheetByName("Delegations");
  if (!sh || sh.getLastRow() < 2) return reply({ok:true, delegations:[]});
  const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 5).getValues();
  const latest = {};
  rows.forEach(r => { latest[r[2]] = {at: new Date(r[0]).toISOString(), by: r[1], task: r[2], to: r[3], note: r[4]}; });
  return reply({ok:true, delegations: Object.keys(latest).map(k => latest[k])});
}

function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clean(v, max) { const s = String(v == null ? "" : v).slice(0, max); return /^[=+\-@]/.test(s) ? "'" + s : s; }

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    const p = PropertiesService.getScriptProperties();
    const code = p.getProperty("TEAM_CODE");
    if (!code || d.code !== code) return reply({ok:false, error:"Wrong team code"});
    if (NAMES.indexOf(d.name) < 0) return reply({ok:false, error:"Unknown name"});
    if (!/^[a-f0-9]{20}$/.test(d.rid)) return reply({ok:false, error:"Bad request"});
    if (d.delegate) {
      const g = d.delegate, id = String(g.task || "");
      if (!/^[A-Z]\d{2,3}$/.test(id) || NAMES.indexOf(g.to) < 0) return reply({ok:false, error:"Bad hand-out"});
      if (d.name !== CAPTAIN && (CREWS[d.name] || []).indexOf(g.to) < 0) return reply({ok:false, error:g.to + " isn't in your crew"});
      lock.waitLock(30000);
      const ss = SpreadsheetApp.openById(p.getProperty("SHEET_ID"));
      let sh = ss.getSheetByName("Delegations");
      if (!sh) { sh = ss.insertSheet("Delegations"); sh.appendRow(["Received","By","Task ID","To","Note","ID"]); }
      if (sh.getRange("F:F").createTextFinder(d.rid).matchEntireCell(true).findNext()) return reply({ok:true});
      sh.appendRow([new Date(), d.name, id, g.to, clean(g.note, 300), d.rid]);
      return reply({ok:true});
    }
    const h = d.hours;
    if (h && (TEAMS.indexOf(h.team) < 0 || !/^\d{4}-\d{2}-\d{2}$/.test(h.date))) return reply({ok:false, error:"Check the hours fields"});
    const photos = (d.photos || []).slice(0, 3);
    if (photos.some(x => x.length > 4000000)) return reply({ok:false, error:"Photo too large"});

    lock.waitLock(30000);
    const sheet = SpreadsheetApp.openById(p.getProperty("SHEET_ID")).getSheetByName("Submissions");
    if (sheet.getRange("K:K").createTextFinder(d.rid).matchEntireCell(true).findNext()) return reply({ok:true});
    const folder = DriveApp.getFolderById(p.getProperty("FOLDER_ID"));
    const links = photos.map((b, i) => folder.createFile(
      Utilities.newBlob(Utilities.base64Decode(b), "image/jpeg", d.name + "-" + d.rid + "-" + (i+1) + ".jpg")).getUrl());
    const t = d.task || {};
    const owner = Session.getEffectiveUser().getEmail();

    if (h) {
      // Same email format the hours log already imports into "Waiting for approval".
      const entry = { rid: d.rid, ts: new Date().toISOString(), name: d.name, team: h.team, date: h.date,
        remote: h.remote ? "Yes" : "No", start: h.start, end: h.end, next: h.next ? "Yes" : "No",
        approx: h.approx, work: String(h.work).slice(0, 1500) };
      MailApp.sendEmail(owner, "COSMOHRS: " + d.name + " logged hours for " + h.date + " (#" + d.rid.slice(0,6) + ")",
        "COSMOHRS-BEGIN\n" + Utilities.base64EncodeWebSafe(JSON.stringify(entry), Utilities.Charset.UTF_8) + "\nCOSMOHRS-END");
    }
    const avail = (d.availability || []).slice(0, 120).filter(a =>
      /^\d{4}-\d{2}-\d{2}$/.test(a.date) && ["Yes","Late","Maybe","No"].indexOf(a.answer) >= 0);
    if (avail.length) {
      const ss = sheet.getParent();
      let av = ss.getSheetByName("Availability");
      if (!av) { av = ss.insertSheet("Availability"); av.appendRow(["Received","Name","Date","Answer"]); }
      avail.forEach(a => av.appendRow([new Date(), d.name, a.date, a.answer])); // newest row wins
    }
    sheet.appendRow([new Date(), d.name, clean(t.id, 10), clean(t.task, 300), clean(t.checker, 30), d.check ? "YES" : "",
      clean(d.note, 1000), links.join("\n"),
      h ? clean(h.date + " " + (h.remote ? h.approx + " h remote" : h.start + "-" + h.end), 60) : "",
      d.check ? "Waiting" : "", d.rid]);
    if (d.check) MailApp.sendEmail(owner, "COSMOCHECK: " + d.name + " asks for a check",
      "Task: " + String(t.task).slice(0,300) + "\nChecker: " + String(t.checker).slice(0,30) +
      "\nNote: " + String(d.note).slice(0,1000) + "\nPhotos:\n" + links.join("\n"));
    return reply({ok:true});
  } catch (err) {
    console.error(err);
    return reply({ok:false, error:"Server error, try again"});
  } finally {
    lock.releaseLock();
  }
}
