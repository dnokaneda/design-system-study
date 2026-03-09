import { Button as ButtonBase } from '@base-ui/react/button';
import styles from './styles.module.css'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  size?: "small" | "medium" | "large";
}

export function Button({children = "Button", size = "medium", ...props }: ButtonProps) {
  return <ButtonBase className={`${styles.Button} ${styles[size]}`} {...props}>{ children }</ButtonBase>
}
