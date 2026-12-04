import { addDaysISO, todayISO } from "../../utils/dates.js";

export const PAGE_SIZE = 8;

export function applyPresence(member, selectedDate) {
  if (!member.attendanceByDate) return member;
  return {
    ...member,
    isPresentToday: Boolean(member.attendanceByDate[selectedDate]),
  };
}

export function queryMembers(members, options = {}) {
  const {
    search = "",
    status = "all",
    selectedDate = todayISO(),
    sortBy = "name",
  } = options;
  const today = todayISO();
  const soon = addDaysISO(today, 7);
  const query = search.trim().toLowerCase();

  let list = (members || []).map((member) => applyPresence(member, selectedDate));

  if (query) {
    list = list.filter((member) => member.name.toLowerCase().includes(query));
  }

  if (status === "present") {
    list = list.filter((member) => member.isPresentToday);
  } else if (status === "absent") {
    list = list.filter((member) => !member.isPresentToday);
  } else if (status === "expiringSoon") {
    list = list.filter((member) => member.expiryDate >= today && member.expiryDate <= soon);
  }

  return [...list].sort((a, b) => {
    if (sortBy === "expiry") {
      return a.expiryDate.localeCompare(b.expiryDate) || a.name.localeCompare(b.name);
    }
    if (sortBy === "joining") {
      return b.joiningDate.localeCompare(a.joiningDate) || a.name.localeCompare(b.name);
    }
    return a.name.localeCompare(b.name);
  });
}

export function paginate(items, page, pageSize = PAGE_SIZE) {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const current = total === 0 ? 1 : Math.min(Math.max(page, 1), totalPages);
  const startIndex = (current - 1) * pageSize;
  const slice = items.slice(startIndex, startIndex + pageSize);
  return {
    items: slice,
    page: current,
    totalPages,
    total,
    start: total === 0 ? 0 : startIndex + 1,
    end: total === 0 ? 0 : startIndex + slice.length,
  };
}

export function membershipStatus(expiryDate) {
  const today = todayISO();
  const soon = addDaysISO(today, 7);
  if (expiryDate < today) return "Expired";
  if (expiryDate <= soon) return "Expiring";
  return "Active";
}

export function countMealsInMonth(member, monthPrefix) {
  if (member.attendanceByDate) {
    return Object.entries(member.attendanceByDate).filter(
      ([date, present]) => present && date.startsWith(monthPrefix),
    ).length;
  }
  return member.isPresentToday ? 1 : 0;
}
