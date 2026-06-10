import { useState } from "react";
import { getJSON, removeItem, setJSON } from "../utils/storage.js";

const KEY = "user_profile";

function JsonObjectStorage({ onChange }) {
  const [profile, setProfile] = useState(() =>
    getJSON(KEY, {
      name: "Asha",
      role: "React Developer",
      experience: 2,
    })
  );

  function saveProfile() {
    setJSON(KEY, profile);
    onChange();
  }

  function updateExperience() {
    const updatedProfile = {
      ...profile,
      experience: Number(profile.experience) + 1,
    };

    setProfile(updatedProfile);
    setJSON(KEY, updatedProfile);
    onChange();
  }

  function deleteProfile() {
    removeItem(KEY);
    setProfile({ name: "", role: "", experience: 0 });
    onChange();
  }

  return (
    <section className="card">
      <h2>2. Store objects using JSON</h2>
      <p>Objects and arrays must be converted using JSON.stringify and JSON.parse.</p>

      <input
        value={profile.name}
        onChange={(event) => setProfile({ ...profile, name: event.target.value })}
        placeholder="Name"
      />

      <input
        value={profile.role}
        onChange={(event) => setProfile({ ...profile, role: event.target.value })}
        placeholder="Role"
      />

      <input
        type="number"
        value={profile.experience}
        onChange={(event) =>
          setProfile({ ...profile, experience: event.target.value })
        }
        placeholder="Experience"
      />

      <button onClick={saveProfile}>Save Profile</button>
      <button onClick={updateExperience}>Increase Experience</button>
      <button onClick={deleteProfile}>Delete Profile</button>

      <pre>{JSON.stringify(profile, null, 2)}</pre>
    </section>
  );
}

export default JsonObjectStorage;
