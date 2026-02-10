import React, { useState } from 'react';
import CircleFraction from './CircleFraction';
import ChocolateFraction from './ChocolateFraction';
import PrettyFraction from './PrettyFraction';

import NumberInput from './NumberInput';

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

const FractionVisualizer = ({ id, data, onChange, onRemove }) => {
    const { whole, numerator, denominator, viewType = 'circle' } = data;
    const [showSimplification, setShowSimplification] = useState(false);

    const w = Math.min(999, Math.max(0, parseInt(whole) || 0));
    const num = Math.min(999, Math.max(0, parseInt(numerator) || 0));
    const den = Math.min(999, Math.max(1, parseInt(denominator) || 1));

    // Determine if it's an improper fraction (unmixed)
    const isImproper = den > 0 && num > den;

    // Logic for mixed number representation
    const totalNum = w * den + num;
    const mixedWhole = Math.floor(totalNum / den);
    const mixedNum = totalNum % den;

    // Logic for simplified representation
    const commonDivisor = gcd(totalNum, den);
    const canSimplify = commonDivisor > 1;
    const simplifiedWhole = Math.floor((totalNum / commonDivisor) / (den / commonDivisor));
    const simplifiedNum = (totalNum / commonDivisor) % (den / commonDivisor);
    const simplifiedDen = den / commonDivisor;

    const visualizations = [];
    const totalVis = Math.max(1, Math.ceil((totalNum || 1) / den));

    const toggleView = () => {
        const nextView = viewType === 'circle' ? 'chocolate' : 'circle';
        onChange(id, { ...data, viewType: nextView });
    };

    const handleToMixed = () => {
        onChange(id, {
            ...data,
            whole: mixedWhole.toString(),
            numerator: mixedNum.toString()
        });
    };

    const handleToImproper = () => {
        onChange(id, {
            ...data,
            whole: "0",
            numerator: totalNum.toString()
        });
    };

    for (let i = 0; i < totalVis; i++) {
        const isLast = i === totalVis - 1;
        let filled = den;

        if (isLast) {
            filled = totalNum % den || (totalNum > 0 ? den : 0);
        }

        let overlaySegs = 0;
        if (canSimplify) {
            if (i < simplifiedWhole) {
                overlaySegs = simplifiedDen;
            } else if (i === simplifiedWhole && simplifiedNum > 0) {
                overlaySegs = simplifiedNum;
            }
        }

        if (viewType === 'circle') {
            visualizations.push(
                <CircleFraction
                    key={i}
                    segments={den}
                    filledSegments={filled}
                    overlaySegments={(canSimplify && showSimplification) ? overlaySegs : 0}
                    overlayDenominator={(canSimplify && showSimplification) ? simplifiedDen : 0}
                />
            );
        } else {
            visualizations.push(
                <ChocolateFraction
                    key={i}
                    segments={den}
                    filledSegments={filled}
                    overlaySegments={(canSimplify && showSimplification) ? overlaySegs : 0}
                    overlayDenominator={(canSimplify && showSimplification) ? simplifiedDen : 0}
                />
            );
        }
    }

    return (
        <div className="fraction-row">
            <button className="remove-row-btn" onClick={() => onRemove(id)} title="Видалити">×</button>

            <div className="inputs-container">
                <div className="input-row">
                    <NumberInput
                        label="Ціле"
                        value={whole}
                        onChange={(val) => onChange(id, { ...data, whole: val })}
                        className="whole-input"
                    />
                    <div className="frac-inputs">
                        <NumberInput
                            label="Чисельник"
                            value={numerator}
                            onChange={(val) => onChange(id, { ...data, numerator: val })}
                        />
                        <div className="separator"></div>
                        <NumberInput
                            label="Знаменник"
                            value={denominator}
                            onChange={(val) => onChange(id, { ...data, denominator: val })}
                            min={1}
                        />
                    </div>
                </div>

                <div className="labels-container">
                    {(totalNum > den) && (
                        <div className="clickable-label unmixed" onClick={handleToImproper} title="Перетворити на неправильний дріб">
                            <PrettyFraction
                                label="Неправильний дріб:"
                                num={totalNum}
                                den={den}
                                type="improper"
                            />
                        </div>
                    )}

                    {(totalNum > 0) && (
                        <div className="clickable-label" onClick={handleToMixed} title="Перетворити на правильний дріб">
                            <PrettyFraction
                                label="Правильний дріб:"
                                whole={mixedWhole}
                                num={mixedNum}
                                den={den}
                                type="mixed"
                            />
                        </div>
                    )}

                    {canSimplify && (
                        <div
                            className={`clickable-label ${showSimplification ? 'active' : ''}`}
                            onClick={() => setShowSimplification(!showSimplification)}
                            title={showSimplification ? "Приховати скорочення" : "Показати скорочення"}
                        >
                            <PrettyFraction
                                label="Можна скоротити до:"
                                whole={simplifiedWhole}
                                num={simplifiedNum}
                                den={simplifiedDen}
                                type="simplified"
                            />
                        </div>
                    )}
                </div>
            </div>

            <div className="visualization clickable" onClick={toggleView} title="Натисніть для зміни вигляду (Круг / Шоколад)">
                {visualizations}
            </div>
        </div>
    );
};

export default FractionVisualizer;
