import styles from '../styles/display.module.css';

interface DisplayProps {
    value: string;
}

export const Display = ({ value }: DisplayProps) => {
    return (
        <div className={styles.display} role="textbox" aria-readonly="true" aria-label="Calculator display">
            {value}
        </div>
    );
};
