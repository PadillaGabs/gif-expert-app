import { useState } from "react";

export const CreateNote = ({ setNotes }) => {
  
  const [inputContent, setInput] = useState("");

  const onChangeContent = ({ target }) => {
    setInput(target.value);
  };

  const onSubmit = (e) => {
    e.preventDefault();

    if (inputContent.trim().length <= 1) return;

    setNotes(notes => [inputContent, ...notes]);

    setInput("");
  };

  return (
    <>
      <h2 className="add-note-title">Añadir notas</h2>

      <form action="" onSubmit={onSubmit} className="form">
        <div className="form-inputs">
          <input
            className="note-input"
            type="text"
            placeholder="Escribe tu nota"
            onChange={onChangeContent}
            value={inputContent}
          />
        </div>

        <input className="submit-button" type="submit" value="Crear tarea" />
      </form>
    </>
  );
};
