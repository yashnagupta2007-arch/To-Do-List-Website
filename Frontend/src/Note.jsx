function Note({ note, onOpen, onDelete }) {
  return (
    <div className={`note note-${note.priority}`}>

      {/* TOGGLE CIRCLE */}
      <div
        className="toggle"
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
      />

      {/* NOTE BODY */}
      <div className="note-body" onClick={onOpen}>
        <p className="note-title">{note.title}</p>
        <span className={`priority-tag ${note.priority}`}>
          {note.priority.toUpperCase()}
        </span>
      </div>

      {/* DELETE ICON */}
      <div
        className="menu"
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        title="Delete note"
      >
        🗑️
      </div>

    </div>
  );
}

export default Note;
