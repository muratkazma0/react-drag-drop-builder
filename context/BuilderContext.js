"use client"
import React, { createContext, useContext, useState } from 'react'

const BuilderContext = createContext();

export default function BuilderProvider({ children }) {
    const [elements, setElements] = useState([]);

    const addElement = (element) => {
        setElements((prev) => [...prev, element]);
    };

    const updateElementPosition = (id, newPosition) => {
    setElements((prev) => 
      prev.map((e) => 
        e.id === id ? { ...e, position: { ...e.position, ...newPosition } } : e
      )
    );
  };

    const removeElement = (id) => {
        setElements((prev) => prev.filter((e) => e.id !== id));
    };

    const value = {
        elements,
        addElement,
        updateElementPosition,
        removeElement,
    };

    return(
        <BuilderContext.Provider value={value}>
            {children}
        </BuilderContext.Provider>
    );
};

export function useBuilder() {
    const context = useContext(BuilderContext);
    if (!context) {
        throw new Error("useBuilder must be used within a BuilderProvider");
    }
    return context;
}
