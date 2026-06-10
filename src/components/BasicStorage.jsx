import { useState } from "react";
import { getItem, removeItem, setItem } from "../utils/storage.js";

const KEY = "basic_username";

function BasicStorage({ onChange }) {
  const [name, setName] = useState("");
  const [savedName, setSavedName] = useState(getItem(KEY) || "");

  function saveName() {
    setItem(KEY, name);
    setSavedName(name);
    onChange();
  }

  function loadName() {
    setSavedName(getItem(KEY) || "");
  }

  function deleteName() {
    removeItem(KEY);
    setSavedName("");
    setName("");
    onChange();
  }

  return (
    <section className="card">
      <h2>1. Basic set, get, update, delete</h2>
      <p>localStorage stores values as strings.</p>

      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter name"
      />

      <button onClick={saveName}>Save / Update</button>
      <button onClick={loadName}>Read</button>
      <button onClick={deleteName}>Delete</button>

      <p>Saved value: {savedName || "Nothing saved"}</p>
    </section>
  );
}

export default BasicStorage;
