import { useState } from "react";

function NoteModal({ note, onClose, onSave }) {
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [priority, setPriority] = useState(note?.priority || "low");

  function handleSave() {
    onSave({ id: note?.id, title, content, priority });
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className={`modal modal-${priority}`}
        onClick={(e) => e.stopPropagation()}
      >
        <input
          className="modal-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your note..."
        />

        <button onClick={handleSave}>Save</button>
      </div>
    </div>
  );
}

export default NoteModal;
