"use client"

import { COLORS, ELEMENTS } from '@/constants/elements';
import { useBuilder } from '@/context/BuilderContext';
import { useRef } from 'react';

export default function Canvas() {
    const { elements, addElement, removeElement } = useBuilder();
    const canvasRef = useRef(null);

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "copy";
    };

    const handleDrop = (e) => {
        e.preventDefault();

        const type = e.dataTransfer.getData("elementType");
        if (!type) return;

        const canvasRect = canvasRef.current.getBoundingClientRect();
        const x = e.clientX - canvasRect.left;
        const y = e.clientY - canvasRect.top;

        const config = ELEMENTS[type];

        const newElement = {
            id: `${type}_${Date.now()}`,
            type: type,
            content: { text: `${config.name} Bileşeni` },
            position: {
                x: x,
                y: y,
                width: config.width,
                height: config.height,
                zIndex: elements.length + 1
            }
        };

        addElement(newElement);
    };

  return (
    <div 
      ref={canvasRef}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className="flex-1 h-full relative overflow-hidden transition-colors"
      style={{ backgroundColor: COLORS.canvas }}
    >
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
            backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
            backgroundSize: '20px 20px' 
        }}
      />

      {elements.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center opacity-40">
            <h3 className="text-xl font-bold text-slate-400">Canvas Alanı</h3>
            <p className="text-sm text-slate-500">Sol menüden bir bileşen sürükleyin</p>
          </div>
        </div>
      )}

      {elements.map((el) => (
        <div
          key={el.id}
          className="absolute border-2 border-transparent hover:border-blue-500 group shadow-sm bg-white overflow-hidden flex items-center justify-center cursor-move"
          style={{
            left: el.position.x,
            top: el.position.y,
            width: el.position.width,
            height: el.position.height,
            zIndex: el.position.zIndex,
          }}
        >
          <div className="p-2 text-center pointer-events-none select-none">
             <span className="font-bold text-gray-700">{el.type.toUpperCase()}</span>
             <p className="text-xs text-gray-400 mt-1">ID: {el.id.slice(-6)}</p>
          </div>
          
          <button 
            onClick={(e) => {
              e.stopPropagation();
              removeElement(el.id);
            }}
            className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs transition-opacity cursor-pointer"
            title="Elementi Sil"
          >
            X
          </button>
        </div>
      ))}
    </div>
  );
}