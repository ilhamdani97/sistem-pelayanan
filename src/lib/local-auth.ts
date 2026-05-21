export type LocalUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
};

type LocalCredential = LocalUser & {
  password: string;
};

const SESSION_KEY = "system-digital-session";

export const localUsers: LocalCredential[] = [
  {
    id: "usr-001",
    name: "Ilham Ramadani",
    email: "ilham@systemdigital.test",
    password: "password123",
    role: "Admin",
    avatar: "IR",
  },
  {
    id: "usr-002",
    name: "Petugas Layanan",
    email: "petugas@systemdigital.test",
    password: "demo12345",
    role: "Operator",
    avatar: "DU",
  },
  {
    id: "usr-003",
    name: "Admin",
    email: "admin@systemdigital.test",
    password: "demo12345",
    role: "Admin",
    avatar: "ADM",
  },
];

export const googleLocalUser: LocalUser = {
  id: "google-001",
  name: "Google User",
  email: "google.user@systemdigital.test",
  role: "SSO User",
  avatar: "GU",
};

export function loginWithCredential(email: string, password: string) {
  const user = localUsers.find(
    (item) => item.email.toLowerCase() === email.toLowerCase().trim()
  );

  if (!user || user.password !== password) {
    return null;
  }

  const safeUser: LocalUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar,
  };

  saveSession(safeUser);
  return safeUser;
}

export function loginWithGoogle() {
  saveSession(googleLocalUser);
  return googleLocalUser;
}

export function saveSession(user: LocalUser) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function getSession() {
  if (typeof window === "undefined") {
    return null;
  }

  const rawSession = window.localStorage.getItem(SESSION_KEY);

  if (!rawSession) {
    return null;
  }

  try {
    return JSON.parse(rawSession) as LocalUser;
  } catch {
    window.localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

export function clearSession() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(SESSION_KEY);
}
