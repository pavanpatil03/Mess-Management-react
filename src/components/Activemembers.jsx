import { DataMembers } from "../store/Members-store";
import { useContext } from "react";
import ListPager from "./ListPager";

function ActiveMembers() {
  const {
    pagedMembers,
    loading,
    error,
    page,
    totalPages,
    totalFiltered,
    pageStart,
    pageEnd,
    setPage,
  } = useContext(DataMembers);

  return (
    <div className="px-2 sm:px-4">
      <div className="flex flex-col justify-end h-full w-full overflow-x-auto">
        <table className="w-full min-w-[640px] max-w-6xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
          <thead className="bg-indigo-600 text-white">
            <tr className="flex justify-between px-4 sm:px-6 py-4 text-sm sm:text-lg font-semibold">
              <td className="w-3/12">Name</td>
              <td className="w-2/12">Contact</td>
              <td className="w-3/12">Expiry Date</td>
            </tr>
          </thead>

          <tbody>
            {pagedMembers.map((items, index) => (
              <tr
                key={items.id || index}
                className="flex justify-between px-4 sm:px-6 py-3 border-black hover:bg-indigo-50 text-sm sm:text-base"
              >
                <td className="w-3/12 font-medium">{items.name}</td>
                <td className="w-2/12">{items.contactNo}</td>
                <td className="w-3/12 text-red-500">{items.expiryDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {loading && <p className="text-center mt-4">Loading members...</p>}
        {error && <p className="text-center mt-4 text-red-500">{error}</p>}
        {!loading && pagedMembers.length === 0 && (
          <p className="text-center mt-4 text-gray-500">No members match this search or filter.</p>
        )}
        <div className="max-w-6xl mx-auto">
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
    </div>
  );
}
export default ActiveMembers;
