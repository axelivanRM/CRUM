import { Emergencie } from "./emergencie";
import { Hospital } from "./hospital";

export interface OperatorData {
  activeEmergencies: Emergencie[];
  hospitals: Hospital[];
}
