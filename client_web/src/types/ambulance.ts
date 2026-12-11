export interface Ambulance {
  id: number;
  ambulanceType: "TRANSPORT" | "BASIC" | "ADVANCED" | "INTENSIVE";
  licensePlate: string;
  operationalBase: string;
}
