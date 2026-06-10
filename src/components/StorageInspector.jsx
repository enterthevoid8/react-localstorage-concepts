import { useEffect, useState } from "react";
import { clearAllStorage } from "../utils/storage.js";

function StorageInspector({ refreshKey }) {
  const [items, setItems] = useState([]);

  function loadItems() {
    const nextItems = [];

    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);
      nextItems.push({
        key,
        value: localStorage.getItem(key),
      });
    }

    setItems(nextItems);
  }

  function clearEverything() {
    clearAllStorage();
    loadItems();
  }

  useEffect(() => {
    loadItems();
  }, [refreshKey]);

  return (
    <section className="card">
      <h2>7. Inspect and clear localStorage</h2>

      <button onClick={loadItems}>Refresh List</button>
      <button onClick={clearEverything}>Clear All localStorage</button>

      {items.length === 0 ? (
        <p>localStorage is empty.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Key</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.key}>
                <td>{item.key}</td>
                <td>{item.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default StorageInspector;
