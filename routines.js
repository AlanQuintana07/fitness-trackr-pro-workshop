const API = import.meta.env.VITE_API;

export async function getRoutines() {
  const res = await fetch(API + "/routines");

  let data;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  console.log("ROUTINES RAW:", data);
  if (!res.ok) {
    throw Error(data?.message || "Failed to fetch routines");
  }

  return Array.isArray(data) ? data : [];
}

export async function createRoutine(token, routine) {
  const res = await fetch(API + "/routines", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(routine),
  });

  const data = await res.json();
  if (!res.ok) throw Error(data.message);
}

export async function deleteRoutine(id, token) {
  const res = await fetch(API + "/routines/" + id, {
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

  console.log("DELETE ROUTINE RESPONSE:", data);

  if (!res.ok) {
    throw Error(data?.message || "Failed to delete routine");
  }
}

export async function addSet(token, set) {
  const res = await fetch(API + "/routine_activities", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(set),
  });

  const data = await res.json();

  console.log("ADD SET RESPONSE:", data);

  if (!res.ok) {
    throw Error(data.message);
  }
}

export async function deleteSet(id, token) {
  const res = await fetch(API + "/routine_activities/" + id, {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + token,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw Error(data.message);
  }
}
