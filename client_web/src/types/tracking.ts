import { Message } from "@/types";

export interface Tracking {
  id: number;
  timestamp: number;
  event: string;
  data: Message | Object;
}
