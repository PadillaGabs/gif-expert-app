import { useState } from "react";

export const Note = ({ note, notes, setNotes}) => {
    
    const [checked, setChecked] = useState(false);

    const deleteNote = () => {
        const newNotes = notes.filter((n) => n !== note);
        setNotes(newNotes);
    }

    return (
          <div
            key={note}
            className="note-card">
            <div>
              <p className="note-content">{note}</p>
            </div>

            <div className="note-card-buttons">
              <button
                className="delete-button" 
                onClick={deleteNote}>X</button>
              <input
                className="checkbox"
                type="checkbox"
                checked={checked}
                onChange={() => 
                  setChecked(!checked)}
              />
            </div>

            <p className="note-state">{checked ? "Completada" : "Incompleta"}</p>
          </div>
        );

    }