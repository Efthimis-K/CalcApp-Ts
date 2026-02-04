import { OPERATOR_MAP } from './constants';

export const evaluate = (expression: string): number => {
    if (!expression || expression === '0') return 0;

    try {
        // Replace display operators with math operators
        let mathExpression = expression;
        Object.entries(OPERATOR_MAP).forEach(([display, math]) => {
            mathExpression = mathExpression.replace(new RegExp('\\' + display, 'g'), math);
        });

        // Use Function constructor instead of eval for security
        const result = Function(`'use strict'; return (${mathExpression})`)();
        return typeof result === 'number' ? result : 0;
    } catch {
        return 0;
    }
};

export const formatDisplay = (value: string | number): string => {
    if (typeof value === 'number') {
        const strValue = value.toString();
        if (strValue.length > 12) {
            return value.toExponential(5);
        }
        return strValue;
    }
    return value.length > 12 ? value.substring(0, 12) : value;
};

export const isOperator = (char: string): boolean => {
    return ['+', '−', '×', '÷', '%'].includes(char);
};

export const handleDecimal = (display: string): string => {
    // Prevent multiple decimals in the same number
    if (display.includes('.')) {
        return display;
    }
    return display + '.';
};

export const toggleSign = (value: string): string => {
    if (value === '0' || value === '') return '0';
    if (value.startsWith('-')) {
        return value.substring(1);
    }
    return '-' + value;
};
