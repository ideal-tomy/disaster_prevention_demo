"use client";

import { ConsoleShell } from "@/components/ConsoleShell";
import { DocumentStampProvider } from "@/components/DocumentStampState";
import { IncidentProvider } from "@/components/IncidentState";
import { ReviewProvider } from "@/components/ReviewState";

export function ConsoleFrame({ children }: { children: React.ReactNode }) {
  return (
    <ReviewProvider>
      <IncidentProvider>
        <DocumentStampProvider>
          <ConsoleShell>{children}</ConsoleShell>
        </DocumentStampProvider>
      </IncidentProvider>
    </ReviewProvider>
  );
}
