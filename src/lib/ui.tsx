"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type UIContextValue = {
  appointmentOpen: boolean;
  openAppointment: () => void;
  closeAppointment: () => void;
};

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [appointmentOpen, setAppointmentOpen] = useState(false);

  const openAppointment = useCallback(() => setAppointmentOpen(true), []);
  const closeAppointment = useCallback(() => setAppointmentOpen(false), []);

  // Lock body scroll while the modal is open and close on Escape.
  useEffect(() => {
    if (!appointmentOpen) return;
    document.body.classList.add("no-scroll");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAppointmentOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("no-scroll");
      window.removeEventListener("keydown", onKey);
    };
  }, [appointmentOpen]);

  const value = useMemo(
    () => ({ appointmentOpen, openAppointment, closeAppointment }),
    [appointmentOpen, openAppointment, closeAppointment],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI(): UIContextValue {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error("useUI must be used within a UIProvider");
  }
  return ctx;
}
