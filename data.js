// ===========================================================
// DEFAULT ACTIVITIES — the starter "world map" of dates.
// The admin panel can add, and this list only seeds the
// database the FIRST time (when it's empty). After that,
// everything lives in Firebase and you manage it from
// admin.html — no code edits needed to add more countries!
// ===========================================================

export const DEFAULT_ACTIVITIES = [
  {
    country: "Italy",
    flag: "🇮🇹",
    activity: "Pizza Date",
    icon: "🍕",
    tagline: "Wood-fired romance in Naples",
    gate: "A1",
    seat: "2 Together",
    order: 1
  },
  {
    country: "Turkiye",
    flag: "🇹🇷",
    activity: "Coffee Cafe",
    icon: "☕",
    tagline: "Slow mornings, strong coffee",
    gate: "B2",
    seat: "Window x2",
    order: 2
  },
  {
    country: "Thailand",
    flag: "🇹🇭",
    activity: "Sauna & Massage",
    icon: "🧖‍♀️",
    tagline: "Steam, stillness & spa bliss",
    gate: "C3",
    seat: "Relax Suite",
    order: 3
  },
  {
    country: "Spain",
    flag: "🇪🇸",
    activity: "Club Party",
    icon: "🎉",
    tagline: "Ibiza lights till sunrise",
    gate: "D4",
    seat: "VIP Booth",
    order: 4
  },
  {
    country: "France",
    flag: "🇫🇷",
    activity: "Candlelit Pastry & Pasta Date",
    icon: "🕯️",
    tagline: "Paris pastries by candlelight",
    gate: "E5",
    seat: "Table for 2",
    order: 5
  }
];

export const DEFAULT_META = {
  her: "My Love",
  him: "Your Pilot",
  issued: new Date().toISOString().slice(0, 10)
};
