# 💌 Love Passport

A cute, real-time "dummy trip" gift website. She gets a passport with locked
stamp pages; you (the admin) pick the next date, she instantly gets a
boarding pass for it, and once you've actually been, you stamp her passport
and she sees the country stamp animate in — live, from your phone, wherever
you are.

- `index.html` — her page (share this link with her)
- `admin.html` — your control page (keep this private)
- Free real-time sync via **Firebase Realtime Database**, so GitHub Pages
  (which only hosts static files) can still update her page instantly when
  you tap something on yours.

---

## 1. Create your free Firebase project (~5 minutes, no credit card)

1. Go to [console.firebase.google.com](https://console.firebase.google.com) and sign in with any Google account.
2. Click **Add project** → give it any name, e.g. `love-passport` → you can
   skip Google Analytics → **Create project**.
3. In the left sidebar, click **Build → Realtime Database** → **Create
   Database** → pick any location → start in **test mode** (we'll tighten
   rules below).
4. Click the **⚙️ gear icon → Project settings** → scroll to **Your apps** →
   click the **</>** (web) icon → register an app (any nickname, no need for
   Firebase Hosting) → it will show you a `firebaseConfig` object.
5. Copy that object into `js/firebase-config.js` in this project, replacing
   the placeholder values. Also copy your Realtime Database URL (shown on
   the Realtime Database page, looks like
   `https://xxxx-default-rtdb.firebaseio.com`) into `databaseURL`.
6. Pick your own secret word for `ADMIN_PASSCODE` in the same file — this is
   what locks `admin.html`.

### Lock down the database rules
Test mode is open to anyone for 30 days, so tighten it: in **Realtime
Database → Rules**, paste this and click **Publish**:

```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

This keeps it simple (no login system) since it's a private gift link only
you two will know. If you want it locked down further, Firebase supports
Anonymous Auth + stricter rules, but that's optional for this project.

---

## 2. Try it locally (optional)

Because this uses ES modules, opening `index.html` directly by double-click
may be blocked by the browser. Easiest fix — run a tiny local server from
this folder:

```bash
# Python 3
python3 -m http.server 8000
```

Then open `http://localhost:8000` and `http://localhost:8000/admin.html`.

---

## 3. Deploy to GitHub Pages

1. Create a new **public** (or private, both work) GitHub repo, e.g. `love-passport`.
2. Upload/push all files in this folder (`index.html`, `admin.html`, `css/`, `js/`) to the repo root.
3. In the repo, go to **Settings → Pages** → under "Build and deployment",
   set Source to **Deploy from a branch**, branch `main`, folder `/ (root)`
   → Save.
4. After a minute, your site is live at:
   `https://YOUR-USERNAME.github.io/love-passport/`
5. Share `https://YOUR-USERNAME.github.io/love-passport/` with her.
6. Keep `https://YOUR-USERNAME.github.io/love-passport/admin.html` for
   yourself only.

> Tip: if the repo is public, anyone with the exact admin URL who also knows
> your passcode could edit it. Since the URL isn't linked from her page and
> the passcode is yours, this is fine for a personal gift — just don't post
> the admin link anywhere public.

---

## 4. How to use it

**On her page (`index.html`):**
- She taps the passport cover to open it and see her profile + locked "?"
  stamp slots (kept mysterious on purpose!).
- When you issue a boarding pass, a pink "Boarding pass ready ✈️" banner
  appears — she taps it to see the destination, gate, and seat.
- When you stamp the passport, a big stamp animation plays and the country
  fills in on her passport page permanently.

**On your page (`admin.html`):**
- Enter your passcode.
- **Seed default destinations** the first time to load the 5 starter dates
  (Italy 🍕, Turkiye ☕, Thailand 🧖‍♀️, Spain 🎉, France 🕯️) — feel free to
  edit these first in `js/data.js`, or just add your own instead.
- Tap **Issue Boarding Pass** on the activity you're doing next — she gets
  it immediately.
- After the date happens, come back and tap **Stamp Passport ✅** — she gets
  the stamp animation immediately.
- **Add a new destination** any time from the form — no code required.
- **Passport details** lets you set both your names and the "issued" date.
- **Reset all stamps** clears everything if you want to reuse it for a
  future trip.

---

## 5. Customizing

- Colors/fonts/animations: `css/style.css` (all named CSS variables at the top).
- Starter destinations: `js/data.js`.
- Want more than 5 dates? Just keep adding from the admin form — the
  passport grid grows automatically.
- Want a real photo instead of the 💑 emoji? Swap the `.id-photo` div in
  `index.html` for an `<img>` tag.

Happy anniversary of every ordinary Tuesday. ✈️💗
