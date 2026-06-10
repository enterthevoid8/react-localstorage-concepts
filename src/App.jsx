import { useEffect, useState } from "react";
import BasicStorage from "./components/BasicStorage.jsx";
import JsonObjectStorage from "./components/JsonObjectStorage.jsx";
import TodoStorage from "./components/TodoStorage.jsx";
import ThemeStorage from "./components/ThemeStorage.jsx";
import FormDraftStorage from "./components/FormDraftStorage.jsx";
import StorageEventSync from "./components/StorageEventSync.jsx";
import StorageInspector from "./components/StorageInspector.jsx";

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    document.title = "React localStorage Concepts";
  }, []);

  function refreshInspector() {
    setRefreshKey((key) => key + 1);
  }

  return (
    <main className="app">
      <h1>React localStorage Concepts</h1>
      <p className="intro">
        localStorage stores small string data in the browser. It persists after refresh and browser restart.
      </p>

      <BasicStorage onChange={refreshInspector} />
      <JsonObjectStorage onChange={refreshInspector} />
      <TodoStorage onChange={refreshInspector} />
      <ThemeStorage onChange={refreshInspector} />
      <FormDraftStorage onChange={refreshInspector} />
      <StorageEventSync />
      <StorageInspector refreshKey={refreshKey} />
    </main>
  );
}

export default App;
