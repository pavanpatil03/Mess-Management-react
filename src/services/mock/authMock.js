import { logEvent, nextId, readDb, writeDb, SESSION_KEY } from "../../utils/storage.js";

function toPublic(user) {
  return {
    id: user.id,
    name: user.name,
    username: user.username,
    role: user.role,
    memberId: user.memberId,
    email: user.email,
    phone: user.phone,
    status: user.status,
  };
}

export function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    const user = readDb().users.find((item) => item.id === session.id);
    if (!user || user.status !== "Active") {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return toPublic(user);
  } catch {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function login(username, password) {
  const db = readDb();
  const user = db.users.find(
    (item) => item.username.toLowerCase() === String(username || "").trim().toLowerCase(),
  );
  if (!user || user.password !== password) {
    throw new Error("Invalid username or password");
  }
  if (user.status === "Inactive") throw new Error("This account is inactive.");
  if (user.status === "Pending") throw new Error("This account is pending approval.");

  logEvent(db, {
    type: "login",
    message: `${user.name} logged in as ${user.role}.`,
    actor: user,
  });
  writeDb(db);
  const session = toPublic(user);
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function logout(actor) {
  if (actor) {
    const db = readDb();
    logEvent(db, {
      type: "logout",
      message: `${actor.name} logged out.`,
      actor,
    });
    writeDb(db);
  }
  clearSession();
}

export function register({ name, username, password }) {
  const cleanName = String(name || "").trim();
  const cleanUsername = String(username || "").trim();
  if (!cleanName || !cleanUsername || !password) throw new Error("Please fill all fields");
  if (cleanUsername.length < 3) throw new Error("Username must be at least 3 characters");
  if (String(password).length < 4) throw new Error("Password must be at least 4 characters");

  const db = readDb();
  if (db.users.some((item) => item.username.toLowerCase() === cleanUsername.toLowerCase())) {
    throw new Error("Username already exists");
  }

  const user = {
    id: nextId(db.users),
    name: cleanName,
    username: cleanUsername,
    password,
    role: "member",
    memberId: null,
    email: `${cleanUsername.toLowerCase()}@mess.local`,
    phone: "",
    status: "Active",
  };
  db.users.push(user);
  logEvent(db, {
    type: "register",
    message: `${cleanName} registered a member account (${cleanUsername}).`,
    actor: user,
  });
  writeDb(db);
  return toPublic(user);
}
