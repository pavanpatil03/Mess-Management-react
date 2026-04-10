import { useState } from "react";
import MessNav from "./messNav";
import Footer from "./footer";

function NewMemberAdd({ onSubmitClick }) {
  const [inputName, setInputName] = useState("");
  const [inputContact, setInputContact] = useState("");
  const [inputDate, setInputDate] = useState("");

  function submitInfo() {
    if (!inputName || !inputContact || !inputDate) {
      alert("Please fill all fields");
      return;
    }

    onSubmitClick(inputName, inputContact, inputDate);

    setInputName("");
    setInputContact("");
    setInputDate("");
  }

  return (
    <>
      <MessNav />
      <div className="w-screen h-[73vh] flex flex-col">
        <div className="flex-1 flex justify-center items-center">
          <div className="flex flex-col gap-6 w-[90%] md:w-[40%] p-10 md:p-20 rounded-2xl bg-gray-200 shadow-lg">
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
