import { createSeedData } from "../mock-data/seed.js";

export const DB_KEY = "mess-manager.mock.v1";
export const SESSION_KEY = "mess-manager.session.v1";
export const DB_CHANGE_EVENT = "mess-db-changed";

function emptyShell() {
  return {
    version: 1,
    settings: null,
    users: [],
    members: [],
    activities: [],
    notifications: [],
  };
}

export function nextId(rows) {
  return (rows || []).reduce((max, row) => Math.max(max, Number(row.id) || 0), 0) + 1;
}

export function pickPublic(db) {
  return {
    members: db.members || [],
    settings: db.settings,
    activities: db.activities || [],
    notifications: db.notifications || [],
  };
}

export function logEvent(db, { type, message, actor }) {
  const createdAt = new Date().toISOString();
  db.activities = [
    {
      id: nextId(db.activities),
      type,
      message,
      actor: actor?.name || "System",
      role: actor?.role || "system",
      createdAt,
    },
    ...(db.activities || []),
  ].slice(0, 40);
  db.notifications = [
    {
      id: nextId(db.notifications),
      message,
      read: false,
      createdAt,
      audience: actor?.role || "admin",
    },
    ...(db.notifications || []),
  ].slice(0, 30);
}

export function readDb() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) {
      const seed = createSeedData();
      localStorage.setItem(DB_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.members) || !parsed.settings || !Array.isArray(parsed.users)) {
      const seed = createSeedData();
      localStorage.setItem(DB_KEY, JSON.stringify(seed));
      return seed;
    }
    parsed.activities = Array.isArray(parsed.activities) ? parsed.activities : [];
    parsed.notifications = Array.isArray(parsed.notifications) ? parsed.notifications : [];
    return parsed;
  } catch {
    const seed = createSeedData();
    localStorage.setItem(DB_KEY, JSON.stringify(seed));
    return seed;
  }
}

export function writeDb(db) {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  } catch {
    throw new Error("Could not save data in this browser.");
  }
  window.dispatchEvent(new CustomEvent(DB_CHANGE_EVENT));
}

export function resetDb(actor) {
  const db = createSeedData();
  logEvent(db, {
    type: "restore",
    message: "Original demo data was restored.",
    actor,
  });
  writeDb(db);
  return pickPublic(db);
}

export function blankState() {
  return pickPublic(emptyShell());
}
