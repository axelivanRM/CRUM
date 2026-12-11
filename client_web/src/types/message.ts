import { User } from "./user";

/*
export interface Message {
  to: number;
  from: User;
  timestamp: number;
  content: string;
  delivered?: boolean;
}
*/

export interface Message {
  id: number;
  assignmentId: number;
  senderId: number;
  receiverId: number;
  content: string;
  sentAt: string;
  receivedAt: string | null;
  readAt: string | null;
  status: "SENT" | "RECEIVED" | "READ" | "FAILED";
}
