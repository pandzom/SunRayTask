import React, { useEffect, useState } from "react";

import {  FaTimes } from "react-icons/fa";

export default function ChipItem({ email }) {
  return (
    <div
      style={{
        display: 'inline-block',
        padding: '2px 8px',
        backgroundColor: 'pink',
        color: 'white',
        fontSize: '14px',
        borderRadius: '4px',
      }}
    >
      {email}  <FaTimes size={12} />
    </div>
  );
}