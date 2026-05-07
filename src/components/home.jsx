import { useEffect, useMemo, useState } from "react";
import MessNav from "./messNav.jsx";
import Cards from "./cards.jsx";
import Members from "./members.jsx";
import Footer from "./footer.jsx";
import NewMemberAdd from "./NewMemberAdd.jsx";
import ActiveMembers from "./Activemembers.jsx";
import { DataMembers } from "../store/Members-store.jsx";
import { CardsData } from "../store/cards-store.jsx";
import {
  createMember as createMemberApi,
  deleteMember,
  fetchMembers,
  updateAttendance,
} from "../api/membersApi.js";

function Home() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().slice(0, 10),
  );
  const [statusFilter, setStatusFilter] = useState("all");
  const [view, setView] = useState("home");

  async function loadMembers(query = "") {
    setLoading(true);
    setError("");
    try {
      const data = await fetchMembers(query);
      setMembers(data);
    } catch (apiError) {
      setError(apiError.message || "Failed to load members");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMembers();
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      loadMembers(searchTerm);
    }, 350);
    return () => clearTimeout(timeout);
  }, [searchTerm]);

  const presentCount = useMemo(
    () => members.filter((member) => member.isPresentToday).length,
    [members],
  );
  const expiredCount = useMemo(
    () =>
      members.filter((member) => new Date(member.expiryDate) < new Date()).length,
    [members],
  );

  const cardsData = [
    { name: "Total Members", numbers: members.length, bgColor: "#2563EB" },
    { name: "Present Today", numbers: presentCount, bgColor: "#22C55E" },
    {
      name: "Absent Today",
      numbers: Math.max(members.length - presentCount, 0),
      bgColor: "#7fa0c1",
    },
    { name: "Add Member", numbers: 0, bgColor: "#F59E0B" },
    { name: "Expired", numbers: expiredCount, bgColor: "#EF4444" },
  ];

  function handleCardClick(index) {
    if (index === 3) setView("addMember");
    if (index === 0) setView("activeMember");
  }

  async function handleAddMember(name, contactNo, joiningDate) {
    const payload = {
      name,
      contactNo,
      joiningDate,
      expiryDate: new Date(
        new Date(joiningDate).setMonth(new Date(joiningDate).getMonth() + 1),
      )
        .toISOString()
        .slice(0, 10),
    };

    try {
      setError("");
      await createMemberApi(payload);
      await loadMembers(searchTerm);
    } catch (apiError) {
      setError(apiError.message || "Unable to create member");
      return;
    }
    setView("home");
  }

  async function handleAttendance(memberId, isPresentToday) {
    try {
      setError("");
      await updateAttendance(memberId, {
        date: selectedDate,
        isPresentToday,
      });
      await loadMembers(searchTerm);
    } catch (apiError) {
      setError(apiError.message || "Unable to update attendance");
    }
  }

  async function handleRemoveMember(memberId) {
    try {
      setError("");
      await deleteMember(memberId);
      await loadMembers(searchTerm);
    } catch (apiError) {
      setError(apiError.message || "Unable to delete member");
    }
  }

  const filteredMembers = useMemo(() => {
    if (statusFilter === "present") {
      return members.filter((member) => member.isPresentToday);
    }
    if (statusFilter === "absent") {
      return members.filter((member) => !member.isPresentToday);
    }
    if (statusFilter === "expiringSoon") {
      const today = new Date();
      const sevenDays = new Date();
      sevenDays.setDate(today.getDate() + 7);
      return members.filter((member) => {
        const expiry = new Date(member.expiryDate);
        return expiry >= today && expiry <= sevenDays;
      });
    }
    return members;
  }, [members, statusFilter]);

  const memberContextValue = {
    members: filteredMembers,
    loading,
    error,
    searchTerm,
    selectedDate,
    statusFilter,
    setSearchTerm,
    setSelectedDate,
    setStatusFilter,
    createMember: handleAddMember,
    markAttendance: handleAttendance,
    removeMember: handleRemoveMember,
  };

  return (
    <CardsData.Provider value={cardsData}>
      <DataMembers.Provider value={memberContextValue}>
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

        {view === "addMember" && (
          <>
            <NewMemberAdd onSubmitClick={handleAddMember} />
          </>
        )}
      </DataMembers.Provider>
    </CardsData.Provider>
  );
}

export default Home;
