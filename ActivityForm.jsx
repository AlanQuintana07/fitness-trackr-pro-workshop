import { useState } from "react";
import { createActivity } from "../api/activities";
import { useAuth } from "../auth/AuthContext";
import { useActivity } from "./ActivityContext";

export default function ActivityForm() {
  const { token } = useAuth();
  const { syncActivities } = useActivity();

  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const form = new FormData(e.target);

    const name = form.get("name");
    const description = form.get("description");

    try {
      await createActivity(token, { name, description });

      e.target.reset();
      await syncActivities();
    } catch (e) {
      setError(e.message);
    }
  };

  //  hide form if not logged in
  if (!token) return null;

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" required />
        </label>

        <label>
          Description
          <input name="description" required />
        </label>

        <button>Add activity</button>
      </form>

      {error && <p className="error">{error}</p>}
    </>
  );
}
