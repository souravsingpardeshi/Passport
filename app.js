// ===========================================================
// APP.JS — the "her" side of Love Passport.
// Renders the passport + live boarding pass + stamp animations,
// all synced in real time from Firebase so whatever the admin
// does on admin.html shows up here instantly.
// ===========================================================

import { firebaseConfig } from "./firebase-config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getDatabase, ref, onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// ---------- floating decoration ----------
(function floaties(){
  const host = document.getElementById("floaties");
  const emojis = ["💗","✈️","💌","🌸","⭐","🧳"];
  for(let i=0;i<16;i++){
    const el = document.createElement("div");
    el.className = "floaty";
    el.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    el.style.left = Math.random()*100 + "vw";
    el.style.fontSize = (14 + Math.random()*18) + "px";
    el.style.animationDuration = (10 + Math.random()*14) + "s";
    el.style.animationDelay = (-Math.random()*20) + "s";
    host.appendChild(el);
  }
})();

// ---------- state ----------
let activities = {};   // id -> activity
let stamped = {};      // id -> true
let state = { currentId: null, status: "idle" };
let meta = { her: "My Love", him: "Your Pilot", issued: "" };
let bookOpened = false;
let firstRender = true;

const el = (id) => document.getElementById(id);

// ---------- passport cover ----------
el("cover").addEventListener("click", () => {
  bookOpened = true;
  el("cover").classList.add("hidden");
  el("book").classList.remove("hidden");
});
el("closeBook").addEventListener("click", () => {
  bookOpened = false;
  el("book").classList.add("hidden");
  el("cover").classList.remove("hidden");
});

// ---------- boarding pass overlay ----------
el("boardingBanner").addEventListener("click", () => openBoardingPass());
el("closePass").addEventListener("click", () => el("boardingOverlay").classList.add("hidden"));

function openBoardingPass(){
  const act = activities[state.currentId];
  if(!act) return;
  el("bpCountry").textContent = act.country;
  el("bpFlag").textContent = act.flag;
  el("bpActivity").textContent = act.activity;
  el("bpIcon").textContent = act.icon;
  el("bpTagline").textContent = act.tagline || "";
  el("bpGate").textContent = act.gate || "—";
  el("bpSeat").textContent = act.seat || "Together";
  el("bpFrom").textContent = meta.him || "Your Pilot";
  el("bpTo").textContent = act.country;
  el("bpPassengerName").textContent = meta.her || "My Love";
  el("bpStubIcon").textContent = act.icon || "✈️";
  el("boardingOverlay").classList.remove("hidden");
}

// ---------- renderers ----------
function renderMeta(){
  el("herName").textContent = meta.her || "My Love";
  el("hisName").textContent = meta.him || "Your Pilot";
  el("issuedDate").textContent = meta.issued || "—";
}

function renderBanner(){
  const showBanner = state.status === "boarding" && state.currentId && activities[state.currentId] && !stamped[state.currentId];
  el("boardingBanner").classList.toggle("hidden", !showBanner);
  if(showBanner){
    const act = activities[state.currentId];
    el("bannerText").textContent = `Boarding pass ready — ${act.flag} ${act.country}! Tap to view ✈️`;
  }
}

function renderStamps(){
  const grid = el("stampGrid");
  grid.innerHTML = "";
  const list = Object.entries(activities).sort((a,b)=> (a[1].order||0)-(b[1].order||0));

  if(list.length === 0){
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;font-family:var(--font-hand);font-size:1.1rem;">Your pilot hasn't loaded any destinations yet 💌</p>`;
    return;
  }

  list.forEach(([id, act]) => {
    const slot = document.createElement("div");
    if(stamped[id]){
      slot.className = "stamp-slot filled";
      slot.innerHTML = `
        <div class="stamp-mark">
          <div class="ring">
            <span class="flag">${act.flag}</span>
            <span class="name">${act.country}</span>
          </div>
        </div>`;
    } else {
      slot.className = "stamp-slot locked";
    }
    grid.appendChild(slot);
  });
}

function detectNewStamp(newStamped){
  const seenKey = "lp_seenStamps";
  let seen = [];
  try{ seen = JSON.parse(localStorage.getItem(seenKey) || "[]"); }catch(e){ seen = []; }

  const newIds = Object.keys(newStamped);
  const freshIds = newIds.filter(id => !seen.includes(id));

  if(!firstRender && freshIds.length > 0){
    playStampAnimation(activities[freshIds[0]]);
  }
  localStorage.setItem(seenKey, JSON.stringify(newIds));
}

function playStampAnimation(act){
  if(!act) return;
  el("stampFlag").textContent = act.flag;
  el("stampCountryTxt").textContent = act.country;
  el("stampCaption").textContent = `${act.activity} — memory unlocked! 💞`;
  el("stampOverlay").classList.remove("hidden");
}
el("closeStampOverlay").addEventListener("click", () => el("stampOverlay").classList.add("hidden"));

// ---------- firebase listeners ----------
onValue(ref(db, "activities"), (snap) => {
  activities = snap.val() || {};
  renderStamps();
  renderBanner();
});

onValue(ref(db, "state"), (snap) => {
  state = snap.val() || { currentId: null, status: "idle" };
  renderBanner();
});

onValue(ref(db, "stamped"), (snap) => {
  stamped = snap.val() || {};
  detectNewStamp(stamped);
  renderStamps();
  renderBanner();
  firstRender = false;
});

onValue(ref(db, "meta"), (snap) => {
  meta = snap.val() || meta;
  renderMeta();
});
