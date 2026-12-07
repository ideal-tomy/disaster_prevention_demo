"use client";

import { ConsoleShell } from "@/components/ConsoleShell";
import { DocumentStampProvider } from "@/components/DocumentStampState";
import { IncidentProvider } from "@/components/IncidentState";
import { IntegrationProvider } from "@/components/IntegrationState";
import { ReviewProvider } from "@/components/ReviewState";

export function ConsoleFrame({ children }: { children: React.ReactNode }) {
  return (
    <ReviewProvider>
      <IncidentProvider>
        <DocumentStampProvider>
          <IntegrationProvider>
            <ConsoleShell>{children}</ConsoleShell>
          </IntegrationProvider>
        </DocumentStampProvider>
      </IncidentProvider>
    </ReviewProvider>
  );
}
