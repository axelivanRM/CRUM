import styles from "./Label.module.css";

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children?: React.ReactNode;
}

function Label({ children, ...props }: LabelProps) {
  return (
    <label className={styles.container} {...props}>
      {children}
    </label>
  );
}

export default Label;
