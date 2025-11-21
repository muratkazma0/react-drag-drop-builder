"use client";

import React, { createContext, useContext, useState, useMemo } from "react";

const BuilderContext = createContext();

export default function BuilderProvider({ children }) {
  const [elements, setElements] = useState([]);
  const [selectedElementId, setSelectedElementId] = useState(null);

  const addElement = (element) => {
    setElements((prev) => [...prev, element]);
    setSelectedElementId(element.id);
  };

  const removeElement = (id) => {
    setElements((prev) => prev.filter((e) => e.id !== id));
    if (selectedElementId === id) {
      setSelectedElementId(null);
    }
  };

  const updateElement = (id, updater) => {
    setElements((prev) => prev.map((el) => (el.id === id ? updater(el) : el)));
  };

  const updateElementPosition = (id, newPosition) => {
    updateElement(id, (el) => ({
      ...el,
      position: { ...el.position, ...newPosition },
    }));
  };

  const updateElementSize = (id, newSize) => {
    updateElement(id, (el) => ({
      ...el,
      position: { ...el.position, ...newSize },
    }));
  };

  const bringToFront = (id) => {
    const maxZ = elements.reduce(
      (max, el) => Math.max(max, el.position?.zIndex || 0),
      0
    );
    updateElementPosition(id, { zIndex: maxZ + 1 });
  };

  const sendToBack = (id) => {
    const minZ = elements.reduce(
      (min, el) => Math.min(min, el.position?.zIndex || 0),
      0
    );
    updateElementPosition(id, { zIndex: minZ - 1 });
  };

  const selectElement = (id) => setSelectedElementId(id);
  const clearSelection = () => setSelectedElementId(null);

  const value = useMemo(
    () => ({
      elements,
      selectedElementId,
      addElement,
      removeElement,
      updateElementPosition,
      updateElementSize,
      bringToFront,
      sendToBack,
      selectElement,
      clearSelection,
    }),
    [elements, selectedElementId]
  );

  return (
    <BuilderContext.Provider value={value}>{children}</BuilderContext.Provider>
  );
}

export function useBuilder() {
  const context = useContext(BuilderContext);
  if (!context) {
    throw new Error("useBuilder must be used within a BuilderProvider");
  }
  return context;
}
