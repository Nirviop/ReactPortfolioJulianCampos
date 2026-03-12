import HeaderComponent from "../components/HeaderComponent";
import { useState } from "react";
import AddNoteForm from "../components/AddNoteForm";
import "./NotesPage.css";

const NotesPage = () => {
    const [notes, setNotes] = useState([]);
    const [text, setText] = useState("");

    const handleChangeText = ({ target }) => { //Desestructuración
        setText(target.value)
    };


    const handleAddNote = () => {
        if (!text.trim()) return;

        const newNote = {
            id: Date.now(),
            text: text
        };

        setNotes((prev) => [newNote, ...prev]);
        setText("");
    };

    return (
        <>
            <HeaderComponent />
            <div className="notes-page">
                <section className="notes-container">

                    <h1 className="notes-title">Notes</h1>
                    <AddNoteForm
                        text={text}
                        onChange={handleChangeText}
                        onAdd={handleAddNote}
                    />


                    <ul className="notes-list">
                        {notes.map((note) => (
                            <li key={note.id} className="note-item">
                                {note.text}
                            </li>
                        ))}
                    </ul>

                </section>
            </div>
        </>
    );
};

export default NotesPage;