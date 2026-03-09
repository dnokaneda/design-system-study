import { Input as InputBase } from '@base-ui/react/input';
import styles from './styles.module.css'

interface InputProps extends React.ButtonHTMLAttributes<HTMLInputElement> {
  label?: string;
  placeholder: string;
}

export function Input({ label, placeholder, ...props }: InputProps) {
  return (
    <label className={styles.Label}>
      {label}
      <InputBase placeholder={placeholder} className={styles.Input} {...props} />
    </label>
  );
}
