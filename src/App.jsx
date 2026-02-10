import React, { useState, useEffect } from 'react';
import FractionVisualizer from './components/FractionVisualizer';
import PrettyFraction from './components/PrettyFraction';

const STORAGE_KEY = 'fraction_viz_state';

const App = () => {
  const [rows, setRows] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [{ id: Date.now(), whole: "0", numerator: "3", denominator: "4", viewType: 'circle' }];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
  }, [rows]);

  const addRow = () => {
    setRows([...rows, { id: Date.now(), whole: "0", numerator: "1", denominator: "2", viewType: 'circle' }]);
  };

  const removeRow = (id) => {
    if (rows.length > 1) {
      setRows(rows.filter(row => row.id !== id));
    }
  };

  const updateRow = (id, newData) => {
    setRows(rows.map(row => row.id === id ? newData : row));
  };

  // Comparison Logic
  const getFractionValue = (row) => {
    const w = parseInt(row.whole) || 0;
    const n = parseInt(row.numerator) || 0;
    const d = parseInt(row.denominator) || 1;
    return w + (n / d);
  };

  let comparison = null;
  if (rows.length >= 2) {
    // Sort a copy of rows by numeric value
    const sortedRows = [...rows].sort((a, b) => getFractionValue(a) - getFractionValue(b));

    comparison = (
      <div className="comparison-badge">
        {sortedRows.map((row, index) => {
          const isLast = index === sortedRows.length - 1;
          const currentVal = getFractionValue(row);
          const nextVal = !isLast ? getFractionValue(sortedRows[index + 1]) : null;
          let sign = "";

          if (!isLast) {
            sign = currentVal === nextVal ? "=" : "<";
          }

          return (
            <React.Fragment key={row.id}>
              <PrettyFraction
                whole={parseInt(row.whole) || 0}
                num={parseInt(row.numerator) || 0}
                den={parseInt(row.denominator) || 1}
                minimal
              />
              {!isLast && <span className="sign">{sign}</span>}
            </React.Fragment>
          );
        })}
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Fraction Visualizer</h1>

      {comparison && <div className="comparison-container">{comparison}</div>}

      {rows.map(row => (
        <FractionVisualizer
          key={row.id}
          id={row.id}
          data={row}
          onChange={updateRow}
          onRemove={removeRow}
        />
      ))}

      <button className="add-row-btn" onClick={addRow}>
        <span>+</span>
      </button>

    </div>
  );
};

export default App;
