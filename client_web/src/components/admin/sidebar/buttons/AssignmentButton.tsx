"use client";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import SidebarButton from "@/components/ui/buttons/SidebarButton";
import { useAdminContext } from "@/contexts/admin/AdminContext";
import { useState } from "react";

export default function AssignmentsButton(){

    const { activeSection, setActiveSection} = useAdminContext();

    return(
        <SidebarButton
         icon= {faCheckCircle}
         isSelected={activeSection === "assignments"}
          onClick={() => setActiveSection("assignments")}
        >
            Asignaciones
        </SidebarButton>
    );
}