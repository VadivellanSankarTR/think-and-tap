import { Session } from "../api";

export const localStore = {
  getItem: (key: string): string | null => {
    if (typeof window !== "undefined") {
      return window.localStorage.getItem(key);
    }
    return null;
  },
  setItem: (key: string, value: string): void => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(key, value);
    }
  },
  removeItem: (key: string): void => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(key);
    }
  },
};

export const sessionHelper = {
  getUserSession: (): Session | null => {
    const session = localStore.getItem("userUserSession");
    if (!session) return null;
    try {
      const parsed = JSON.parse(session);
      return parsed && typeof parsed === "object" ? (parsed as Session) : null;
    } catch {
      return null;
    }
  },
  setUserSession: (session: Session) => {
    const value = JSON.stringify(session);
    if (value) localStore.setItem("userUserSession", value);
  },
  clearUserSession: () => localStore.removeItem("userUserSession"),
};
