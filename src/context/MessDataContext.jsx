import { useEffect, useMemo, useState } from "react";
import { DATA_MODE } from "../config/dataMode.js";
import { useAuth } from "./useAuth.js";
import { DataMembers } from "../store/Members-store.jsx";
import { dataService } from "../services/dataService.js";
import { PAGE_SIZE, paginate, queryMembers } from "../services/mock/memberQuery.js";
import { addDaysISO, todayISO } from "../utils/dates.js";
import { validateMember, validateNewMember, validateSettings } from "../utils/validate.js";
import { DB_CHANGE_EVENT, DB_KEY, blankState, pickPublic, readDb } from "../utils/storage.js";

function initialSnapshot() {
  if (DATA_MODE === "mock") return pickPublic(readDb());
  return blankState();
}

export function MessDataProvider({ children }) {
  const { user } = useAuth();
  const initial = initialSnapshot();
  const [allMembers, setAllMembers] = useState(initial.members);
  const [settings, setSettings] = useState(initial.settings);
  const [activities, setActivities] = useState(initial.activities);
  const [notifications, setNotifications] = useState(initial.notifications);
  const [loading, setLoading] = useState(DATA_MODE === "api");
  const [error, setError] = useState("");
  const [searchTerm, setSearchTermState] = useState("");
  const [selectedDate, setSelectedDateState] = useState(todayISO());
  const [statusFilter, setStatusFilterState] = useState("all");
  const [sortBy, setSortByState] = useState("name");
  const [page, setPage] = useState(1);

  function apply(state) {
    setAllMembers(state.members || []);
    setSettings(state.settings || null);
    setActivities(state.activities || []);
    setNotifications(state.notifications || []);
  }

  useEffect(() => {
    if (DATA_MODE !== "mock") return undefined;
    const sync = () => apply(pickPublic(readDb()));
    const onStorage = (event) => {
      if (event.key === DB_KEY) sync();
    };
    window.addEventListener(DB_CHANGE_EVENT, sync);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(DB_CHANGE_EVENT, sync);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    if (DATA_MODE !== "api") return undefined;
    let ignore = false;
    dataService
      .loadState()
      .then((state) => {
        if (!ignore) apply(state);
      })
      .catch((loadError) => {
        if (!ignore) setError(loadError.message || "Failed to load data");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  const canAddMember = user?.role === "admin" || user?.role === "staff";
  const canEditMember = canAddMember;
  const canEditAttendance = canAddMember;
  const canDelete = user?.role === "admin";
  const canEditSettings = user?.role === "admin";

  const visibleMembers = useMemo(
    () => (user?.role === "member" ? allMembers.filter((member) => member.id === user.memberId) : allMembers),
    [allMembers, user],
  );

  const filteredMembers = useMemo(
    () =>
      queryMembers(visibleMembers, {
        search: searchTerm,
        status: statusFilter,
        selectedDate,
        sortBy,
      }),
    [visibleMembers, searchTerm, statusFilter, selectedDate, sortBy],
  );

  const pager = useMemo(() => paginate(filteredMembers, page, PAGE_SIZE), [filteredMembers, page]);

  const stats = useMemo(() => {
    const today = todayISO();
    const soon = addDaysISO(today, 7);
    const dated = queryMembers(visibleMembers, { selectedDate, status: "all", sortBy: "name" });
    const present = dated.filter((member) => member.isPresentToday).length;
    return {
      total: visibleMembers.length,
      present,
      absent: Math.max(visibleMembers.length - present, 0),
      expired: visibleMembers.filter((member) => member.expiryDate < today).length,
      expiringSoon: visibleMembers.filter((member) => member.expiryDate >= today && member.expiryDate <= soon).length,
    };
  }, [visibleMembers, selectedDate]);

  function setSearchTerm(value) {
    setSearchTermState(value);
    setPage(1);
  }
  function setStatusFilter(value) {
    setStatusFilterState(value);
    setPage(1);
  }
  function setSortBy(value) {
    setSortByState(value);
    setPage(1);
  }
  function setSelectedDate(value) {
    setSelectedDateState(value);
    setPage(1);
  }

  async function createMember(name, contactNo, joiningDate) {
    if (!canAddMember) {
      setError("Only admin and staff can add members.");
      return false;
    }
    const validation = validateNewMember(name, contactNo, joiningDate);
    if (validation) {
      setError(validation);
      return false;
    }
    const expiryDate = addDaysISO(joiningDate, Number(settings?.autoExpiryDays || 30));
    try {
      const next = await dataService.createMember(
        { name: name.trim(), contactNo: contactNo.trim(), joiningDate, expiryDate },
        user,
      );
      apply(next);
      setError("");
      return true;
    } catch (actionError) {
      setError(actionError.message || "Unable to create member");
      return false;
    }
  }

  async function updateMember(memberId, form) {
    if (!canEditMember) {
      setError("Only admin and staff can edit members.");
      return false;
    }
    const validation = validateMember(form);
    if (validation) {
      setError(validation);
      return false;
    }
    try {
      const next = await dataService.updateMember(
        memberId,
        {
          name: form.name.trim(),
          contactNo: form.contactNo.trim(),
          joiningDate: form.joiningDate,
          expiryDate: form.expiryDate,
        },
        user,
      );
      apply(next);
      setError("");
      return true;
    } catch (actionError) {
      setError(actionError.message || "Unable to update member");
      return false;
    }
  }

  async function markAttendance(memberId, isPresentToday) {
    if (!canEditAttendance) {
      setError("Only admin and staff can mark attendance.");
      return;
    }
    try {
      const next = await dataService.updateAttendance(
        memberId,
        { date: selectedDate, isPresentToday },
        user,
      );
      apply(next);
      setError("");
    } catch (actionError) {
      setError(actionError.message || "Unable to update attendance");
    }
  }

  async function removeMember(memberId) {
    if (!canDelete) {
      setError("Only an admin can remove members.");
      return;
    }
    try {
      const next = await dataService.deleteMember(memberId, user);
      apply(next);
      setError("");
    } catch (actionError) {
      setError(actionError.message || "Unable to delete member");
    }
  }

  async function saveSettings(form) {
    if (!canEditSettings) {
      setError("Only an admin can change settings.");
      return false;
    }
    const validation = validateSettings(form);
    if (validation) {
      setError(validation);
      return false;
    }
    try {
      const next = await dataService.saveSettings(
        {
          messName: form.messName.trim(),
          mealPrice: Number(form.mealPrice),
          autoExpiryDays: Number(form.autoExpiryDays),
          supportPhone: form.supportPhone.trim(),
        },
        user,
      );
      apply(next);
      setError("");
      return true;
    } catch (actionError) {
      setError(actionError.message || "Failed to save settings");
      return false;
    }
  }

  async function restoreDemoData() {
    if (DATA_MODE !== "mock") {
      setError("Restore demo data is available when DATA_MODE is mock.");
      return false;
    }
    if (!canEditSettings) {
      setError("Only an admin can restore demo data.");
      return false;
    }
    try {
      const next = await dataService.resetDemoData(user);
      apply(next);
      setError("");
      setPage(1);
      return true;
    } catch (actionError) {
      setError(actionError.message || "Unable to restore demo data");
      return false;
    }
  }

  const value = {
    members: filteredMembers,
    pagedMembers: pager.items,
    allMembers: visibleMembers,
    page: pager.page,
    totalPages: pager.totalPages,
    totalFiltered: pager.total,
    pageStart: pager.start,
    pageEnd: pager.end,
    setPage,
    sortBy,
    setSortBy,
    settings,
    activities,
    notifications,
    stats,
    loading,
    error,
    setError,
    searchTerm,
    selectedDate,
    statusFilter,
    setSearchTerm,
    setSelectedDate,
    setStatusFilter,
    createMember,
    updateMember,
    markAttendance,
    removeMember,
    saveSettings,
    restoreDemoData,
    canAddMember,
    canEditMember,
    canEditAttendance,
    canDelete,
    canEditSettings,
  };

  return <DataMembers.Provider value={value}>{children}</DataMembers.Provider>;
}
