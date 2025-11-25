import React, { useState } from 'react';
export default function TodoWidget() {
const [tasks, setTasks] = useState([]);
const [text, setText] = useState('');


const add = () => {
if (!text.trim()) return;
setTasks([...tasks, { id: Date.now(), text }]);
setText('');
};


return (
<div>
<div className="flex gap-2 mb-2">
<input className="p-1 border text-black rounded flex-1" value={text} onChange={e => setText(e.target.value)} />
<button className="bg-blue-600 text-white px-2 rounded" onClick={add}>Add</button>
</div>
{tasks.map(t => <div key={t.id}>{t.text}</div>)}
</div>
);
}