import React from 'react';

const CircleFraction = ({ segments, filledSegments, overlaySegments = 0, overlayDenominator = 0 }) => {
    const radius = 48;
    const center = 50;

    const paths = [];
    const overlayPaths = [];
    const safeSegments = Math.max(1, segments);
    const safeOverlayDen = Math.max(1, overlayDenominator);

    const createPath = (i, segCount, r) => {
        const angleStep = (2 * Math.PI) / segCount;
        const startAngle = i * angleStep - Math.PI / 2;
        const endAngle = (i + 1) * angleStep - Math.PI / 2;

        const x1 = center + r * Math.cos(startAngle);
        const y1 = center + r * Math.sin(startAngle);
        const x2 = center + r * Math.cos(endAngle);
        const y2 = center + r * Math.sin(endAngle);

        const largeArcFlag = angleStep > Math.PI ? 1 : 0;

        return [
            `M ${center} ${center}`,
            `L ${x1} ${y1}`,
            `A ${r} ${r} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
            'Z'
        ].join(' ');
    };

    if (safeSegments === 1) {
        paths.push(
            <circle
                key="full"
                cx={center}
                cy={center}
                r={radius}
                className={filledSegments >= 1 ? 'filled' : 'empty'}
            />
        );
    } else {
        for (let i = 0; i < safeSegments; i++) {
            const d = createPath(i, safeSegments, radius);

            paths.push(
                <path
                    key={i}
                    d={d}
                    className={i < filledSegments ? 'filled' : 'empty'}
                />
            );

            // Add segment divider
            const angleStep = (2 * Math.PI) / safeSegments;
            const startAngle = i * angleStep - Math.PI / 2;
            const x1 = center + radius * Math.cos(startAngle);
            const y1 = center + radius * Math.sin(startAngle);

            paths.push(
                <path
                    key={`border-${i}`}
                    d={`M ${center} ${center} L ${x1} ${y1}`}
                    className="segment-border"
                />
            );
        }
    }

    // Draw overlay if needed (e.g. simplified fraction preview)
    if (overlayDenominator > 0) {
        for (let i = 0; i < safeOverlayDen; i++) {
            const d = createPath(i, safeOverlayDen, radius);

            if (i < overlaySegments) {
                overlayPaths.push(
                    <path key={`overlay-hatch-${i}`} d={d} className="overlay-filled" />
                );
            }

            // Always draw overlay borders for the secondary division
            overlayPaths.push(
                <path key={`overlay-border-${i}`} d={d} className="overlay-border" />
            );
        }
    }

    return (
        <div className="circle-container">
            <svg viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
                <defs>
                    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                    <pattern id="diagonalHatch" patternUnits="userSpaceOnUse" width="6" height="6">
                        <path d="M-1,1 l2,-2 M0,6 l6,-6 M5,7 l2,-2"
                            stroke="var(--overlay-color)" strokeWidth="1.5" opacity="0.8" />
                    </pattern>
                </defs>
                <g filter="url(#glow)">
                    {paths}
                    {overlayPaths}
                </g>
                <circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke="var(--border-color)"
                    strokeWidth="1"
                    opacity="0.5"
                />
            </svg>
        </div>
    );
};

export default CircleFraction;
