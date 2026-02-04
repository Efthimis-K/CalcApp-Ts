import styles from '../styles/button.module.css';
// import { ButtonType } from '../types';
import type { ButtonType } from '../types';
// import { ButtonType } from '../types';

interface ButtonProps {
    label: string;
    value: string;
    type: ButtonType;
    onClick: (value: string) => void;
}

export const Button = ({ label, value, type, onClick }: ButtonProps) => {
    const buttonClass = type === 'equals'
        ? `${styles.button} ${styles.equals}`
        : type === 'operator'
            ? `${styles.button} ${styles.operator}`
            : type === 'action'
                ? `${styles.button} ${styles.action}`
                : styles.button;

    return (
        <button
            className={buttonClass}
            onClick={() => onClick(value)}
            aria-label={`${label} button`}
            type="button"
        >
            {label}
        </button>
    );
};
