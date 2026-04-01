import { Link } from "react-router-dom";

export default function ActivityList({ activities }) {
  if (!activities?.length) return <p>No activities yet</p>;

  return (
    <ul>
      {activities.map((a) => (
        <li key={a.id}>
          <Link to={`/activities/${a.id}`}>{a.name}</Link>
        </li>
      ))}
    </ul>
  );
}
