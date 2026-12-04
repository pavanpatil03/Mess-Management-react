import { useMemo, useState } from "react";
import MessNav from "./messNav.jsx";
import Cards from "./cards.jsx";
import Members from "./members.jsx";
import Footer from "./footer.jsx";
import NewMemberAdd from "./NewMemberAdd.jsx";
import ActiveMembers from "./Activemembers.jsx";
import { CardsData } from "../store/cards-store.jsx";
import { useMessData } from "../context/useMessData.js";

function Home() {
  const { stats, createMember, setError, canAddMember } = useMessData();
  const [view, setView] = useState("home");

  const cardsData = useMemo(
    () => [
      { name: "Total Members", numbers: stats.total, bgColor: "#2563EB" },
      { name: "Present Today", numbers: stats.present, bgColor: "#22C55E" },
      { name: "Absent Today", numbers: stats.absent, bgColor: "#7fa0c1" },
      { name: "Add Member", numbers: 0, bgColor: "#F59E0B" },
      { name: "Expired", numbers: stats.expired, bgColor: "#EF4444" },
    ],
    [stats],
  );

  function handleCardClick(index) {
    if (index === 3) {
      if (!canAddMember) {
        setError("Only admin and staff can add members.");
        return;
      }
      setError("");
      setView("addMember");
    }
    if (index === 0) setView("activeMember");
  }

  async function handleAddMember(name, contactNo, joiningDate) {
    const created = await createMember(name, contactNo, joiningDate);
    if (created) setView("home");
    return created;
  }

  return (
    <CardsData.Provider value={cardsData}>
      {view === "home" && (
        <div className="min-h-screen bg-slate-100">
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

      {view === "addMember" && <NewMemberAdd onSubmitClick={handleAddMember} />}
    </CardsData.Provider>
  );
}

export default Home;
