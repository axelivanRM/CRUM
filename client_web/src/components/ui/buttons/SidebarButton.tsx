import styles from "./SidebarButton.module.css";
import { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface SidebarButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  icon?: IconDefinition;
  isSelected?: boolean;
}

export default function SidebarButton({
  icon,
  children,
  isSelected,
  ...props
}: SidebarButtonProps) {
  return (
    <button
      className={
        styles.container +
        " " +
        (isSelected ? styles.isSelected : styles.default)
      }
      {...props}
    >
      {icon && (
        <div className={styles.icon}>
          <FontAwesomeIcon icon={icon} />
        </div>
      )}
      {children}
    </button>
  );
}
