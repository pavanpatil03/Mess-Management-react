import { Fragment, useState, useContext } from "react";
import { DataMembers } from "../store/Members-store";
import ListPager from "./ListPager";
import { todayISO } from "../utils/dates";

const Members = () => {
  const {
    pagedMembers,
    loading,
    error,
    searchTerm,
    selectedDate,
    statusFilter,
    sortBy,
    page,
    totalPages,
    totalFiltered,
    pageStart,
    pageEnd,
    setSearchTerm,
    setSelectedDate,
    setStatusFilter,
    setSortBy,
    setPage,
    markAttendance,
    updateMember,
    removeMember,
    canEditAttendance,
    canEditMember,
    canDelete,
  } = useContext(DataMembers);

  const [activeIndex, setActiveIndex] = useState();
  const [editingMemberId, setEditingMemberId] = useState(null);
  const [editForm, setEditForm] = useState(null);

  const handleOnClick = (idx) => {
    setActiveIndex(activeIndex === idx ? null : idx);
  };

  function startEditing(member) {
    setEditingMemberId(member.id);
    setEditForm({
      name: member.name,
      contactNo: member.contactNo,
      joiningDate: member.joiningDate,
      expiryDate: member.expiryDate,
    });
  }

  async function saveEdit(event) {
    event.preventDefault();
    const saved = await updateMember(editingMemberId, editForm);
    if (saved) {
      setEditingMemberId(null);
      setEditForm(null);
    }
  }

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
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="border rounded-lg px-3 py-2"
            >
              <option value="name">Sort: Name</option>
              <option value="expiry">Sort: Expiry</option>
              <option value="joining">Sort: Joining</option>
            </select>
          </div>
        </div>
        <div className="bg-gray-50 flex justify-center items-center text-xl font-medium p-3">
          <p className="text-indigo-400">
            {selectedDate === todayISO() ? "Today's Dinner Status" : `Dinner Status · ${selectedDate}`}
          </p>
        </div>

        {loading && <p className="p-3 text-center text-gray-500">Loading members...</p>}
        {error && <p className="p-3 text-center text-red-500">{error}</p>}
        {!loading && pagedMembers.length === 0 && (
          <p className="p-3 text-center text-gray-500">No members match this search or filter.</p>
        )}

        <hr />
        {pagedMembers.map((items, idx) => (
          <Fragment key={items.id || idx}>
          <div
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
            <p className="flex-1 text-lg font-medium text-center truncate" id={idx}>
              {items.name}
            </p>

            <div className="w-10 sm:w-12 flex justify-center">
              <input
                type="checkbox"
                checked={Boolean(items.isPresentToday)}
                disabled={!canEditAttendance}
                onChange={(event) => markAttendance(items.id, event.target.checked)}
                onClick={(event) => event.stopPropagation()}
              />
            </div>
            <button
              type="button"
              disabled={!canEditMember}
              className="text-xs sm:text-sm px-2 py-1 rounded bg-blue-600 text-white disabled:opacity-40"
              onClick={(event) => {
                event.stopPropagation();
                startEditing(items);
              }}
            >
              Edit
            </button>
            <button
              type="button"
              disabled={!canDelete}
              className="text-xs sm:text-sm px-2 py-1 rounded bg-red-500 text-white disabled:opacity-40"
              onClick={(event) => {
                event.stopPropagation();
                removeMember(items.id);
              }}
            >
              Remove
            </button>
          </div>
          {editingMemberId === items.id && editForm && (
            <form
              onSubmit={saveEdit}
              onClick={(event) => event.stopPropagation()}
              className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-3 border-b bg-white"
            >
              <input
                aria-label="Member name"
                required
                value={editForm.name}
                onChange={(event) => setEditForm({ ...editForm, name: event.target.value })}
                className="border rounded-lg px-3 py-2"
              />
              <input
                aria-label="Contact number"
                type="tel"
                required
                value={editForm.contactNo}
                onChange={(event) => setEditForm({ ...editForm, contactNo: event.target.value })}
                className="border rounded-lg px-3 py-2"
              />
              <label className="text-sm text-slate-600">
                Joining date
                <input
                  aria-label="Joining date"
                  type="date"
                  required
                  value={editForm.joiningDate}
                  onChange={(event) => setEditForm({ ...editForm, joiningDate: event.target.value })}
                  className="mt-1 w-full border rounded-lg px-3 py-2"
                />
              </label>
              <label className="text-sm text-slate-600">
                Expiry date
                <input
                  aria-label="Expiry date"
                  type="date"
                  required
                  value={editForm.expiryDate}
                  onChange={(event) => setEditForm({ ...editForm, expiryDate: event.target.value })}
                  className="mt-1 w-full border rounded-lg px-3 py-2"
                />
              </label>
              <div className="sm:col-span-2 flex gap-2">
                <button type="submit" className="rounded-lg bg-blue-700 px-4 py-2 text-white">
                  Save
                </button>
                <button
                  type="button"
                  className="rounded-lg border px-4 py-2"
                  onClick={() => {
                    setEditingMemberId(null);
                    setEditForm(null);
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
          </Fragment>
        ))}
        <ListPager
          page={page}
          totalPages={totalPages}
          total={totalFiltered}
          start={pageStart}
          end={pageEnd}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
};

export default Members;
