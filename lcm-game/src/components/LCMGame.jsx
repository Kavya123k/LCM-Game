import React, { useState } from "react";

const getMultiples = (num, count = 10) => {
  const arr = [];
  for (let i = 1; i <= count; i++) arr.push(num * i);
  return arr;
};

const computeLCM = (a, b) => {
  const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
  return Math.abs((a * b) / gcd(a, b));
};

export default function LCMGame() {
  const [num1, setNum1] = useState(6);
  const [num2, setNum2] = useState(8);
  const [multiples1, setMultiples1] = useState([]);
  const [multiples2, setMultiples2] = useState([]);
  const [showMultiples, setShowMultiples] = useState(false);
  const [message, setMessage] = useState("");
  const [score, setScore] = useState(0);
  const [found, setFound] = useState(false);

  const handleShow = () => {
    setMultiples1(getMultiples(num1));
    setMultiples2(getMultiples(num2));
    setShowMultiples(true);
    setMessage("");
    setFound(false);
  };

  const handlePick = (val) => {
    if (found) return;
    const lcm = computeLCM(num1, num2);
    if (val === lcm) {
      setMessage(`🎉 Correct! LCM of ${num1} and ${num2} is ${lcm}.`);
      setScore((s) => s + 10);
      setFound(true);
    } else if (multiples1.includes(val) && multiples2.includes(val)) {
      setMessage(`✅ ${val} is a common multiple but not the least. Try again!`);
      setScore((s) => Math.max(0, s - 2));
    } else {
      setMessage("❌ Not a common multiple. Try again!");
      setScore((s) => Math.max(0, s - 1));
    }
  };

  const nextRound = () => {
    let a = Math.floor(Math.random() * 11) + 2;
    let b = Math.floor(Math.random() * 11) + 2;
    while (a === b) b = Math.floor(Math.random() * 11) + 2;
    setNum1(a);
    setNum2(b);
    setMultiples1([]);
    setMultiples2([]);
    setShowMultiples(false);
    setMessage("");
    setFound(false);
  };

  return (
    <div style={{
      maxWidth: 760, margin: "30px auto", textAlign: "center",
      fontFamily: "Arial, sans-serif", padding: 20, borderRadius: 8, boxShadow: "0 1px 6px rgba(0,0,0,0.08)"
    }}>
      <h1>🎯 Find the Magic LCM</h1>
      <p style={{ fontSize: 18 }}>Numbers: <strong>{num1}</strong> and <strong>{num2}</strong></p>

      <div style={{ marginBottom: 12 }}>
        <button onClick={handleShow} style={{ marginRight: 8 }}>Show Multiples</button>
        <button onClick={nextRound}>Next Round 🔄</button>
      </div>

      {showMultiples && (
        <div style={{ display: "flex", justifyContent: "space-around", gap: 12, marginTop: 10 }}>
          <div>
            <h3>Multiples of {num1}</h3>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
              {multiples1.map((v) => (
                <button key={v} onClick={() => handlePick(v)} disabled={found} style={{ padding: "6px 10px", borderRadius: 6 }}>
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3>Multiples of {num2}</h3>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
              {multiples2.map((v) => (
                <button key={v} onClick={() => handlePick(v)} disabled={found} style={{ padding: "6px 10px", borderRadius: 6 }}>
                  {v}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <p style={{ minHeight: 28, marginTop: 14 }}>{message}</p>
      <p><strong>Score:</strong> {score}</p>
      <div style={{ marginTop: 8 }}>
        <button onClick={() => { setScore(0); setMessage(""); }}>Reset Score</button>
      </div>
    </div>
  );
}
