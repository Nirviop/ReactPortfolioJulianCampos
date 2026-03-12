import NotesButton from "./NotesButton";

const AddNoteForm = ({ text, onChange, onAdd }) => {
  return (
    <div className="notes-input-container">
      <input
        className="notes-input"
        value={text}
        onChange={onChange}
        placeholder="Write a note..."
      />

      <NotesButton
        onClick={onAdd}
        text="Add Note"
        className="btn-add"
      />
    </div>
  );
};

export default AddNoteForm;