import React from 'react';

export function Placeholder({ title }) {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center">
      <h2 className="text-2xl font-semibold text-slate-800">{title}</h2>
      <p className="text-slate-500 mt-2">This page is under construction.</p>
    </div>
  );
}
