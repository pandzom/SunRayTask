import React from "react";

export default function EmailItem({ email }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',     
        gap: '60px',               
        padding: '4px 8px',
        marginBottom: '6px',
        alignItems: 'center',      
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