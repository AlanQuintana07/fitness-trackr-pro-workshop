const API = import.meta.env.VITE_API;

export async function registerUser(credentials) {
  const res = await fetch(API + "/users/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  const data = await res.json();
  if (!res.ok) throw Error(data.message);
  return data;
}

export async function loginUser(credentials) {
  const res = await fetch(API + "/users/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  const data = await res.json();
  if (!res.ok) throw Error(data.message);
  return data;
}
