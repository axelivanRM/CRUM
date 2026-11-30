import styles from "./SearchInput.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

interface SearchInputProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export default function SearchInput({ error, ...props }: SearchInputProps) {
  return (
    <div className={styles.container + " " + (error ? styles.error : "")}>
      <div className={styles.icon}>
        <FontAwesomeIcon icon={faMagnifyingGlass} />
      </div>
      <textarea className={styles.input} {...props} />
    </div>
  );
}
