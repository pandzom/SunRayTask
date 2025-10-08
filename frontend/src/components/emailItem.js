import React from "react";

function isFibonacci(num) {
  if (num < 0) return false;
  const isPerfectSquare = (x) => {
    let s = Math.floor(Math.sqrt(x));
    return s * s === x;
  };
  return (
    isPerfectSquare(5 * num * num + 4) ||
    isPerfectSquare(5 * num * num - 4)
  );
}

export default function EmailItem({ email }) {
  const fib = isFibonacci(email.repeats);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',     
        gap: '60px',               
        padding: '4px 8px',
        marginBottom: '6px',
        alignItems: 'center', 
        backgroundColor: fib ? "red" : "transparent",     
        fontWeight: fib ? "bold" : "normal",
      }}
    >
      <div style={{ width: '40px', textAlign: 'center' }}>
        {email.number}
      </div>
      <div style={{ width: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        {email.email}
      </div>
      <div style={{ width: '60px', textAlign: 'center', marginLeft: '400px' }}>
        {email.repeats}
      </div>
    </div>
  );
}