import styles from "./Button.module.css";
import { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  icon?: IconDefinition;
}

export default function Button({ icon, children, ...props }: ButtonProps) {
  return (
    <button className={styles.container} {...props}>
      {icon && (
        <div className={styles.icon}>
          <FontAwesomeIcon icon={icon} />
        </div>
      )}
      <div className={styles.content}>{children}</div>
    </button>
  );
}
