import { Assignment } from "./assignment";

export interface Emergencie {
  id: number;
  contactPhone: string;
  emergencyType: "HIGH" | "MEDIUM" | "LOW";
  status: "ACTIVE" | "COMPLETED" | "CANCELLED";
  description: string;
  location: {
    latitude: number;
    longitude: number;
  };
  assignments: Assignment[];
}
