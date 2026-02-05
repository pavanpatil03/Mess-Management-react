import { useState } from "react";
import MessNav from "./messNav";
import Footer from "./footer";

function NewMemberAdd(onSubmiting) {
  const [inputName, stInputName] = useState();
  const [inputContact, setInputContact] = useState();
  const [inputDate, setInputDate] = useState();
}
function handleNameInput(evt) {
  setName(evt.target.value);
}
function handleContactInput(evt) {
  setContact(evt.target.value);
}
function handleDateInput(evt) {
  setJoinDate(evt.target.value);
}
function submitInfo(e, name, contact, joinDate) {
  e.preventDefault();

  if (!name || !contact || !joinDate) {
    alert("Please fill all fields ");
    return;

    onSubmiting(name, contact, joinDate);
  }

  return (
    <div className="w-screen h-screen flex flex-col">
      <MessNav />

      <div className="flex-1 flex justify-center items-center">
        <form
          onSubmit={submitInfo}
          className="flex flex-col gap-6 w-[90%] md:w-[40%] p-10 md:p-20 rounded-2xl bg-gray-200 shadow-lg"
        >
          <input
            className="p-2 w-full rounded shadow  "
            placeholder="Enter Name"
            onChange={(evt) => {
              handleNameInput(evt);
            }}
          />

          <input
            className="p-2 w-full rounded shadow"
            type="tel"
            placeholder="Enter Contact Number"
            onChange={(evt) => {
              handleContactInput(evt);
            }}
          />

          <input
            className="p-2 w-full rounded shadow"
            type="date"
            onChange={(evt) => {
              handleDateInput(evt);
            }}
          />

          <button
            type="submit"
            className="bg-black text-white px-6 py-2 rounded w-fit hover:bg-gray-800"
          >
            Submit
          </button>
        </form>
      </div>

      <Footer />
    </div>
  );
}

export default NewMemberAdd;
