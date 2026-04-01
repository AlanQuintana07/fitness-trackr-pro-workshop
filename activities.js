const API = import.meta.env.VITE_API;

// get all activities
export async function getActivities() {
  const res = await fetch(API + "/activities");

  let data;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  console.log("RAW API RESPONSE:", data);

  if (!res.ok) {
    throw Error(data?.message || "Failed to fetch activities");
  }

  return Array.isArray(data) ? data : [];
}

// get one activity
export async function getAnActivity(id) {
  const res = await fetch(API + "/activities/" + id);

  let data;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  console.log("ACTIVITY DETAIL RAW:", data);

  if (!res.ok) {
    throw Error(data?.message || "Failed to fetch activity");
  }

  return data;
}

// create activity
export async function createActivity(token, activity) {
  const res = await fetch(API + "/activities", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(activity),
  });

  let data;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  console.log("CREATE RESPONSE:", data);

  if (!res.ok) {
    throw Error(data?.message || "Failed to create activity");
  }

  return data;
}

// delete activity
export async function deleteActivity(id, token) {
  const res = await fetch(API + "/activities/" + id, {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + token,
    },
  });

  let data;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  console.log("DELETE RESPONSE:", data);

  if (!res.ok) {
    throw Error(data?.message || "Failed to delete activity");
  }
}
