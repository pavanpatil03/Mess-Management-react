import { useState } from "react";
import MessNav from "./messNav.jsx";
import Cards from "./cards.jsx";
import Members from "./members.jsx";
import Footer from "./footer.jsx";
import NewMemberAdd from "./NewMemberAdd.jsx";
import ActiveMembers from "./Activemembers.jsx";
import { DataMembers } from "../store/Members-store.jsx";
import { CardsData } from "../store/cards-store.jsx";

function Home() {
  const initialMembers = [
    {
      srNo: 1,
      name: "Sanjay Chavan",
      contactNo: "9876543210",
      joiningDate: "2024-01-10",
      expiryDate: "2024-02-10",
    },
    {
      srNo: 2,
      name: "Parmeshwar Gaikwad",
      contactNo: "9823456712",
      joiningDate: "2024-02-05",
      expiryDate: "2024-03-05",
    },
    {
      srNo: 3,
      name: "Anand Patil",
      contactNo: "9898765432",
      joiningDate: "2024-03-01",
      expiryDate: "2024-04-01",
    },
    {
      srNo: 4,
      name: "Shivam Sawant",
      contactNo: "9765432189",
      joiningDate: "2024-01-20",
      expiryDate: "2024-02-20",
    },
    {
      srNo: 5,
      name: "Malhari Renuse",
      contactNo: "9765432199",
      joiningDate: "2024-01-20",
      expiryDate: "2024-02-20",
    },
    {
      srNo: 6,
      name: "Abhi Nare",
      contactNo: "9765432199",
      joiningDate: "2024-01-20",
      expiryDate: "2024-02-20",
    },
  ];

  const [members, setMembers] = useState(initialMembers);
  const [view, setView] = useState("home");

  const cardsData = [
    { name: "Total Members", numbers: members.length, bgColor: "#2563EB" },
    { name: "Present Today", numbers: 5, bgColor: "#22C55E" },
    { name: "Absent Today", numbers: 7, bgColor: "#7fa0c1" },
    { name: "Add Member", numbers: 0, bgColor: "#F59E0B" },
    { name: "Expired", numbers: 3, bgColor: "#EF4444" },
  ];

  function handleCardClick(index) {
    if (index === 3) setView("addMember");
    if (index === 0) setView("activeMember");
  }

  function handleAddMember(name, contactNo, joiningDate) {
    const newMember = {
      srNo: members.length + 1,
      name,
      contactNo,
      joiningDate,
      expiryDate: "2024-03-08",
    };

    setMembers([...members, newMember]);
    setView("home");
  }

  return (
    <CardsData.Provider value={cardsData}>
      <DataMembers.Provider value={members}>
        {view === "home" && (
          <div>
            <MessNav />
            <Cards onCardClick={handleCardClick} />
            <Members />
            <Footer />
          </div>
        )}

        {view === "activeMember" && (
          <div className="flex flex-col gap-20">
            <MessNav />
            <ActiveMembers />
            <Footer />
          </div>
        )}

        {view === "addMember" && (
          <>
            <NewMemberAdd />
          </>
        )}
      </DataMembers.Provider>
    </CardsData.Provider>
  );
}

export default Home;
