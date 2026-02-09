import React from 'react';

const PrettyFraction = ({ whole, num, den, label, type = 'mixed', big = false, minimal = false }) => {
    if (num === 0 && whole === 0) return null;

    const content = (
        <div className="fraction-display">
            {whole > 0 && <span className="whole">{whole}</span>}
            {num > 0 && (
                <div className="frac">
                    <span className="num">{num}</span>
                    <div className="bar"></div>
                    <span className="den">{den}</span>
                </div>
            )}
        </div>
    );

    if (minimal) return content;

    return (
        <div className={`pretty-label ${type} ${big ? 'big' : ''}`}>
            {label && <span className="label-text">{label}</span>}
            {content}
        </div>
    );
};

export default PrettyFraction;
