import { createContext } from "react";

export interface PanelConfig {
  id: string;
  content: React.ReactNode;
  defaultWidth: number;
  minWidth: number;
}

interface ColumnsContextType {
  registerPanel: (panel: PanelConfig) => void;
  unregisterPanel: (id: string) => void;
  closeAll: () => void;
  openAll: () => void;
  isOpen: boolean;
}

export const ColumnsContext = createContext<ColumnsContextType | null>(null);
