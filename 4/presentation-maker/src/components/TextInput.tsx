import type { InputHTMLAttributes } from 'react';
import styles from './TextInput.module.css';

function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={styles.input} {...props} />;
}

export { TextInput };