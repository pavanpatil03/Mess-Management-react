export function formatISODate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function todayISO() {
  return formatISODate(new Date());
}

export function addDaysISO(isoDate, days) {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + Number(days));
  return formatISODate(date);
}

export function dateTimeISO(dayOffset, hours, minutes = 0) {
  const [year, month, day] = addDaysISO(todayISO(), dayOffset).split("-").map(Number);
  return new Date(year, month - 1, day, hours, minutes, 0).toISOString();
}

export function formatWhen(isoDateTime) {
  const date = new Date(isoDateTime);
  if (Number.isNaN(date.getTime())) return isoDateTime;
  return date.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
}

export function shortDayLabel(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
  });
}

export function currentMonthPrefix() {
  return todayISO().slice(0, 7);
}

export function currentMonthLabel() {
  return new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}
