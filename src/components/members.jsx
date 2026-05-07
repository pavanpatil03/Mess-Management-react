import { useState, useContext } from "react";
import { DataMembers } from "../store/Members-store";

const Members = () => {
  const {
    members,
    loading,
    error,
    searchTerm,
    selectedDate,
    statusFilter,
    setSearchTerm,
    setSelectedDate,
    setStatusFilter,
    markAttendance,
    removeMember,
  } = useContext(DataMembers);

  const [activeIndex, setActiveIndex] = useState();

  const handleOnClick = (idx) => {
    setActiveIndex(activeIndex === idx ? null : idx);
  };

  // function exportCsv() {
  //   const header = ["Name", "Contact", "JoiningDate", "ExpiryDate", "PresentToday"];
  //   const rows = members.map((member) => [
  //     member.name,
  //     member.contactNo,
  //     member.joiningDate,
  //     member.expiryDate,
  //     member.isPresentToday ? "Yes" : "No",
  //   ]);
  //   const csv = [header, ...rows].map((row) => row.join(",")).join("\n");
  //   const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  //   const url = URL.createObjectURL(blob);
  //   const link = document.createElement("a");
  //   link.href = url;
  //   link.download = "members-report.csv";
  //   link.click();
  //   URL.revokeObjectURL(url);
  // }

  return (
    <div className="h-full w-full flex justify-center items-center overflow-hidden mb-4">
      <div className="flex flex-col w-[95%] lg:w-3/4 border-2 border-gray-500 rounded-xl overflow-hidden bg-white">
        <div className="flex flex-wrap gap-3 p-3 bg-white border-b items-center justify-between">
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search member by name"
            className="border rounded-lg px-3 py-2 w-full sm:w-72"
          />
          <div className="flex gap-2 flex-wrap">
            {/* <button
              type="button"
              className="border rounded-lg px-3 py-2 bg-slate-800 text-white"
              onClick={exportCsv}
            >
              Export CSV
            </button> */}
            <input
              type="date"
              value={selectedDate}
              onChange={(event) => setSelectedDate(event.target.value)}
              className="border rounded-lg px-3 py-2"
            />
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="border rounded-lg px-3 py-2"
            >
              <option value="all">All</option>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
              <option value="expiringSoon">Expiring in 7 days</option>
            </select>
          </div>
        </div>
        <div className="bg-gray-50 flex justify-center items-center text-xl font-medium p-3">
          <p className="text-indigo-400">Today's Dinner Status</p>
        </div>

        {loading && (
          <p className="p-3 text-center text-gray-500">Loading members...</p>
        )}
        {error && <p className="p-3 text-center text-red-500">{error}</p>}

        <hr />
        {members.map((items, idx) => (
          <div
            key={items.id || idx}
            onClick={() => {
              handleOnClick(idx);
            }}
            className={`flex items-center justify-center pl-20 gap-2 sm:gap-3 p-3 border-b last:border-b-0 cursor-pointer
              ${
                activeIndex === idx
                  ? "bg-green-600 text-white"
                  : "bg-gray-50 hover:bg-gray-200"
              }`}
          >
            <p
              className="flex-1 text-lg font-medium text-center truncate"
              id={idx}
            >
              {items.name}
            </p>

            <div className="w-10 sm:w-12 flex justify-center">
              <input
                type="checkbox"
                checked={Boolean(items.isPresentToday)}
                onChange={(event) =>
                  markAttendance(items.id, event.target.checked)
                }
                onClick={(event) => event.stopPropagation()}
              />
            </div>
            <button
              type="button"
              className="text-xs sm:text-sm px-2 py-1 rounded bg-red-500 text-white"
              onClick={(event) => {
                event.stopPropagation();
                removeMember(items.id);
              }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Members;
