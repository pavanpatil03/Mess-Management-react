import { createContext } from "react";

export const DataMembers = createContext({
  members: [],
  loading: false,
  error: "",
  searchTerm: "",
  selectedDate: "",
  statusFilter: "all",
  setSearchTerm: () => {},
  setSelectedDate: () => {},
  setStatusFilter: () => {},
  createMember: async () => {},
  markAttendance: async () => {},
  removeMember: async () => {},
});
