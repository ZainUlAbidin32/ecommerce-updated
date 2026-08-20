"use client";

import { createContext, useContext, useState } from "react";

type ActiveWidget = "chat" | "ai" | null;

interface FloatingWidgetContextType {
  activeWidget: ActiveWidget;
  setActiveWidget: (widget: ActiveWidget) => void;
}

const FloatingWidgetContext =
  createContext<FloatingWidgetContextType | null>(null);

export function FloatingWidgetProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeWidget, setActiveWidget] =
    useState<ActiveWidget>(null);

  return (
    <FloatingWidgetContext.Provider
      value={{ activeWidget, setActiveWidget }}
    >
      {children}
    </FloatingWidgetContext.Provider>
  );
}

export function useFloatingWidget() {
  const context = useContext(FloatingWidgetContext);

  if (!context) {
    throw new Error(
      "useFloatingWidget must be used inside FloatingWidgetProvider",
    );
  }

  return context;
}