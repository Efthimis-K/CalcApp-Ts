import { useState } from 'react';
import styles from '../styles/calculator.module.css';
import { Display } from './Display';
import { ButtonGrid } from './ButtonGrid';
import { BUTTON_GRID } from '../utils/buttonConfig';
import { OPERATORS, INITIAL_DISPLAY } from '../utils/constants';
import { evaluate, formatDisplay, handleDecimal, toggleSign, isOperator } from '../utils/calculator';
import type { CalculatorState } from '../types';

export const Calculator = () => {
    const [state, setState] = useState<CalculatorState>({
        display: INITIAL_DISPLAY,
        previousValue: '',
        operator: null,
        waitingForNewValue: false,
    });

    const handleButtonClick = (value: string) => {
        switch (value) {
            case 'AC':
                handleClear();
                break;
            case 'BACKSPACE':
                handleBackspace();
                break;
            case '.':
                handleDecimalClick();
                break;
            case '±':
                handleSignToggle();
                break;
            case '=':
                handleEquals();
                break;
            case '+':
            case '−':
            case '×':
            case '÷':
            case '%':
                handleOperator(value);
                break;
            default:
                handleNumberInput(value);
        }
    };

    const handleNumberInput = (num: string) => {
        setState((prevState) => {
            const newDisplay =
                prevState.waitingForNewValue || prevState.display === INITIAL_DISPLAY
                    ? num
                    : prevState.display + num;

            return {
                ...prevState,
                display: newDisplay,
                waitingForNewValue: false,
            };
        });
    };

    const handleOperator = (op: string) => {
        setState((prevState) => {
            let newPreviousValue = prevState.previousValue;
            let newDisplay = prevState.display;

            if (prevState.operator && !prevState.waitingForNewValue) {
                // Calculate the result if there's a pending operation
                const expression = prevState.previousValue + prevState.operator + prevState.display;
                const result = evaluate(expression);
                newDisplay = formatDisplay(result);
                newPreviousValue = newDisplay;
            } else if (!prevState.waitingForNewValue) {
                newPreviousValue = prevState.display;
            }

            return {
                display: newDisplay,
                previousValue: newPreviousValue,
                operator: op,
                waitingForNewValue: true,
            };
        });
    };

    const handleEquals = () => {
        setState((prevState) => {
            if (!prevState.operator || prevState.waitingForNewValue) {
                return prevState;
            }

            const expression = prevState.previousValue + prevState.operator + prevState.display;
            const result = evaluate(expression);
            const formattedResult = formatDisplay(result);

            return {
                display: formattedResult,
                previousValue: '',
                operator: null,
                waitingForNewValue: true,
            };
        });
    };

    const handleClear = () => {
        setState({
            display: INITIAL_DISPLAY,
            previousValue: '',
            operator: null,
            waitingForNewValue: false,
        });
    };

    const handleBackspace = () => {
        setState((prevState) => {
            if (prevState.display.length === 1) {
                return {
                    ...prevState,
                    display: INITIAL_DISPLAY,
                };
            }
            return {
                ...prevState,
                display: prevState.display.slice(0, -1),
            };
        });
    };

    const handleDecimalClick = () => {
        setState((prevState) => {
            if (prevState.waitingForNewValue) {
                return {
                    ...prevState,
                    display: '0.',
                    waitingForNewValue: false,
                };
            }
            return {
                ...prevState,
                display: handleDecimal(prevState.display),
            };
        });
    };

    const handleSignToggle = () => {
        setState((prevState) => ({
            ...prevState,
            display: toggleSign(prevState.display),
        }));
    };

    return (
        <div className={styles.calculator}>
            <Display value={state.display} />
            <ButtonGrid buttons={BUTTON_GRID} onButtonClick={handleButtonClick} />
        </div>
    );
};
