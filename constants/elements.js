export const ELEMENT_TYPES = {
    HEADER: "header",
    FOOTER: "footer",
    CARD: "card",
    TEXT: "text",
    SLIDER: "slider",
};

export const ELEMENTS = {
    [ELEMENT_TYPES.HEADER]: {
        type: ELEMENT_TYPES.HEADER,
        name: "Header",
        width: "100%",
        height: "80px",
        defaultPos: "sticky"
    },
    [ELEMENT_TYPES.FOOTER]: {
        type: ELEMENT_TYPES.FOOTER,
        name: "Footer",
        width: "100%",
        height: "60px",
        defaultPos: "fixed"
    },
    [ELEMENT_TYPES.CARD]: {
        type: ELEMENT_TYPES.CARD,
        name: "Card",
        width: "300px",
        height: "200px",
        defaultPos: "absolute"
    },
    [ELEMENT_TYPES.TEXT]: {
        type: ELEMENT_TYPES.TEXT,
        name: "Text",
        width: "300px",
        height: "auto",
        defaultPos: "absolute"
    },
    [ELEMENT_TYPES.SLIDER]: {
        type: ELEMENT_TYPES.SLIDER,
        name: "Slider",
        width: "100%",
        height: "400px",
        defaultPos: "relative"
    },
};

export const COLORS = {
    sidebar: "#1e293b",
    canvas: "#f1f5f9",
    border: "#cbd5e1",
    primary: "#3b82f6"
}