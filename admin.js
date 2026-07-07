// ===========================================================
// ADMIN.JS — your side of Love Passport.
// Pick the next destination, issue her boarding pass, and
// stamp the passport once you've actually been. Everything
// here writes to Firebase, and she sees it update live.
// ===========================================================

import { firebaseConfig, ADMIN_PASSCODE } from "./firebase-config.js";
import { DEFAULT_ACTIVITIES, DEFAULT_META } from "./data.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getDatabase, ref, onValue, set, update, push, remove
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const el = (id) => document.getElementById(id);

// ---------- passcode gate ----------
el("unlockBtn").addEventListener("click", tryUnlock);
el("passInput").addEventListener("keydown", (e) => { if(e.key === "Enter") tryUnlock(); });

function tryUnlock(){
  const val = el("passInput").value.trim();
  if(val === ADMIN_PASSCODE){
    el("gate").classList.add("hidden");
    el("dashboard").classList.remove("hidden");
  } else {
    el("gateMsg").textContent = "Hmm, that's not it 🤔 try again";
  }
}

// ---------- state ----------
let activities = {};
let stamped = {};
let state = { currentId: null, status: "idle" };
let meta = { ...DEFAULT_META };

// ---------- seed defaults if empty ----------
el("seedBtn").addEventListener("click", async () => {
  if(Object.keys(activities).length > 0){
    if(!confirm("Activities already exist. Seed defaults anyway? This adds them alongside existing ones, it won't delete anything.")) return;
  }
  const updates = {};
  DEFAULT_ACTIVITIES.forEach((act) => {
    const id = push(ref(db, "activities")).key;
    updates[`activities/${id}`] = act;
  });
  updates["meta"] = meta.her ? meta : DEFAULT_META;
  await update(ref(db), updates);
  setStatus("Seeded default destinations 🌍");
});

// ---------- render activity list ----------
function renderList(){
  const host = el("activityList");
  host.innerHTML = "";
  const list = Object.entries(activities).sort((a,b)=> (a[1].order||0)-(b[1].order||0));

  if(list.length === 0){
    host.innerHTML = `<p>No destinations yet — click "Seed default destinations" below or add your own. 👇</p>`;
    return;
  }

  list.forEach(([id, act]) => {
    const row = document.createElement("div");
    row.className = "activity-row";

    let badge = `<span class="badge idle">Not yet</span>`;
    if(stamped[id]) badge = `<span class="badge visited">Visited ✓</span>`;
    else if(state.currentId === id && state.status === "boarding") badge = `<span class="badge boarding">Boarding</span>`;

    row.innerHTML = `
      <span class="flag">${act.flag}</span>
      <div class="info">
        <b>${act.country} — ${act.activity}</b>
        <span>${act.tagline || ""}</span>
      </div>
      ${badge}
      <button class="btn secondary" data-issue="${id}" ${stamped[id] ? "disabled" : ""}>Issue Boarding Pass</button>
      <button class="btn" data-stamp="${id}" ${stamped[id] ? "disabled" : ""}>Stamp Passport ✅</button>
      <button class="btn ghost" data-delete="${id}">Delete</button>
    `;
    host.appendChild(row);
  });

  host.querySelectorAll("[data-issue]").forEach(btn => btn.addEventListener("click", () => issueBoardingPass(btn.dataset.issue)));
  host.querySelectorAll("[data-stamp]").forEach(btn => btn.addEventListener("click", () => stampActivity(btn.dataset.stamp)));
  host.querySelectorAll("[data-delete]").forEach(btn => btn.addEventListener("click", () => deleteActivity(btn.dataset.delete)));
}

async function issueBoardingPass(id){
  await set(ref(db, "state"), { currentId: id, status: "boarding" });
  setStatus(`Boarding pass issued for ${activities[id]?.country} ✈️ — she'll see it live!`);
}

async function stampActivity(id){
  await update(ref(db), {
    [`stamped/${id}`]: true,
    "state": { currentId: null, status: "idle" }
  });
  setStatus(`Stamped! ${activities[id]?.country} added to the passport 🎉`);
}

async function deleteActivity(id){
  if(!confirm("Delete this destination? This can't be undone.")) return;
  const updates = {};
  updates[`activities/${id}`] = null;
  updates[`stamped/${id}`] = null;
  if(state.currentId === id) updates["state"] = { currentId: null, status: "idle" };
  await update(ref(db), updates);
  setStatus("Destination deleted.");
}

// ---------- add new activity ----------
el("addForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const country = el("f_country").value.trim();
  const flag = el("f_flag").value.trim() || "🌍";
  const activity = el("f_activity").value.trim();
  const icon = el("f_icon").value.trim() || "💫";
  const tagline = el("f_tagline").value.trim();
  const gate = el("f_gate").value.trim() || "—";
  const seat = el("f_seat").value.trim() || "Together";

  if(!country || !activity){
    setStatus("Please fill in at least country + activity.");
    return;
  }

  const order = Object.keys(activities).length + 1;
  const id = push(ref(db, "activities")).key;
  await set(ref(db, `activities/${id}`), { country, flag, activity, icon, tagline, gate, seat, order });
  el("addForm").reset();
  setStatus(`Added ${flag} ${country} — ${activity} 🎊`);
});

// ---------- meta (names / issued date) ----------
el("metaForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const her = el("m_her").value.trim() || "My Love";
  const him = el("m_him").value.trim() || "Your Pilot";
  const issued = el("m_issued").value || meta.issued;
  await set(ref(db, "meta"), { her, him, issued });
  setStatus("Passport details updated 💗");
});

// ---------- reset everything ----------
el("resetBtn").addEventListener("click", async () => {
  if(!confirm("This clears ALL stamps and the current boarding pass (keeps your destination list). Continue?")) return;
  await update(ref(db), { stamped: null, state: { currentId: null, status: "idle" } });
  setStatus("Passport reset — all stamps cleared.");
});

function setStatus(msg){
  el("statusLine").textContent = msg;
  setTimeout(() => { if(el("statusLine").textContent === msg) el("statusLine").textContent = ""; }, 5000);
}

// ---------- firebase listeners ----------
onValue(ref(db, "activities"), (snap) => { activities = snap.val() || {}; renderList(); });
onValue(ref(db, "stamped"), (snap) => { stamped = snap.val() || {}; renderList(); });
onValue(ref(db, "state"), (snap) => { state = snap.val() || { currentId: null, status: "idle" }; renderList(); });
onValue(ref(db, "meta"), (snap) => {
  meta = snap.val() || DEFAULT_META;
  el("m_her").value = meta.her || "";
  el("m_him").value = meta.him || "";
  el("m_issued").value = meta.issued || "";
});
