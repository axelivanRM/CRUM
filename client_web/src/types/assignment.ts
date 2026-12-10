import { Ambulance } from "./ambulance";
import { Tracking } from "./tracking";
import { Message } from "./message";

export interface Assignment {
  id: number;
  emergencyId: number;
  ambulanceId: number;
  requestedAmbulanceType: "TRANSPORT" | "BASIC" | "ADVANCED" | "INTENSIVE";
  status:
    | "SEARCHING"
    | "ASSIGNING"
    | "PENDING_APPROVAL"
    | "EN_ROUTE"
    | "ON_SCENE"
    | "HOSPITAL_REQUEST"
    | "ON_HOSPITAL"
    | "CONNECTION_LOST"
    | "COMPLETED"
    | "CANCELLED";
  ambulance: Ambulance | null;
  tracking: Tracking[];
  messages: Message[];
}
