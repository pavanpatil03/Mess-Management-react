import { useContext } from "react";
import { DataMembers } from "../store/Members-store.jsx";

export function useMessData() {
  return useContext(DataMembers);
}
