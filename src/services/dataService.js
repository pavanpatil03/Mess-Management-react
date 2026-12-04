import { DATA_MODE } from "../config/dataMode.js";
import * as httpApi from "./api/messHttp.js";
import * as mockApi from "./mock/messMock.js";

const impl = DATA_MODE === "api" ? httpApi : mockApi;

export const dataService = {
  loadState: () => impl.loadState(),
  createMember: (member, actor) => impl.createMember(member, actor),
  updateMember: (memberId, member, actor) => impl.updateMember(memberId, member, actor),
  updateAttendance: (memberId, payload, actor) => impl.updateAttendance(memberId, payload, actor),
  deleteMember: (memberId, actor) => impl.deleteMember(memberId, actor),
  saveSettings: (payload, actor) => impl.saveSettings(payload, actor),
  resetDemoData: (actor) => impl.resetDemoData(actor),
};
