import React, { useState, useEffect } from 'react';
import FractionVisualizer from './components/FractionVisualizer';
import PrettyFraction from './components/PrettyFraction';

const STORAGE_KEY = 'fraction_viz_state';

const App = () => {
  const [rows, setRows] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [{ id: Date.now(), whole: "0", numerator: "3", denominator: "4" }];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
  }, [rows]);

  const addRow = () => {
    setRows([...rows, { id: Date.now(), whole: "0", numerator: "1", denominator: "2" }]);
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
    const v1 = getFractionValue(rows[0]);
    const v2 = getFractionValue(rows[1]);
    let sign = "=";
    if (v1 > v2) sign = ">";
    if (v1 < v2) sign = "<";

    comparison = (
      <div className="comparison-badge">
        <PrettyFraction data={rows[0]} whole={parseInt(rows[0].whole)} num={parseInt(rows[0].numerator)} den={parseInt(rows[0].denominator)} minimal />
        <span className="sign">{sign}</span>
        <PrettyFraction data={rows[1]} whole={parseInt(rows[1].whole)} num={parseInt(rows[1].numerator)} den={parseInt(rows[1].denominator)} minimal />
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
