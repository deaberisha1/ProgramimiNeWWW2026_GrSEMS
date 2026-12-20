import users from "./app/data/users.json" with { type: "json" };

const USER_KEY = "sems_user";

export async function login(id, password) {
  const user = users.find((u) => u.id === id && u.password === password);
  if (!user) throw new Error("ID ose fjalëkalimi nuk është i saktë.");
  const session = { id: user.id, name: user.name, role: user.role };
  localStorage.setItem(USER_KEY, JSON.stringify(session));
  return session;
}

export async function logout() {
  localStorage.removeItem(USER_KEY);
}

export function getCurrentUser() {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    localStorage.removeItem(USER_KEY);
    return null;
  }
}
