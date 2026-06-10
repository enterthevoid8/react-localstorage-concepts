import { useEffect, useState } from "react";
import { getJSON, removeItem, setJSON } from "../utils/storage.js";

const KEY = "contact_form_draft";

function FormDraftStorage({ onChange }) {
  const [form, setForm] = useState(() =>
    getJSON(KEY, {
      email: "",
      message: "",
    })
  );

  useEffect(() => {
    setJSON(KEY, form);
    onChange();
  }, [form, onChange]);

  function clearDraft() {
    const emptyForm = { email: "", message: "" };
    removeItem(KEY);
    setForm(emptyForm);
    onChange();
  }

  return (
    <section className="card">
      <h2>5. Auto-save form draft</h2>
      <p>Type something, refresh the page, and your draft remains.</p>

      <input
        value={form.email}
        onChange={(event) => setForm({ ...form, email: event.target.value })}
        placeholder="Email"
      />

      <textarea
        value={form.message}
        onChange={(event) => setForm({ ...form, message: event.target.value })}
        placeholder="Message"
      />

      <button onClick={clearDraft}>Clear Draft</button>
    </section>
  );
}

export default FormDraftStorage;
