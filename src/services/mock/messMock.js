import { logEvent, nextId, pickPublic, readDb, resetDb, writeDb } from "../../utils/storage.js";

export function loadState() {
  return Promise.resolve(pickPublic(readDb()));
}

export function createMember(member, actor) {
  const db = readDb();
  const name = member.name.trim();
  const contactNo = member.contactNo.trim();
  if (db.members.some((item) => item.contactNo === contactNo)) {
    throw new Error("Contact number already exists");
  }

  db.members.push({
    id: nextId(db.members),
    name,
    contactNo,
    joiningDate: member.joiningDate,
    expiryDate: member.expiryDate,
    isPresentToday: false,
    lastAttendanceDate: member.joiningDate,
    attendanceByDate: { [member.joiningDate]: false },
  });
  logEvent(db, {
    type: "member_created",
    message: `${actor?.name || "User"} added member ${name}.`,
    actor,
  });
  writeDb(db);
  return Promise.resolve(pickPublic(db));
}

export function updateMember(memberId, member, actor) {
  const db = readDb();
  const current = db.members.find((item) => Number(item.id) === Number(memberId));
  if (!current) throw new Error("Member not found");
  const name = member.name.trim();
  const contactNo = member.contactNo.trim();
  if (db.members.some((item) => Number(item.id) !== Number(memberId) && item.contactNo === contactNo)) {
    throw new Error("Contact number already exists");
  }

  Object.assign(current, {
    name,
    contactNo,
    joiningDate: member.joiningDate,
    expiryDate: member.expiryDate,
  });
  logEvent(db, {
    type: "member_updated",
    message: `${actor?.name || "User"} updated member ${name}.`,
    actor,
  });
  writeDb(db);
  return Promise.resolve(pickPublic(db));
}

export function updateAttendance(memberId, payload, actor) {
  const db = readDb();
  const member = db.members.find((item) => Number(item.id) === Number(memberId));
  if (!member) throw new Error("Member not found");

  if (!member.attendanceByDate) member.attendanceByDate = {};
  member.attendanceByDate[payload.date] = Boolean(payload.isPresentToday);
  member.lastAttendanceDate = payload.date;
  member.isPresentToday = Boolean(payload.isPresentToday);
  logEvent(db, {
    type: "attendance",
    message: `${actor?.name || "User"} marked ${member.name} ${payload.isPresentToday ? "present" : "absent"} for ${payload.date}.`,
    actor,
  });
  writeDb(db);
  return Promise.resolve(pickPublic(db));
}

export function deleteMember(memberId, actor) {
  const db = readDb();
  const member = db.members.find((item) => Number(item.id) === Number(memberId));
  if (!member) throw new Error("Member not found");
  db.members = db.members.filter((item) => Number(item.id) !== Number(memberId));
  logEvent(db, {
    type: "member_deleted",
    message: `${actor?.name || "User"} removed member ${member.name}.`,
    actor,
  });
  writeDb(db);
  return Promise.resolve(pickPublic(db));
}

export function saveSettings(payload, actor) {
  const db = readDb();
  db.settings = {
    ...(db.settings || { id: 1 }),
    messName: payload.messName.trim(),
    mealPrice: Number(payload.mealPrice),
    autoExpiryDays: Number(payload.autoExpiryDays),
    supportPhone: payload.supportPhone.trim(),
  };
  logEvent(db, {
    type: "settings",
    message: `${actor?.name || "User"} updated mess settings.`,
    actor,
  });
  writeDb(db);
  return Promise.resolve(pickPublic(db));
}

export function resetDemoData(actor) {
  return Promise.resolve(resetDb(actor));
}
