export interface User {
  id: number;
  username: string;
  role: "AMBULANCE" | "OPERATOR" | "ADMIN";
}
