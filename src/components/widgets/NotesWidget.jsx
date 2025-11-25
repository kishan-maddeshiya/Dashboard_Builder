import React, { useState, useEffect } from "react";

const NotesWidget = () => {
  const [notes, setNotes] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("notes-widget")) || [];
    setNotes(saved);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("notes-widget", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    const newNote = {
      id: Date.now(),
      text: ""
    };
    setNotes([...notes, newNote]);
  };

  const updateNote = (id, newText) => {
    const updated = notes.map(n =>
      n.id === id ? { ...n, text: newText } : n
    );
    setNotes(updated);
  };

  const deleteNote = (id) => {
    const filtered = notes.filter(n => n.id !== id);
    setNotes(filtered);
  };

  return (
    <div className="w-full h-full overflow-auto p-3 bg-white dark:bg-gray-900 rounded shadow">
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-semibold text-lg">Notes</h2>
        <button
          onClick={addNote}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          + Add
        </button>
      </div>

      <div className="grid gap-3">
        {notes.map((n) => (
          <div
            key={n.id}
            className="p-3 bg-yellow-100 dark:bg-yellow-200 rounded shadow"
          >
            <textarea
              value={n.text}
              onChange={(e) => updateNote(n.id, e.target.value)}
              className="w-full text-red-800 h-24 bg-transparent outline-none resize-none"
            />

            <button
              onClick={() => deleteNote(n.id)}
              className="text-red-600 text-sm mt-2"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotesWidget;
