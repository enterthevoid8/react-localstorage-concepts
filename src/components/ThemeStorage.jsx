import { useEffect, useState } from "react";
import { getItem, setItem } from "../utils/storage.js";

const KEY = "theme";

function ThemeStorage({ onChange }) {
  const [theme, setTheme] = useState(() => getItem(KEY) || "light");

  useEffect(() => {
    document.body.dataset.theme = theme;
    setItem(KEY, theme);
    onChange();
  }, [theme, onChange]);

  return (
    <section className="card">
      <h2>4. Persist UI preference: theme</h2>
      <p>Refresh the page. The selected theme stays saved.</p>

      <button onClick={() => setTheme("light")}>Light</button>
      <button onClick={() => setTheme("dark")}>Dark</button>

      <p>Current theme: {theme}</p>
    </section>
  );
}

export default ThemeStorage;
