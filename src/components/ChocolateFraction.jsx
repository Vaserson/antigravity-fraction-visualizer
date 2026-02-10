import React from 'react';

const ChocolateFraction = ({ segments, filledSegments, overlaySegments = 0, overlayDenominator = 0 }) => {
    const width = 80;  // Vertical shape
    const height = 120;
    const padding = 6;
    const barWidth = width - 2 * padding;
    const barHeight = height - 2 * padding;

    const safeSegments = Math.max(1, segments);

    // New Grid Logic:
    // 1. Odd denominator -> single column (horizontal slices)
    // 2. Even denominator -> grid logic
    const getGrid = (den) => {
        if (den % 2 !== 0) return { r: den, c: 1 };

        // Find factors to make it as square-ish as possible but keeping it vertical (rows >= cols)
        let c = 1;
        for (let i = Math.floor(Math.sqrt(den)); i >= 1; i--) {
            if (den % i === 0) {
                c = i;
                break;
            }
        }
        let r = den / c;
        // Ensure it stays vertical-ish
        if (c > r) [r, c] = [c, r];
        return { r, c };
    };

    const { r: rows, c: cols } = getGrid(safeSegments);

    const cellWidth = barWidth / cols;
    const cellHeight = barHeight / rows;

    const cells = [];
    for (let i = 0; i < safeSegments; i++) {
        // Grid position (rows first, then columns)
        const rowIdx = Math.floor(i / cols);
        const colIdx = i % cols;
        const x = padding + colIdx * cellWidth;
        const y = padding + rowIdx * cellHeight;

        cells.push(
            <rect
                key={`cell-${i}`}
                x={x}
                y={y}
                width={cellWidth}
                height={cellHeight}
                className={i < filledSegments ? 'filled chocolate-cell' : 'empty chocolate-cell'}
            />
        );

        // Add 3D bevel effect
        cells.push(
            <rect
                key={`bevel-${i}`}
                x={x + 1}
                y={y + 1}
                width={cellWidth - 2}
                height={cellHeight - 2}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
                pointerEvents="none"
                rx="3"
            />
        );
    }

    // Overlay for simplified fractions
    const overlayCells = [];
    if (overlayDenominator > 0) {
        const safeOverlayDen = Math.max(1, overlayDenominator);
        const { r: oRows, c: oCols } = getGrid(safeOverlayDen);

        const oCellWidth = barWidth / oCols;
        const oCellHeight = barHeight / oRows;

        for (let i = 0; i < safeOverlayDen; i++) {
            const rowIdx = Math.floor(i / oCols);
            const colIdx = i % oCols;
            const x = padding + colIdx * oCellWidth;
            const y = padding + rowIdx * oCellHeight;

            overlayCells.push(
                <rect
                    key={`overlay-${i}`}
                    x={x}
                    y={y}
                    width={oCellWidth}
                    height={oCellHeight}
                    className={i < overlaySegments ? 'overlay-filled' : 'overlay-empty'}
                    fill={i < overlaySegments ? 'url(#diagonalHatch)' : 'none'}
                />
            );

            overlayCells.push(
                <rect
                    key={`overlay-border-${i}`}
                    x={x}
                    y={y}
                    width={oCellWidth}
                    height={oCellHeight}
                    className="overlay-border"
                    fill="none"
                />
            );
        }
    }

    return (
        <div className="chocolate-container">
            <svg viewBox={`0 0 ${width} ${height}`} style={{ overflow: 'visible' }}>
                <defs>
                    <filter id="chocolate-depth" x="-40%" y="-40%" width="180%" height="180%">
                        <feGaussianBlur in="SourceAlpha" stdDeviation="1.2" result="blur" />
                        <feSpecularLighting in="blur" surfaceScale="6" specularConstant="0.5" specularExponent="20" lightingColor="#313130ff" result="specOut">
                            <fePointLight x="-5" y="-5" z="50" />
                        </feSpecularLighting>
                        <feComposite in="specOut" in2="SourceAlpha" operator="in" result="specOut" />
                        <feComposite in="SourceGraphic" in2="specOut" operator="arithmetic" k1="0" k2="1" k3="0.8" k4="0" />
                    </filter>

                    <pattern id="diagonalHatch" patternUnits="userSpaceOnUse" width="6" height="6">
                        <path d="M-1,1 l2,-2 M0,6 l6,-6 M5,7 l2,-2"
                            stroke="var(--overlay-color)" strokeWidth="0.5" opacity="0.8" />
                    </pattern>
                </defs>
                <g filter="url(#chocolate-depth)">
                    {cells.filter((_, i) => i % 2 === 0)} {/* Main cells */}
                </g>
                <g opacity="0.4">
                    {cells.filter((_, i) => i % 2 !== 0)} {/* Bevels */}
                </g>
                <g>
                    {overlayCells}
                </g>
                <rect
                    x={padding - 1}
                    y={padding - 1}
                    width={barWidth + 2}
                    height={barHeight + 2}
                    fill="none"
                    stroke="var(--chocolate-groove)"
                    strokeWidth="3"
                    rx="6"
                    pointerEvents="none"
                />
            </svg>
        </div>
    );
};

export default ChocolateFraction;
