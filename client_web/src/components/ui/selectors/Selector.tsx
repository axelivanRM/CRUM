"use client";

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import styles from "./Selector.module.css";

type Option = {
  value: string;
  text: string;
};

interface SelectorProps extends React.HTMLAttributes<HTMLSelectElement> {
  options: Option[];
  defaultValue?: string;
}

function Selector({ options, defaultValue = "", ...props }: SelectorProps) {
  const [selectedOption, setSelectedOption] = useState(defaultValue);

  useEffect(() => {
    setSelectedOption(defaultValue);
  }, [defaultValue]);

  const handleOptionClick = (event: React.MouseEvent<HTMLLIElement>) => {
    const optionValue = (event.currentTarget as any).getAttribute(
      "option-value",
    );

    setSelectedOption(optionValue);
  };

  return (
    <>
      <select
        hidden
        disabled
        value={selectedOption}
        //onChange={undefined}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.text}
          </option>
        ))}
      </select>

      <ul className={styles.container}>
        {options.map((option) => (
          <li
            key={option.value}
            option-value={option.value}
            onClick={handleOptionClick}
          >
            <div
              className={
                styles.optionContainer +
                (selectedOption == option.value ? " " + styles.selected : "")
              }
            >
              <div className={styles.optionText}>{option.text}</div>
              {selectedOption == option.value && (
                <FontAwesomeIcon className={styles.icon} icon={faCheck} />
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Selector;
export type { Option };
