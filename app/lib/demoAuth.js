// Demo-only account storage. In production, registration and authentication
// must be handled by a backend instead of localStorage.
const ACCOUNTS_KEY = "hifi-demo-accounts";
const SESSION_KEY = "hifi-demo-authenticated";

export const DEMO_ACCOUNT = {
  email: "admin@hifipay.com",
  password: "Hifi@1234"
};

export function getAccounts() {
  if (typeof window === "undefined") return [];
  try {
    const value = JSON.parse(window.localStorage.getItem(ACCOUNTS_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function registerAccount(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  const accounts = getAccounts();

  if (
    normalizedEmail === DEMO_ACCOUNT.email.toLowerCase() ||
    accounts.some((account) => account.email.toLowerCase() === normalizedEmail)
  ) {
    return { ok: false, message: "An account with this email already exists. Try signing in instead." };
  }

  accounts.push({ email: normalizedEmail, password });
  window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  return { ok: true };
}

export function verifyAccount(email, password) {
  const normalizedEmail = email.trim().toLowerCase();

  if (
    normalizedEmail === DEMO_ACCOUNT.email.toLowerCase() &&
    password === DEMO_ACCOUNT.password
  ) {
    return true;
  }

  return getAccounts().some(
    (account) => account.email.toLowerCase() === normalizedEmail && account.password === password
  );
}

export function startSession() {
  window.localStorage.setItem(SESSION_KEY, "true");
}

export function endSession() {
  window.localStorage.removeItem(SESSION_KEY);
}

export function hasSession() {
  return window.localStorage.getItem(SESSION_KEY) === "true";
}
