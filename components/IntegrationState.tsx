"use client";

import { createContext, useContext, useState } from "react";
import { DEMO_DATE, DEMO_NOW, INTEGRATIONS, type Integration } from "@/data/suirei";

const SIMULATED_SYNC_TIME = `${DEMO_DATE} 14:53`;
type IntegrationState = {
  systems: Integration[];
  lastCheck: string;
  syncAll: () => void;
  importSystem: (id: string) => void;
  connectSystem: (id: string) => void;
};
const IntegrationContext = createContext<IntegrationState | null>(null);

export function IntegrationProvider({ children }: { children: React.ReactNode }) {
  const [systems, setSystems] = useState(INTEGRATIONS);
  const [lastCheck, setLastCheck] = useState(DEMO_NOW);

  function syncAll() {
    setSystems((current) => current.map((system) =>
      system.status === "connected" ? { ...system, lastSync: SIMULATED_SYNC_TIME } : system
    ));
    setLastCheck(SIMULATED_SYNC_TIME);
  }

  function importSystem(id: string) {
    setSystems((current) => current.map((system) =>
      system.id === id ? { ...system, lastSync: `${SIMULATED_SYNC_TIME}（手動）` } : system
    ));
  }

  function connectSystem(id: string) {
    setSystems((current) => current.map((system) => system.id === id ? {
      ...system,
      status: "connected",
      covered: system.total,
      scopeNote: `${system.total}/${system.total}施設`,
      lastSync: SIMULATED_SYNC_TIME,
      issueTitle: "接続済み（デモ更新）",
      issueDetail: "デモ上で全施設の項目マッピングを完了し、自動連携できる状態に更新しました。",
      fields: system.fields.map((field) => ({ ...field, state: "連携済", ok: true }))
    } : system));
  }

  return (
    <IntegrationContext.Provider value={{ systems, lastCheck, syncAll, importSystem, connectSystem }}>
      {children}
    </IntegrationContext.Provider>
  );
}

export function useIntegrations() {
  const state = useContext(IntegrationContext);
  if (!state) throw new Error("useIntegrations requires IntegrationProvider");
  return state;
}
