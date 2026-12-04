import { useMemo, useState } from "react";
import MessNav from "./messNav";
import Footer from "./footer";
import Cards from "./cards";
import ListPager from "./ListPager";
import { CardsData } from "../store/cards-store";
import { useMessData } from "../context/useMessData";
import { countMealsInMonth, membershipStatus, paginate } from "../services/mock/memberQuery";
import { addDaysISO, currentMonthLabel, currentMonthPrefix, formatWhen, shortDayLabel, todayISO } from "../utils/dates";

function statusClass(status) {
  if (status === "Expired") return "text-red-500";
  if (status === "Expiring") return "text-amber-600";
  return "text-green-600";
}

export default function MonthlyReport() {
  const { allMembers, settings, activities, notifications, stats } = useMessData();
  const [page, setPage] = useState(1);
  const mealPrice = Number(settings?.mealPrice || 0);
  const monthPrefix = currentMonthPrefix();

  const rows = useMemo(() => {
    return [...allMembers]
      .map((member) => {
        const meals = countMealsInMonth(member, monthPrefix);
        return {
          ...member,
          meals,
          amount: meals * mealPrice,
          status: membershipStatus(member.expiryDate),
        };
      })
      .sort((left, right) => left.name.localeCompare(right.name));
  }, [allMembers, mealPrice, monthPrefix]);

  const pager = useMemo(() => paginate(rows, page, 8), [rows, page]);
  const mealsThisMonth = rows.reduce((sum, row) => sum + row.meals, 0);

  const bars = useMemo(() => {
    const today = todayISO();
    return Array.from({ length: 7 }, (_, index) => {
      const offset = 6 - index;
      const date = addDaysISO(today, -offset);
      const count = allMembers.filter((member) =>
        member.attendanceByDate
          ? Boolean(member.attendanceByDate[date])
          : offset === 0 && member.isPresentToday,
      ).length;
      return { date, count, label: shortDayLabel(date) };
    });
  }, [allMembers]);
  const maxCount = Math.max(...bars.map((bar) => bar.count), 1);

  const cards = [
    { name: "Meals This Month", numbers: mealsThisMonth, bgColor: "#2563EB" },
    { name: "Estimated Collection", numbers: mealsThisMonth * mealPrice, bgColor: "#22C55E" },
    { name: "Expiring Soon", numbers: stats.expiringSoon, bgColor: "#F59E0B" },
    { name: "Expired", numbers: stats.expired, bgColor: "#EF4444" },
  ];

  return (
    <>
      <MessNav />
      <div className="min-h-[76vh] bg-slate-100 pb-6">
        <div className="px-4 pt-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">Monthly Report</h1>
          <p className="mt-1 text-sm text-slate-500">
            {settings?.messName || "Mess"} · {currentMonthLabel()} · meal price ₹{mealPrice}
          </p>
        </div>

        <CardsData.Provider value={cards}>
          <Cards onCardClick={() => {}} />
        </CardsData.Provider>

        <div className="mx-auto mt-2 w-[95%] max-w-6xl rounded-xl border-2 border-gray-500 bg-white p-4">
          <p className="text-center text-xl font-medium text-indigo-400">Dinner attendance, last 7 days</p>
          <div className="mt-4 flex h-36 items-end gap-2">
            {bars.map((bar) => (
              <div key={bar.date} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <span className="text-xs text-slate-600">{bar.count}</span>
                <div
                  className="w-full rounded-t bg-indigo-600"
                  style={{ height: `${Math.round((bar.count / maxCount) * 80)}px` }}
                />
                <span className="text-[11px] text-slate-500">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-4 w-[95%] max-w-6xl overflow-x-auto">
          <table className="w-full min-w-[760px] bg-white shadow-lg rounded-xl overflow-hidden">
            <thead className="bg-indigo-600 text-white">
              <tr className="flex justify-between px-4 sm:px-6 py-4 text-sm sm:text-lg font-semibold">
                <td className="w-3/12">Name</td>
                <td className="w-2/12">Meals</td>
                <td className="w-2/12">Amount</td>
                <td className="w-2/12">Expiry</td>
                <td className="w-2/12">Status</td>
              </tr>
            </thead>
            <tbody>
              {pager.items.map((member) => (
                <tr
                  key={member.id}
                  className="flex justify-between px-4 sm:px-6 py-3 border-b hover:bg-indigo-50 text-sm sm:text-base"
                >
                  <td className="w-3/12 font-medium">{member.name}</td>
                  <td className="w-2/12">{member.meals}</td>
                  <td className="w-2/12">₹{member.amount}</td>
                  <td className="w-2/12">{member.expiryDate}</td>
                  <td className={`w-2/12 font-medium ${statusClass(member.status)}`}>{member.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ListPager
            page={pager.page}
            totalPages={pager.totalPages}
            total={pager.total}
            start={pager.start}
            end={pager.end}
            onPageChange={setPage}
          />
        </div>

        <div className="mx-auto mt-4 grid w-[95%] max-w-6xl gap-4 lg:grid-cols-2">
          <div className="rounded-xl border-2 border-gray-500 bg-white overflow-hidden">
            <p className="bg-gray-50 p-3 text-center font-medium text-indigo-400">Recent activity</p>
            {activities.length === 0 && <p className="p-3 text-center text-gray-500">No activity yet.</p>}
            {activities.slice(0, 6).map((activity) => (
              <div key={activity.id} className="border-t p-3">
                <p className="text-sm text-slate-800">{activity.message}</p>
                <p className="text-xs text-slate-500">{formatWhen(activity.createdAt)}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl border-2 border-gray-500 bg-white overflow-hidden">
            <p className="bg-gray-50 p-3 text-center font-medium text-indigo-400">Notifications</p>
            {notifications.length === 0 && <p className="p-3 text-center text-gray-500">No notifications.</p>}
            {notifications.slice(0, 6).map((notice) => (
              <div key={notice.id} className="border-t p-3">
                <p className="text-sm text-slate-800">{notice.message}</p>
                <p className="text-xs text-slate-500">{formatWhen(notice.createdAt)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
