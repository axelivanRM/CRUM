"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/auth/AuthContext";
import ConfirmModal from "@/components/ui/cards/ConfirmModal";
import styles from "./LogoutButton.module.css";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function LogoutButton(){
    const { logoutUser } = useAuth();
    const [open,setOpen] = useState(false);
    const [error,setError] = useState<string | null>(null);

    const handleConfrim = async() =>{
        setError(null);
        const result = await logoutUser();
        if(!result.success){
            setError(result.message || "No se pudo cerrar la sesión");
            return;
        }
        setOpen(false);
    }

    return(
        <>
          <button className= {styles.button} onClick={() => setOpen(true)}>
          <FontAwesomeIcon icon={faRightFromBracket} className={styles.icon} /> 
          Cerrar sesión
          </button>
          <ConfirmModal
            open = {open}
            title="Cerrar sesión"
            message = "¿Estás seguro que deseas cerrar sesión?"
            onConfirm = {handleConfrim}
            onCancel = {() => {
              setOpen(false);
              setError(null);
            }}
            error={error}
            confirmLabel="Cerrar sesión"
            cancelLabel="Cancelar"
          />
        </>
      );
}