import styles from "./TextInput.module.css";

interface TextInputProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
  ref?: React.Ref<HTMLTextAreaElement>;
}

export default function TextInput({ error, ...props }: TextInputProps) {
  return (
    <div className={styles.container + " " + (error ? styles.error : "")}>
      <textarea {...props} className={styles.input} />
    </div>
  );
}
