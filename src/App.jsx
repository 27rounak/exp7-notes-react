import { useState, useEffect } from "react";
import "./App.css";

const STORAGE_KEY = "notes-app-data";

export default function App() {
  // Read the saved notes once, when the app first loads
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Save the notes every time they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      /* storage not available, ignore */
    }
  }, [notes]);

  function resetForm() {
    setEditingId(null);
    setTitle("");
    setBody("");
  }

  // ADD a new note or UPDATE the note being edited
  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingId !== null) {
      setNotes(
        notes.map((n) =>
          n.id === editingId ? { ...n, title: title.trim(), body: body.trim() } : n
        )
      );
    } else {
      const newNote = { id: Date.now(), title: title.trim(), body: body.trim() };
      setNotes([newNote, ...notes]);
    }
    resetForm();
  }

  // Load a note into the form for editing
  function startEdit(note) {
    setEditingId(note.id);
    setTitle(note.title);
    setBody(note.body);
  }

  // DELETE a note
  function deleteNote(id) {
    setNotes(notes.filter((n) => n.id !== id));
    if (editingId === id) resetForm();
  }

  return (
    <main className="app">
      <h1>Notes App</h1>

      <form onSubmit={handleSubmit} className="note-form">
        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          rows="3"
          placeholder="Write your note here..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <div className="form-buttons">
          <button type="submit" className="primary">
            {editingId !== null ? "Update Note" : "Add Note"}
          </button>
          {editingId !== null && (
            <button type="button" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <p className="count">
        {notes.length === 0
          ? "No notes yet. Add your first note above."
          : `${notes.length} note${notes.length > 1 ? "s" : ""}`}
      </p>

      <ul className="note-list">
        {notes.map((note) => (
          <li key={note.id} className="note">
            <h2>{note.title}</h2>
            <p>{note.body}</p>
            <div className="note-buttons">
              <button onClick={() => startEdit(note)}>Edit</button>
              <button className="danger" onClick={() => deleteNote(note.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
