import { useState } from "react";
import { CreateNote } from "./components/CreateNotes";
import { ReadNotes } from "./components/ReadNotes";
import "./App.css"

export const App = () => {

  const [notes, setNotes] = useState([]);
  
  return (
    <>
      <h1>To-do list</h1>

      <CreateNote setNotes={setNotes}/>

      <h2 className="notes-title">Notas</h2>

      <ReadNotes notes={notes} setNotes={setNotes}/>
    </>
  );
};
