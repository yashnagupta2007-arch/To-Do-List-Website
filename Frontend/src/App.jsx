import { useEffect, useState } from "react";
import Note from "./Note";
import NoteModal from "./NoteModal";
import ConfirmModal from "./ConfirmModal";
import "./App.css";

const API = "http://localhost:5000";

function App() {
  const [notes, setNotes] = useState([]);
  const [openNote, setOpenNote] = useState(null);
  const [noteToDelete, setNoteToDelete] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  /* ---------- FETCH NOTES ON LOAD ---------- */
  useEffect(() => {
    fetch(`${API}/notes`)
      .then(res => res.json())
      .then(data => setNotes(data))
      .catch(err => console.error(err));
  }, []);

  /* ---------- ADD NOTE ---------- */
  function addNote(note) {
    fetch(`${API}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(note)
    })
      .then(res => res.json())
      .then(({ id }) => {
        setNotes([{ ...note, id }, ...notes]);
        setIsAddOpen(false);
      });
  }

  /* ---------- UPDATE NOTE ---------- */
  function updateNote(updatedNote) {
    fetch(`${API}/notes/${updatedNote.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedNote)
    }).then(() => {
      setNotes(notes.map(n => n.id === updatedNote.id ? updatedNote : n));
      setOpenNote(updatedNote);
    });
  }

  /* ---------- DELETE NOTE ---------- */
  function confirmDelete() {
    fetch(`${API}/notes/${noteToDelete.id}`, {
      method: "DELETE"
    }).then(() => {
      setNotes(notes.filter(n => n.id !== noteToDelete.id));
      setNoteToDelete(null);
      setOpenNote(null);
    });
  }

  /* ---------- SORT BY PRIORITY ---------- */
  const sortedNotes = [...notes].sort((a, b) => {
    const order = { high: 3, medium: 2, low: 1 };
    return order[b.priority] - order[a.priority];
  });

  return (
    <div className="app">

      <header className="header">
        <h1>To Do List</h1>
        <button className="add-btn" onClick={() => setIsAddOpen(true)}>
          + Add Task
        </button>
      </header>

      <section className="notes">
        {sortedNotes.map(note => (
          <Note
            key={note.id}
            note={note}
            onOpen={() => setOpenNote(note)}
            onDelete={() => setNoteToDelete(note)}
          />
        ))}
      </section>

      {/* ADD NOTE MODAL */}
      {isAddOpen && (
        <NoteModal
          onClose={() => setIsAddOpen(false)}
          onSave={addNote}
        />
      )}

      {/* EDIT NOTE MODAL */}
      {openNote && (
        <NoteModal
          note={openNote}
          onClose={() => setOpenNote(null)}
          onSave={updateNote}
        />
      )}

      {/* CONFIRM DELETE MODAL */}
      {noteToDelete && (
        <ConfirmModal
          onConfirm={confirmDelete}
          onCancel={() => setNoteToDelete(null)}
        />
      )}

    </div>
  );
}

export default App;
