import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getRoutines, deleteRoutine, addSet, deleteSet } from "../api/routines";
import { getActivities } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

export default function RoutineDetails() {
  const { routineId } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();

  const [routine, setRoutine] = useState(null);
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState(null);

  //  fetch single routine from all routines
  const fetchRoutine = async () => {
    try {
      const all = await getRoutines();
      const found = all.find((r) => r.id == routineId);

      console.log("FOUND ROUTINE:", found);

      setRoutine(found);
    } catch (e) {
      console.error(e);
      setError("Failed to load routine");
    }
  };

  useEffect(() => {
    fetchRoutine();
    getActivities().then(setActivities);
  }, [routineId]);

  //  prevent crash
  if (!routine) return <p>Loading...</p>;

  //  delete routine
  const handleDeleteRoutine = async () => {
    try {
      await deleteRoutine(routineId, token);
      navigate("/routines");
    } catch (e) {
      setError(e.message);
    }
  };

  //  add set
  const handleAddSet = async (e) => {
    e.preventDefault();
    setError(null);

    const form = new FormData(e.target);

    try {
      await addSet(token, {
        routineId: Number(routineId),
        activityId: Number(form.get("activityId")),
        count: Number(form.get("count")),
      });

      e.target.reset();
      fetchRoutine(); // refresh sets
    } catch (e) {
      console.error(e);
      setError(e.message);
    }
  };

  //  delete set
  const handleDeleteSet = async (setId) => {
    try {
      await deleteSet(setId, token);
      fetchRoutine(); // refresh
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <h2>{routine.name}</h2>
      <p>{routine.goal}</p>
      <p>Creator: {routine.creatorName}</p>

      {token && (
        <button className="delete" onClick={handleDeleteRoutine}>
          Delete Routine
        </button>
      )}

      {error && <p className="error">{error}</p>}

      <h3>Sets</h3>

      {routine.activities?.length ? (
        routine.activities.map((a) =>
          a.routine_activities?.map((set) => (
            <div key={set.id}>
              <p>
                {a.name} — {set.count} reps
              </p>

              {token && (
                <button onClick={() => handleDeleteSet(set.id)}>
                  Delete Set
                </button>
              )}
            </div>
          )),
        )
      ) : (
        <p>No sets yet. Add one!</p>
      )}

      {token && (
        <>
          <h3>Add Set</h3>

          <form onSubmit={handleAddSet}>
            <select name="activityId">
              {activities.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>

            <input name="count" placeholder="Reps" required />

            <button>Add</button>
          </form>
        </>
      )}
    </>
  );
}
