export type ButtonType = 'operator' | 'number' | 'action' | 'equals';

export interface ButtonData {
    label: string;
    value: string;
    type: ButtonType;
}

export interface CalculatorState {
    display: string;
    previousValue: string;
    operator: string | null;
    waitingForNewValue: boolean;
}
