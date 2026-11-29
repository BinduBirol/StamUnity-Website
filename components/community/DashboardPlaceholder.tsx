import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { Panel } from "@/components/community/Panel";
import { dashboardPanels } from "@/components/community/dashboardPanels";

/**
 * Shown while the community API is not connected. It displays no numbers —
 * only what each panel will contain and a dashed, empty chart area.
 */
export function DashboardPlaceholder({
  exclude = [],
  children,
}: {
  /** Panel keys already shown live elsewhere, so they are not repeated as placeholders. */
  exclude?: string[];
  /** Live <li> panels rendered ahead of the placeholders. */
  children?: ReactNode;
}) {
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {children}
      {dashboardPanels.filter((panel) => !exclude.includes(panel.key)).map(({ key, title, icon, description, accent }) => (
        <li key={key}>
          <Panel
            title={title}
            icon={icon}
            accent={accent}
            description={description}
            badge={<Badge tone="neutral">Coming soon</Badge>}
            className="h-full"
          >
            <div
              aria-hidden
              className="flex h-24 items-center justify-center rounded-2xl border border-dashed border-line text-sm text-muted/70"
            >
              Live data will appear here
            </div>
          </Panel>
        </li>
      ))}
    </ul>
  );
}
