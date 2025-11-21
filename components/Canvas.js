"use client";

import { COLORS, ELEMENTS, GRID_SIZE } from "@/constants/elements";
import { useBuilder } from "@/context/BuilderContext";
import { useEffect, useRef, useState } from "react";

export default function Canvas() {
  const {
    elements,
    addElement,
    removeElement,
    selectedElementId,
    selectElement,
    clearSelection,
    updateElementPosition,
    updateElementSize,
    bringToFront,
    sendToBack,
  } = useBuilder();
  const canvasRef = useRef(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [dropIndicator, setDropIndicator] = useState(null);
  const [activeDrag, setActiveDrag] = useState(null);
  const [activeResize, setActiveResize] = useState(null);

  const snap = (value) => Math.round(value / GRID_SIZE) * GRID_SIZE;

  const parseSize = (value, fallback) => {
    if (typeof value === "number") return value;
    if (value?.toString().endsWith("%") && typeof fallback === "number") {
      const percent = Number(value.replace("%", ""));
      return (fallback * percent) / 100;
    }
    const parsed = parseInt(value, 10);
    return Number.isNaN(parsed) ? fallback : parsed;
  };

  const hasCollision = (rect) => {
    const canvasRect = canvasRef.current?.getBoundingClientRect();
    const fallbackWidth = canvasRect?.width ?? rect.width;
    const fallbackHeight = canvasRect?.height ?? rect.height;

    return elements.some((el) => {
      const width = parseSize(el.position.width, fallbackWidth);
      const height = parseSize(el.position.height, fallbackHeight);

      return (
        rect.x < el.position.x + width &&
        rect.x + rect.width > el.position.x &&
        rect.y < el.position.y + height &&
        rect.y + rect.height > el.position.y
      );
    });
  };

  const handleDragLeave = () => {
    setIsDragActive(false);
    setDropIndicator(null);
    if (canvasRef.current) {
      canvasRef.current.style.cursor = "";
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    const type = e.dataTransfer.getData("elementType");
    if (!type || !canvasRef.current) return;

    const canvasRect = canvasRef.current.getBoundingClientRect();
    let x = e.clientX - canvasRect.left;
    let y = e.clientY - canvasRect.top;

    const config = ELEMENTS[type];
    if (!config) return;

    if (config.behavior?.lockX) {
      x = 0;
    }

    const widthValue = config.dimensions.width.value;
    const heightValue = config.dimensions.height.value;
    const width = parseSize(widthValue, canvasRect.width);
    const height = parseSize(heightValue, canvasRect.height);
    const snappedX = snap(x);
    const snappedY = snap(y);

    const rect = { x: snappedX, y: snappedY, width, height };
    const collision = hasCollision(rect);

    e.dataTransfer.dropEffect = collision ? "none" : "copy";
    canvasRef.current.style.cursor = collision ? "not-allowed" : "copy";
    setIsDragActive(true);
    setDropIndicator(collision ? null : rect);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const type = e.dataTransfer.getData("elementType");
    if (!type || !canvasRef.current) return;

    const canvasRect = canvasRef.current.getBoundingClientRect();
    let x = e.clientX - canvasRect.left;
    let y = e.clientY - canvasRect.top;

    const config = ELEMENTS[type];
    if (!config) return;

    if (config.behavior?.lockX) {
      x = 0;
    }

    const widthValue = config.dimensions.width.value;
    const heightValue = config.dimensions.height.value;
    const width = parseSize(widthValue, canvasRect.width);
    const height = parseSize(heightValue, canvasRect.height);
    x = snap(x);
    y = snap(y);

    const rect = { x, y, width, height };
    if (hasCollision(rect)) {
      handleDragLeave();
      return;
    }

    const newElement = {
      id: `${type}_${Date.now()}`,
      type,
      content: { ...config.defaultContent },
      position: {
        x,
        y,
        width: widthValue,
        height: heightValue,
        xPercent: Number(((x / canvasRect.width) * 100).toFixed(2)),
        yPercent: Number(((y / canvasRect.height) * 100).toFixed(2)),
        gridSnap: GRID_SIZE,
        zIndex: elements.length + 1,
      },
    };

    addElement(newElement);
    handleDragLeave();
  };

  const handleCanvasClick = (e) => {
    if (e.target === canvasRef.current) {
      clearSelection();
    }
  };

  const handleElementMouseDown = (e, el) => {
    if (!canvasRef.current) return;
    const isInteractiveTarget = e.target.closest("[data-handle]");
    if (isInteractiveTarget) return;

    e.stopPropagation();
    selectElement(el.id);

    const config = ELEMENTS[el.type];
    if (!config?.behavior?.draggable) return;

    const canvasRect = canvasRef.current.getBoundingClientRect();
    const offsetX = e.clientX - canvasRect.left - el.position.x;
    const offsetY = e.clientY - canvasRect.top - el.position.y;

    setActiveDrag({
      id: el.id,
      offsetX,
      offsetY,
    });
  };

  const startResize = (e, el) => {
    const config = ELEMENTS[el.type];
    if (!config?.behavior?.resizable || !canvasRef.current) return;
    e.stopPropagation();
    selectElement(el.id);

    const canvasRect = canvasRef.current.getBoundingClientRect();
    const width = parseSize(el.position.width, canvasRect.width);
    const height = parseSize(el.position.height, canvasRect.height);

    setActiveResize({
      id: el.id,
      startX: e.clientX,
      startY: e.clientY,
      initialWidth: width,
      initialHeight: height,
      aspectRatio: width / Math.max(height, 1),
      maintainAspect: config.behavior?.maintainAspectRatio !== false,
    });
  };

  useEffect(() => {
    if (!activeDrag && !activeResize) return;
    const handlePointerMove = (event) => {
      if (!canvasRef.current) return;
      const canvasRect = canvasRef.current.getBoundingClientRect();

      if (activeDrag) {
        let x = event.clientX - canvasRect.left - (activeDrag.offsetX ?? 0);
        let y = event.clientY - canvasRect.top - (activeDrag.offsetY ?? 0);

        x = snap(Math.max(0, x));
        y = snap(Math.max(0, y));

        updateElementPosition(activeDrag.id, {
          x,
          y,
          xPercent: Number(((x / canvasRect.width) * 100).toFixed(2)),
          yPercent: Number(((y / canvasRect.height) * 100).toFixed(2)),
        });
      } else if (activeResize) {
        const deltaX = event.clientX - activeResize.startX;
        let tentativeWidth = snap(activeResize.initialWidth + deltaX);
        tentativeWidth = Math.max(80, tentativeWidth);

        let tentativeHeight = snap(activeResize.initialHeight);
        if (activeResize.maintainAspect && activeResize.aspectRatio) {
          tentativeHeight = Math.max(
            60,
            Math.round(tentativeWidth / activeResize.aspectRatio)
          );
        } else {
          const deltaY = event.clientY - activeResize.startY;
          tentativeHeight = Math.max(
            60,
            snap(activeResize.initialHeight + deltaY)
          );
        }

        updateElementSize(activeResize.id, {
          width: tentativeWidth,
          height: tentativeHeight,
        });
      }
    };

    const handlePointerUp = () => {
      setActiveDrag(null);
      setActiveResize(null);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [activeDrag, activeResize, updateElementPosition, updateElementSize]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!selectedElementId) return;

      if (event.key === "Delete" || event.key === "Backspace") {
        removeElement(selectedElementId);
      } else if (event.key === "[" && event.metaKey) {
        event.preventDefault();
        sendToBack(selectedElementId);
      } else if (event.key === "]" && event.metaKey) {
        event.preventDefault();
        bringToFront(selectedElementId);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedElementId, removeElement, bringToFront, sendToBack]);

  return (
    <div
      ref={canvasRef}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onMouseDown={handleCanvasClick}
      className="flex-1 h-full relative overflow-hidden transition-colors"
      style={{ backgroundColor: COLORS.canvas }}
    >
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {isDragActive && (
        <div className="absolute inset-0 border-2 border-dashed border-indigo-300 rounded-xl pointer-events-none transition-opacity" />
      )}

      {dropIndicator && (
        <div
          className="absolute border-2 border-indigo-500/70 border-dashed bg-indigo-500/10 pointer-events-none rounded-md transition-all"
          style={{
            left: dropIndicator.x,
            top: dropIndicator.y,
            width: dropIndicator.width,
            height: dropIndicator.height,
          }}
        />
      )}

      {elements.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center opacity-40">
            <h3 className="text-xl font-bold text-slate-400">Canvas Alanı</h3>
            <p className="text-sm text-slate-500">
              Sol menüden bir bileşen sürükleyin
            </p>
          </div>
        </div>
      )}

      {elements.map((el) => {
        const isSelected = selectedElementId === el.id;
        const elementConfig = ELEMENTS[el.type];
        const resizable = elementConfig?.behavior?.resizable;

        return (
          <div
            key={el.id}
            onMouseDown={(event) => handleElementMouseDown(event, el)}
            className={`absolute border-2 rounded-md shadow-sm bg-white overflow-hidden flex items-center justify-center transition-all ${
              isSelected
                ? "border-blue-500 ring-2 ring-offset-2 ring-blue-300"
                : "border-transparent hover:border-blue-400"
            }`}
            style={{
              left: el.position.x,
              top: el.position.y,
              width: el.position.width,
              height: el.position.height,
              zIndex: el.position.zIndex,
              cursor: elementConfig?.behavior?.draggable ? "move" : "default",
            }}
          >
            <div className="p-2 text-center pointer-events-none select-none">
              <span className="font-bold text-gray-700">
                {elementConfig?.name || el.type.toUpperCase()}
              </span>
              <p className="text-xs text-gray-400 mt-1">
                ID: {el.id.slice(-6)}
              </p>
              <p className="text-[10px] text-gray-400 mt-1">
                x:{el.position.x}, y:{el.position.y}
              </p>
            </div>

            {isSelected && (
              <>
                <div
                  data-handle="toolbar"
                  className="absolute -top-6 left-1/2 -translate-x-1/2 flex gap-2"
                >
                  <button
                    data-handle="toolbar"
                    onClick={(e) => {
                      e.stopPropagation();
                      bringToFront(el.id);
                    }}
                    className="w-6 h-6 rounded-full bg-white text-[10px] font-semibold text-slate-700 border border-slate-200 shadow-sm"
                    title="Bring to front"
                  >
                    ↑
                  </button>
                  <button
                    data-handle="toolbar"
                    onClick={(e) => {
                      e.stopPropagation();
                      sendToBack(el.id);
                    }}
                    className="w-6 h-6 rounded-full bg-white text-[10px] font-semibold text-slate-700 border border-slate-200 shadow-sm"
                    title="Send to back"
                  >
                    ↓
                  </button>
                  <button
                    data-handle="toolbar"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeElement(el.id);
                    }}
                    className="w-6 h-6 rounded-full bg-red-500 text-white text-[10px] font-semibold shadow-sm"
                    title="Elementi Sil"
                  >
                    ✕
                  </button>
                </div>

                {resizable && (
                  <div
                    data-handle="resize"
                    onMouseDown={(event) => startResize(event, el)}
                    className="absolute -bottom-2 -right-2 w-4 h-4 bg-blue-500 rounded-sm cursor-se-resize shadow-lg"
                    title="Resize"
                  />
                )}
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
