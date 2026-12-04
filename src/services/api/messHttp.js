import {
  createMember as createMemberApi,
  deleteMember as deleteMemberApi,
  fetchMembers,
  fetchSettings,
  saveSettings as saveSettingsApi,
  updateAttendance as updateAttendanceApi,
  updateMember as updateMemberApi,
} from "../../api/membersApi.js";

let activities = [];
let notifications = [];

function remember(message, actor, type) {
  const createdAt = new Date().toISOString();
  activities = [
    {
      id: activities.length + 1,
      type,
      message,
      actor: actor?.name || "User",
      role: actor?.role || "",
      createdAt,
    },
    ...activities,
  ].slice(0, 40);
  notifications = [
    { id: notifications.length + 1, message, read: false, createdAt, audience: actor?.role || "admin" },
    ...notifications,
  ].slice(0, 30);
}

export async function loadState() {
  const [members, settings] = await Promise.all([fetchMembers(""), fetchSettings()]);
  return { members, settings, activities, notifications };
}

export async function createMember(member, actor) {
  await createMemberApi(member);
  remember(`${actor?.name || "User"} added member ${member.name}.`, actor, "member_created");
  return loadState();
}

export async function updateMember(memberId, member, actor) {
  await updateMemberApi(memberId, member);
  remember(`${actor?.name || "User"} updated member ${member.name}.`, actor, "member_updated");
  return loadState();
}

export async function updateAttendance(memberId, payload, actor) {
  await updateAttendanceApi(memberId, payload);
  remember(
    `${actor?.name || "User"} updated attendance for member ${memberId} on ${payload.date}.`,
    actor,
    "attendance",
  );
  return loadState();
}

export async function deleteMember(memberId, actor) {
  await deleteMemberApi(memberId);
  remember(`${actor?.name || "User"} removed member ${memberId}.`, actor, "member_deleted");
  return loadState();
}

export async function saveSettings(payload, actor) {
  await saveSettingsApi(payload);
  remember(`${actor?.name || "User"} updated mess settings.`, actor, "settings");
  return loadState();
}

export function resetDemoData() {
  throw new Error("Restore demo data is available when DATA_MODE is mock.");
}
