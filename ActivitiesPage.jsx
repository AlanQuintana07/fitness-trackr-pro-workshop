import { useEffect } from "react";
import { useActivity } from "./ActivityContext";
import ActivityList from "./ActivityList";
import ActivityForm from "./ActivityForm";

export default function ActivitiesPage() {
  const { activities, syncActivities } = useActivity();

  useEffect(() => {
    syncActivities();
  }, []);

  return (
    <>
      <h1>Activities</h1>

      {activities.length === 0 ? (
        <p>No activities yet</p>
      ) : (
        <ActivityList activities={activities} />
      )}

      <h2>Add a new activity</h2>

      <ActivityForm />
    </>
  );
}
