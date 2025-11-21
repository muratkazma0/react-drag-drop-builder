export const ELEMENT_TYPES = {
  HEADER: "header",
  FOOTER: "footer",
  CARD: "card",
  TEXT_CONTENT: "text-content",
  SLIDER: "slider",
};

export const CANVAS_SETTINGS = {
  width: 1200,
  height: 800,
  grid: {
    enabled: true,
    size: 10,
    snap: true,
  },
};

export const GRID_SIZE = CANVAS_SETTINGS.grid.size;

const dimension = (label, value) => ({
  label,
  value,
});

export const ELEMENTS = {
  [ELEMENT_TYPES.HEADER]: {
    type: ELEMENT_TYPES.HEADER,
    name: "Header",
    description: "Başlık alanı",
    dimensions: {
      width: dimension("100%", "100%"),
      height: dimension("80px", 80),
    },
    behavior: {
      lockX: true,
      sticky: "top",
      draggable: false,
      resizable: false,
    },
    responsive: {
      mobile: { width: "100%", height: 60 },
      tablet: { width: "100%", height: 70 },
    },
    defaultContent: {
      text: "Site Başlığı",
      style: "default",
    },
  },
  [ELEMENT_TYPES.FOOTER]: {
    type: ELEMENT_TYPES.FOOTER,
    name: "Footer",
    description: "Alt bilgi alanı",
    dimensions: {
      width: dimension("100%", "100%"),
      height: dimension("60px", 60),
    },
    behavior: {
      lockX: true,
      pinToBottom: true,
      draggable: false,
      resizable: false,
    },
    responsive: {
      mobile: { width: "100%", height: 60 },
      tablet: { width: "100%", height: 60 },
    },
    defaultContent: {
      copyright: "© 2024 Test Builder",
      links: [],
    },
  },
  [ELEMENT_TYPES.CARD]: {
    type: ELEMENT_TYPES.CARD,
    name: "Card",
    description: "İçerik kartı",
    dimensions: {
      width: dimension("300px", 300),
      height: dimension("200px", 200),
    },
    behavior: {
      lockX: false,
      draggable: true,
      resizable: true,
      maintainAspectRatio: true,
    },
    responsive: {
      mobile: { x: 10, width: "calc(100% - 20px)" },
      tablet: { x: 30, width: 350 },
    },
    defaultContent: {
      title: "Content Card",
      description: "Card açıklaması",
      image: null,
    },
  },
  [ELEMENT_TYPES.TEXT_CONTENT]: {
    type: ELEMENT_TYPES.TEXT_CONTENT,
    name: "Text Content",
    description: "Metin alanı",
    dimensions: {
      width: dimension("auto/flexible", 650),
      height: dimension("auto", 120),
    },
    behavior: {
      lockX: false,
      draggable: true,
      resizable: true,
      maintainAspectRatio: false,
    },
    responsive: {
      mobile: { width: "100%", minHeight: 80 },
      tablet: { width: "100%", minHeight: 100 },
    },
    defaultContent: {
      html: "<p>Metin içeriği buraya gelecek</p>",
      plainText: "Metin içeriği buraya gelecek",
    },
  },
  [ELEMENT_TYPES.SLIDER]: {
    type: ELEMENT_TYPES.SLIDER,
    name: "Slider",
    description: "Görsel slider",
    dimensions: {
      width: dimension("100%", "100%"),
      height: dimension("400px", 400),
    },
    behavior: {
      lockX: true,
      draggable: true,
      resizable: false,
    },
    responsive: {
      mobile: { width: "100%", height: 320 },
      tablet: { width: "100%", height: 360 },
    },
    defaultContent: {
      slides: [],
    },
  },
};

export const COLORS = {
  sidebar: "#1e293b",
  canvas: "#f1f5f9",
  border: "#cbd5e1",
  primary: "#3b82f6",
};
