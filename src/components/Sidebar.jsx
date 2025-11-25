import React from 'react';
import { AVAILABLE_WIDGETS } from '../config';


export default function Sidebar({ widgets, addWidget, removeWidget }) {
return (
<aside className="w-64 p-4 bg-white dark:bg-gray-800 rounded shadow">
<h2 className="font-bold text-lg mb-3">Add Widgets</h2>
<div className="flex flex-col gap-3">
{AVAILABLE_WIDGETS.map(w => (
<div key={w.id} className="flex items-center justify-between">
<span>{w.title}</span>
{widgets.includes(w.id) ? (
<button className="text-red-500 text-sm" onClick={() => removeWidget(w.id)}>Remove</button>
) : (
<button className="text-blue-600 text-sm" onClick={() => addWidget(w.id)}>Add</button>
)}
</div>
))}
</div>
</aside>
);
}