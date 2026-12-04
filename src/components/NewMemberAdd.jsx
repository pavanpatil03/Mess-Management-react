import { useContext, useState } from "react";
import MessNav from "./messNav";
import Footer from "./footer";
import { DataMembers } from "../store/Members-store";

function NewMemberAdd({ onSubmitClick }) {
  const memberContext = useContext(DataMembers);
  const [inputName, setInputName] = useState("");
  const [inputContact, setInputContact] = useState("");
  const [inputDate, setInputDate] = useState("");

  async function submitInfo() {
    if (!inputName || !inputContact || !inputDate) {
      alert("Please fill all fields");
      return;
    }

    const submitHandler = onSubmitClick || memberContext.createMember;
    const created = await submitHandler(inputName, inputContact, inputDate);
    if (created === false) return;

    setInputName("");
    setInputContact("");
    setInputDate("");
  }

  return (
    <>
      <MessNav />
      <div className="w-full min-h-[73vh] flex flex-col px-3 sm:px-4">
        <div className="flex-1 flex justify-center items-center">
          <div className="flex flex-col gap-6 w-full sm:w-[90%] md:w-[60%] lg:w-[40%] p-6 sm:p-10 md:p-12 rounded-2xl bg-gray-200 shadow-lg">
            <input
              className="p-2 w-full rounded shadow"
              placeholder="Enter Name"
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
            />

            <input
              className="p-2 w-full rounded shadow"
              type="tel"
              placeholder="Enter Contact Number"
              value={inputContact}
              onChange={(e) => setInputContact(e.target.value)}
            />

            <input
              className="p-2 w-full rounded shadow"
              type="date"
              value={inputDate}
              onChange={(e) => setInputDate(e.target.value)}
            />

            {memberContext.error && <p className="text-red-600 text-sm">{memberContext.error}</p>}

            <button
              type="button"
              className="bg-black text-white px-6 py-2 rounded w-fit hover:bg-gray-800"
              onClick={submitInfo}
            >
              Submit
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default NewMemberAdd;
