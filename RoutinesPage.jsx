import { useEffect, useState } from "react";
import { getRoutines, createRoutine } from "../api/routines";
import { useAuth } from "../auth/AuthContext";
import { Link } from "react-router-dom";

export default function RoutinesPage() {
  const [routines, setRoutines] = useState([]);
  const [error, setError] = useState(null);
  const { token } = useAuth();

  const fetchRoutines = async () => {
    try {
      const data = await getRoutines();

      console.log("ROUTINES:", data);

      setRoutines(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
      setError("Failed to load routines");
      setRoutines([]);
    }
  };

  useEffect(() => {
    fetchRoutines();
  }, []);

  // create routine
  const handleCreate = async (e) => {
    e.preventDefault();
    setError(null);

    const form = new FormData(e.target);

    try {
      await createRoutine(token, {
        name: form.get("name"),
        goal: form.get("goal"),
        isPublic: true,
      });

      e.target.reset();
      fetchRoutines();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <h1>Routines</h1>

      {routines.length === 0 ? (
        <p>No routines yet</p>
      ) : (
        <ul>
          {routines.map((r) => (
            <li key={r.id}>
              <Link to={`/routines/${r.id}`}>{r.name}</Link>
            </li>
          ))}
        </ul>
      )}

      {token && (
        <>
          <h2>Create Routine</h2>

          <form onSubmit={handleCreate}>
            <label>
              Name
              <input name="name" required />
            </label>

            <label>
              Goal
              <input name="goal" required />
            </label>

            <button>Create</button>
          </form>
        </>
      )}

      {error && <p className="error">{error}</p>}
    </>
  );
}
