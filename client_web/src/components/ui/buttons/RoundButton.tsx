import styles from "./RoundButton.module.css";
import { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface RoundButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: IconDefinition;
}

export default function RoundButton({
  icon,
  children,
  ...props
}: RoundButtonProps) {
  return (
    <button className={styles.container} {...props}>
      {icon && (
        <div className={styles.icon}>
          <FontAwesomeIcon icon={icon} />
        </div>
      )}
      <div className={styles.content} />
    </button>
  );
}
