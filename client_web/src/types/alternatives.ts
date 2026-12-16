import { Ambulance } from "./ambulance";

export interface Alternatives{
    ambulanceType: String;
    key: String;
    alternatives: Ambulance[];
    assignmentId: number;
}