import React from "react";

export default function EmailForm() {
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
        No
      </div>
      <div style={{ width: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        Email
      </div>
      <div style={{ width: '60px', textAlign: 'center', marginLeft: '400px' }}>
        Repeats
      </div>
    </div>
  );
}