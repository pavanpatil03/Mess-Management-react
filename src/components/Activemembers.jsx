import { DataMembers } from "../store/Members-store";
import { useContext } from "react";

function ActiveMembers() {
  const { members, loading, error } = useContext(DataMembers);

  return (
    <div className="px-2 sm:px-4">
      <div className="flex flex-col justify-end h-full w-full overflow-x-auto">
        <table className="w-full min-w-[640px] max-w-6xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
          <thead className="bg-indigo-600 text-white">
            <tr className="flex justify-between px-4 sm:px-6 py-4 text-sm sm:text-lg font-semibold">
              {/* <td className="w-1/12 ">Sr No</td> */}
              <td className="w-3/12">Name</td>
              <td className="w-2/12">Contact</td>
              {/* <td className="w-3/12 md:">Joining Date</td> */}
              <td className="w-3/12">Expiry Date</td>
            </tr>
          </thead>

          <tbody>
            {members.map((items, index) => (
              <tr
                key={items.id || index}
                className="flex justify-between px-4 sm:px-6 py-3 border-black hover:bg-indigo-50 text-sm sm:text-base"
              >
                {/* <td className="w-1/12">{items.srNo}</td> */}
                <td className="w-3/12 font-medium">{items.name}</td>
                <td className="w-2/12">{items.contactNo}</td>
                {/* <td className="w-3/12">{items.joiningDate}</td> */}
                <td className="w-3/12 text-red-500">{items.expiryDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {loading && <p className="text-center mt-4">Loading members...</p>}
        {error && <p className="text-center mt-4 text-red-500">{error}</p>}
      </div>
    </div>
  );
}
export default ActiveMembers;
