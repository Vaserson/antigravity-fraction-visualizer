import React from 'react';

const NumberInput = ({ label, value, onChange, min = 0, max = 999, className = "" }) => {
    const handleDecrement = () => {
        const newVal = Math.max(min, (parseInt(value) || 0) - 1);
        onChange(newVal.toString());
    };

    const handleIncrement = () => {
        const newVal = Math.min(max, (parseInt(value) || 0) + 1);
        onChange(newVal.toString());
    };

    const handleInputChange = (e) => {
        const val = e.target.value;
        if (val === "" || (/^\d+$/.test(val))) {
            const numVal = parseInt(val);
            if (val === "" || (numVal >= min && numVal <= max)) {
                onChange(val);
            }
        }
    };

    return (
        <div className={`input-group ${className}`}>
            {label && <label>{label}</label>}
            <div className="custom-number-input">
                <button type="button" onClick={handleDecrement} aria-label="Decrease">-</button>
                <input
                    type="text"
                    inputMode="numeric"
                    value={value}
                    onChange={handleInputChange}
                    onBlur={() => {
                        if (value === "") onChange(min.toString());
                    }}
                />
                <button type="button" onClick={handleIncrement} aria-label="Increase">+</button>
            </div>
        </div>
    );
};

export default NumberInput;
