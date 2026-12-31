"use client";

import styles from "./ConfirmModal.module.css";

interface ConfirmModalProps {
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  error?: string | null;
  confirmLabel?: string;
  cancelLabel?: string;
}

export default function ConfirmModal({
    open,
    title,
    message,
    onConfirm,
    onCancel,
    error,
    confirmLabel,
    cancelLabel
}: ConfirmModalProps) {
    if (!open) return null;

    return(
        <div className={styles.overlay}>
            <div className={styles.modal}>
                 <h3 className={styles.title}>{title}</h3>
                <p className={styles.message}>{message}</p>

                {error && <p className={styles.error}>{error}</p>}
                <div className={styles.actions}>
                    <button className={styles.cancelButton} onClick={onCancel}>
                        {cancelLabel}
                    </button>
                    <button className={styles.confirmButton} onClick={onConfirm}>
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}