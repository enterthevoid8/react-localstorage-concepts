import { useEffect, useState } from "react";
import { getItem, setItem } from "../utils/storage.js";

const KEY = "shared_note";

function StorageEventSync() {
  const [note, setNote] = useState(() => getItem(KEY) || "");
  const [lastSync, setLastSync] = useState("No sync yet");

  useEffect(() => {
    function handleStorageChange(event) {
      if (event.key === KEY) {
        setNote(event.newValue || "");
        setLastSync("Updated from another tab");
      }
    }

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  function saveNote() {
    setItem(KEY, note);
    setLastSync("Saved in this tab");
  }

  return (
    <section className="card">
      <h2>6. Storage event: sync between tabs</h2>
      <p>Open this app in two tabs. Save a note in one tab and the other tab receives the update.</p>

      <input
        value={note}
        onChange={(event) => setNote(event.target.value)}
        placeholder="Shared note"
      />
      <button onClick={saveNote}>Save Shared Note</button>

      <p>Status: {lastSync}</p>
    </section>
  );
}

export default StorageEventSync;
