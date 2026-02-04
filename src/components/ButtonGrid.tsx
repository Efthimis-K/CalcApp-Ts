import styles from '../styles/buttonGrid.module.css';
import { Button } from './Button';
import type { ButtonData } from '../types';

interface ButtonGridProps {
    buttons: ButtonData[];
    onButtonClick: (value: string) => void;
}

export const ButtonGrid = ({ buttons, onButtonClick }: ButtonGridProps) => {
    return (
        <div className={styles.buttonGrid}>
            {buttons.map((button, index) => (
                <Button
                    key={index}
                    label={button.label}
                    value={button.value}
                    type={button.type}
                    onClick={onButtonClick}
                />
            ))}
        </div>
    );
};
