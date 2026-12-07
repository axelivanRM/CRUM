"use client";
import React, { useState } from "react";
import styles from "./PasswordInput.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

interface PasswordInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

function PasswordInput({ error, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const type = visible ? "text" : "password";
  const icon = visible ? faEyeSlash : faEye;

  function toggleVisibility() {
    setVisible((prev) => !prev);
  }

  return (
    <div className={styles.container + " " + (error ? styles.error : "")}>
      <input className={styles.input} type={type} {...props} />
      <button
        className={styles.button}
        type="button"
        onClick={toggleVisibility}
      >
        <FontAwesomeIcon icon={icon} />
      </button>
    </div>
  );
}

export default PasswordInput;
