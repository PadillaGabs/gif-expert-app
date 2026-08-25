import { useState } from "react";
import { Note } from "./Note";

export const ReadNotes = ({ notes, setNotes }) => {

  return (
    <section className="notes-container">
      {notes.map((note) => {
        return <Note key={note} note={note} notes={notes} setNotes={setNotes}/>;
      })}
    </section>
  );
};
