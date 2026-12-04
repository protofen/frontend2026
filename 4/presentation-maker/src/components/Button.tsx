import type { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  text?: string;
};

function Button({ text, children, className, ...props }: ButtonProps) {
  return (
    <button className={`${styles.button} ${className || ''}`} {...props}>
      {text || children}
    </button>
  );
}

export { Button };