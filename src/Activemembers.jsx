import MessNav from "./messNav.jsx";
import Footer from "./footer.jsx";

function ActiveMembers({ data }) {
  return (
    <div>
      <MessNav />
      <div>
        <table className="w-full max-w-6xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
          <thead className="bg-indigo-600 text-white">
            <tr className="flex justify-between px-6 py-4 text-lg font-semibold">
              <td className="w-1/12">Sr No</td>
              <td className="w-3/12">Name</td>
              <td className="w-2/12">Contact</td>
              <td className="w-3/12">Joining Date</td>
              <td className="w-3/12">Expiry Date</td>
            </tr>
          </thead>

          <tbody>
            {data.map((items, index) => (
              <tr
                key={index}
                className="flex justify-between px-6 py-3 border-black hover:bg-indigo-50"
              >
                <td className="w-1/12">{items.srNo}</td>
                <td className="w-3/12 font-medium">{items.name}</td>
                <td className="w-2/12">{items.contactNo}</td>
                <td className="w-3/12">{items.joiningDate}</td>
                <td className="w-3/12 text-red-500">{items.expiryDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Footer />
    </div>
  );
}
export default ActiveMembers;
