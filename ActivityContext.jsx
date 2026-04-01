import { createContext, useContext, useState } from "react";
import { getActivities } from "../api/activities";

const ActivityContext = createContext();

export function ActivityProvider({ children }) {
  const [activities, setActivities] = useState([]);

  const syncActivities = async () => {
    try {
      const data = await getActivities();

      console.log("SYNC DATA:", data);

      setActivities(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
      setActivities([]);
    }
  };

  return (
    <ActivityContext.Provider value={{ activities, syncActivities }}>
      {children}
    </ActivityContext.Provider>
  );
}

export function useActivity() {
  return useContext(ActivityContext);
}
