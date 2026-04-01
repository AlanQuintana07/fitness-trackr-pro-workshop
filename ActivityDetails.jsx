import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAnActivity, deleteActivity } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

export default function ActivityDetails() {
  const { activityId } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();

  const [activity, setActivity] = useState(null);
  const [error, setError] = useState(null);

  // fetch activity
  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getAnActivity(activityId);

        console.log("DETAIL DATA:", data);

        setActivity(data);
      } catch (e) {
        console.error(e);
        setError("Failed to load activity");
      }
    }

    fetchData();
  }, [activityId]);

  // prevent crash
  if (error) return <p className="error">{error}</p>;
  if (!activity) return <p>Loading...</p>;

  // delete handler
  const handleDelete = async () => {
    try {
      await deleteActivity(activityId, token);
      navigate("/activities");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <h2>{activity.name}</h2>
      <p>{activity.description}</p>
      <p>Creator: {activity.creatorName}</p>

      {token && (
        <button className="delete" onClick={handleDelete}>
          Delete Activity
        </button>
      )}

      {error && <p className="error">{error}</p>}
    </>
  );
}
