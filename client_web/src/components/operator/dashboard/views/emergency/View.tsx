"use client";

import { useState } from "react";
import { useDashboardContext } from "@/contexts/operator/DashboardContext";
import Panel from "@/components/ui/columns/Panel";
import Columns from "@/components/ui/columns/Columns";
import AmbulancesPanel from "./panels/AmbulancesPanel";
import AssignmentPanel from "./panels/AssignmentPanel";
import { Assignment, Emergencie, Alternatives } from "@/types";

interface ViewProps {
  emergency: Emergencie;
}

export default function View({ emergency }: ViewProps) {
  const { closeView } = useDashboardContext();
  const [activeAssignment, setActiveAssignment] = useState<Assignment | null>(
    null,
  );

  return (
    <Columns>
      <Panel
        position={1}
        title={`Emergencia ${emergency.id}`}
        onClose={closeView}
      >
        <AmbulancesPanel
          assignments={emergency.assignments}
          onAssignmentClick={setActiveAssignment}
          activeAssignment={activeAssignment}
        />
      </Panel>
      {activeAssignment && (
        <Panel
          position={2}
          title={
            activeAssignment.ambulance
              ? `Ambulancia ${activeAssignment.ambulance.id}`
              : `${activeAssignment.requestedAmbulanceType} ${activeAssignment.id}`
          }
          onClose={() => setActiveAssignment(null)}
        >
          <AssignmentPanel assignment={activeAssignment} />
        </Panel>
      )}
    </Columns>
  );
}
