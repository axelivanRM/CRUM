"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faMinus } from "@fortawesome/free-solid-svg-icons";
import styles from "./QuantityInput.module.css";

interface QuantityInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  text: string;
  defaultValue?: number;
  error?: boolean;
}

export default function QuantityInput({
  text,
  defaultValue = 0,
  error,
  ...props
}: QuantityInputProps) {
  const [quantity, setQuantity] = useState(defaultValue);

  const handleAddButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setQuantity(quantity + 1);
  };

  const handleSubtractButtonClick = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
    if (quantity > 0) setQuantity(quantity - 1);
  };

  return (
    <div className={styles.container + " " + (error ? styles.error : "")}>
      <label className={styles.text} htmlFor={props.id}>
        {text}
      </label>
      <input
        hidden
        disabled
        className={styles.input}
        type="number"
        value={quantity}
        {...props}
      />
      <div className={styles.quantityContainer}>
        <button
          className={styles.quantityButton}
          onClick={handleSubtractButtonClick}
          type="button"
        >
          <FontAwesomeIcon className={styles.icon} icon={faMinus} />
        </button>
        <p className={styles.quantity}>{quantity}</p>
        <button
          className={styles.quantityButton}
          onClick={handleAddButtonClick}
          type="button"
        >
          <FontAwesomeIcon className={styles.icon} icon={faPlus} />
        </button>
      </div>
    </div>
  );
}
