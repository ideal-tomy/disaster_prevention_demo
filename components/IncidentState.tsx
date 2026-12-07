"use client";

import { createContext, useContext, useState } from "react";
import { INCIDENT } from "@/data/suirei";

type IncidentStatus = {
  confirmed: boolean;
  completed: boolean[];
  toggleAction: (index: number) => void;
  toggleConfirmed: () => void;
};

const IncidentContext = createContext<IncidentStatus | null>(null);

export function IncidentProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState(() => ({
    confirmed: false,
    completed: INCIDENT.actions.map(() => false)
  }));

  function toggleAction(index: number) {
    setStatus((current) => {
      const completed = current.completed.map((checked, position) => position === index ? !checked : checked);
      return { completed, confirmed: current.confirmed || completed.every(Boolean) };
    });
  }

  function toggleConfirmed() {
    setStatus((current) => ({ ...current, confirmed: !current.confirmed }));
  }

  return (
    <IncidentContext.Provider value={{ ...status, toggleAction, toggleConfirmed }}>
      {children}
    </IncidentContext.Provider>
  );
}

export function useIncidentStatus() {
  const status = useContext(IncidentContext);
  if (!status) throw new Error("useIncidentStatus requires IncidentProvider");
  return status;
}
