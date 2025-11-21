"use client";

import {
  ELEMENTS,
  COLORS,
  CANVAS_SETTINGS,
  ELEMENT_TYPES,
} from "@/constants/elements";
import { useBuilder } from "@/context/BuilderContext";

export default function Sidebar() {
  const { elements } = useBuilder();

  const buildResponsiveConfig = (type) => {
    const config = ELEMENTS[type];
    return (
      config?.responsive || {
        mobile: { width: "100%", height: "auto" },
        tablet: { width: "100%", height: "auto" },
      }
    );
  };

  const buildPositionPayload = (el) => {
    const config = ELEMENTS[el.type] || {};
    const position = {
      x: el.position.x,
      y: el.position.y,
      width: el.position.width,
      height: el.position.height,
      zIndex: el.position.zIndex,
    };

    if (typeof el.position.xPercent === "number") {
      position.xPercent = el.position.xPercent;
    }
    if (typeof el.position.yPercent === "number") {
      position.yPercent = el.position.yPercent;
    }
    if (config.behavior?.sticky) {
      position.sticky = config.behavior.sticky;
    }
    if (config.behavior?.pinToBottom) {
      position.fixed = true;
    }
    if (config.behavior?.gridSnap) {
      position.gridSnap = config.behavior.gridSnap;
    } else if (el.position.gridSnap) {
      position.gridSnap = el.position.gridSnap;
    }

    return position;
  };

  const handleExport = () => {
    const enrichedElements = elements.map((el, index) => {
      const config = ELEMENTS[el.type] || {};
      const baseContent = config.defaultContent || {};
      const content =
        el.type === ELEMENT_TYPES.TEXT_CONTENT
          ? {
              html: el.content?.html || baseContent.html,
              plainText: el.content?.plainText || baseContent.plainText,
            }
          : { ...baseContent, ...el.content };

      return {
        id: el.id,
        type: el.type,
        content,
        position: buildPositionPayload(el),
        responsive: buildResponsiveConfig(el.type),
        metadata: {
          label: config.description,
          order: index + 1,
        },
      };
    });

    const projectData = {
      project: {
        name: "Test Builder Project",
        version: "1.0",
        created: new Date().toISOString(),
        lastModified: new Date().toISOString(),
      },
      canvas: {
        ...CANVAS_SETTINGS,
        snapshot: {
          totalElements: elements.length,
          gridSize: CANVAS_SETTINGS.grid.size,
        },
      },
      elements: enrichedElements,
      metadata: {
        totalElements: elements.length,
        exportFormat: "json",
        exportVersion: "2.0",
        exportedAt: new Date().toISOString(),
      },
    };

    console.log("Exported JSON:", JSON.stringify(projectData, null, 2));

    alert(
      "Proje JSON çıktısı PDF formatına (TC-005) uygun olarak konsola (F12) basıldı!\n\n" +
        "Örnek Veri:\n" +
        JSON.stringify(projectData, null, 2).substring(0, 200) +
        "..."
    );
  };

  const handleDragStart = (e, type) => {
    e.dataTransfer.setData("elementType", type);
    e.dataTransfer.effectAllowed = "copy";
    e.target.style.opacity = "0.5";
    document.body.style.cursor = "grabbing";

    if (e.dataTransfer.setDragImage) {
      const ghost = document.createElement("div");
      ghost.style.width = "160px";
      ghost.style.height = "48px";
      ghost.style.display = "flex";
      ghost.style.alignItems = "center";
      ghost.style.justifyContent = "center";
      ghost.style.borderRadius = "12px";
      ghost.style.background = "rgba(59,130,246,0.2)";
      ghost.style.color = "#fff";
      ghost.style.fontSize = "12px";
      ghost.style.fontWeight = "600";
      ghost.style.boxShadow = "0 10px 25px rgba(15,23,42,0.25)";
      ghost.style.position = "absolute";
      ghost.style.top = "-1000px";
      ghost.innerText = `Dragging ${ELEMENTS[type]?.name || type}`;
      document.body.appendChild(ghost);
      e.dataTransfer.setDragImage(ghost, 80, 24);
      requestAnimationFrame(() => document.body.removeChild(ghost));
    }
  };

  const handleDragEnd = (e) => {
    e.target.style.opacity = "1";
    document.body.style.cursor = "";
  };

  return (
    <div
      className="w-72 h-full flex flex-col border-r border-gray-200 shadow-sm z-10"
      style={{ backgroundColor: COLORS.sidebar }}
    >
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-lg font-semibold text-white">Page Builder</h2>
        <p className="text-xs text-gray-400 mt-1">Bileşenleri sürükleyin</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {Object.values(ELEMENTS).map((item) => (
          <div
            key={item.type}
            draggable={true}
            onDragStart={(e) => handleDragStart(e, item.type)}
            onDragEnd={handleDragEnd}
            className="flex items-center p-3 rounded-lg cursor-grab transition-all hover:scale-102 hover:shadow-md active:cursor-grabbing group"
            style={{ backgroundColor: "#334155" }}
          >
            <div className="w-8 h-8 rounded bg-blue-500/20 flex items-center justify-center text-blue-400 mr-3 group-hover:bg-blue-500 group-hover:text-white transition-colors">
              <span className="font-bold text-xs">{item.name[0]}</span>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-200">{item.name}</h3>
              <p className="text-[10px] text-gray-400">
                {item.dimensions.width.label} x {item.dimensions.height.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-gray-700">
        <button
          onClick={handleExport}
          className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          JSON Export
        </button>
      </div>

      <div className="p-4 text-center border-t border-gray-700">
        <p className="text-[10px] text-gray-500">Native Drag & Drop</p>
        <p className="text-[10px] text-gray-200">
          created by{" "}
          <a href="https://muratkazma.com" target="_blank">
            Murat Kazma
          </a>
        </p>
      </div>
    </div>
  );
}
