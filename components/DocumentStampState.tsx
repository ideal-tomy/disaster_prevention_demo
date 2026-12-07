"use client";

import { createContext, useContext, useState } from "react";
import { FACILITY_DOCUMENTS } from "@/data/suirei";

type FacilityKey = keyof typeof FACILITY_DOCUMENTS;
type StampState = {
  stamps: Record<FacilityKey, boolean>;
  toggleStamp: (key: FacilityKey) => void;
};

const StampContext = createContext<StampState | null>(null);

export function DocumentStampProvider({ children }: { children: React.ReactNode }) {
  const [stamps, setStamps] = useState<Record<FacilityKey, boolean>>({
    gym: FACILITY_DOCUMENTS.gym.stamped,
    north: FACILITY_DOCUMENTS.north.stamped,
    east: FACILITY_DOCUMENTS.east.stamped
  });

  function toggleStamp(key: FacilityKey) {
    setStamps((current) => ({ ...current, [key]: !current[key] }));
  }

  return <StampContext.Provider value={{ stamps, toggleStamp }}>{children}</StampContext.Provider>;
}

export function useDocumentStamps() {
  const state = useContext(StampContext);
  if (!state) throw new Error("useDocumentStamps requires DocumentStampProvider");
  return state;
}
