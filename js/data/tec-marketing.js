/* ==========================================================================
   DATA: TÉCNICO EN MARKETING DIGITAL Y E-COMMERCE (PLAN 2024)
   ========================================================================== */
window.careerData = {
    name: "Técnico en Marketing Digital y E-commerce",
    code: "TMDE-2024",
    totalUV: 80, 
    curriculum: {
        "1": [
            { id: "vENDI-20", name: "Entorno Digital", uv: 4, prereq: ["Bachillerato"], domain: "Digital" },
            { id: "vFDCE-2", name: "Fundamentos del Comercio Electrónico", uv: 4, prereq: ["Bachillerato"], domain: "Ecommerce" },
            { id: "vLFG1-2", name: "Liderazgo y Funciones Gerenciales", uv: 3, prereq: ["Bachillerato"], domain: "Gerencia" },
            { id: "vFIEE-10", name: "Filosofía y Ética Empresarial", uv: 4, prereq: ["Bachillerato"], domain: "Humanidades" },
            { id: "vSOCI-6", name: "Sociología", uv: 3, prereq: ["Bachillerato"], domain: "Humanidades" }
        ],
        "2": [
            { id: "vIAMD-9", name: "Introducción al Marketing Digital", uv: 4, prereq: ["vFDCE-2"], domain: "Digital" },
            { id: "vING1-7", name: "Inglés", uv: 4, prereq: ["Bachillerato"], domain: "Idiomas" },
            { id: "vMERC-38", name: "Mercadotecnia", uv: 4, prereq: ["vLFG1-2"], domain: "Mercadeo" },
            { id: "vPUBL1-21", name: "Publicidad", uv: 4, prereq: ["vENDI-20"], domain: "Publicidad" },
            { id: "vRCMP-7", name: "Redacción Creativa para Medios", uv: 4, prereq: ["Bachillerato"], domain: "Creatividad" }
        ],
        "3": [
            { id: "vANWE-14", name: "Analítica Web", uv: 4, prereq: ["vIAMD-9"], domain: "Analytics" },
            { id: "vECEU-12", name: "E-Commerce y Experiencia de Usuario", uv: 4, prereq: ["vIAMD-9"], domain: "Ecommerce" },
            { id: "vRRPP1-14", name: "Relaciones Públicas", uv: 4, prereq: ["vMERC-38"], domain: "Comunicaciones" },
            { id: "vINME-12", name: "Investigación de Mercados", uv: 4, prereq: ["vMERC-38"], domain: "Investigacion" },
            { id: "vEDIN-15", name: "Emprendimiento Digital e Innovación", uv: 5, prereq: ["vIAMD-9"], domain: "Gerencia" }
        ],
        "4": [
            { id: "vSYPW-16", name: "SEO y Posicionamiento Web", uv: 4, prereq: ["vINME-12"], domain: "Digital" },
            { id: "vMADC-17", name: "Marketing de Contenidos", uv: 4, prereq: ["vRRPP1-14"], domain: "Creatividad" },
            { id: "vEMMA-18", name: "E-Mail Marketing", uv: 4, prereq: ["vANWE-14"], domain: "Digital" },
            { id: "vPUDI-35", name: "Publicidad Digital", uv: 4, prereq: ["vANWE-14"], domain: "Publicidad" },
            { id: "vSDMC-20", name: "Seminario de Marketing Contemporáneo", uv: 5, prereq: ["vINME-12"], domain: "Mercadeo" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "Digital": "Mundo Digital",
    "Ecommerce": "E-Commerce & UX",
    "Mercadeo": "Marketing Core",
    "Publicidad": "Publicidad y Ads",
    "Creatividad": "Contenido Creativo",
    "Analytics": "Data & Analytics",
    "Gerencia": "Gestión y Negocios",
    "Humanidades": "Formación Humana",
    "Idiomas": "Idiomas",
    "Comunicaciones": "Comunicaciones",
    "Investigacion": "Investigación"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "Digital": "wifi",             // Wifi/Conexión
    "Ecommerce": "shopping-cart",  // Carrito
    "Mercadeo": "target",          // Objetivo
    "Publicidad": "megaphone",     // Megáfono
    "Creatividad": "pen-tool",     // Pluma
    "Analytics": "bar-chart-2",    // Gráficos
    "Gerencia": "briefcase",       // Maletín
    "Humanidades": "user",         // Usuario
    "Idiomas": "languages",        // Idiomas
    "Comunicaciones": "message-circle", // Mensajes
    "Investigacion": "search"      // Lupa
};