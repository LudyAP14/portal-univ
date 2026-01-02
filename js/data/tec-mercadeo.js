/* ==========================================================================
   DATA: TÉCNICO EN MERCADEO (PLAN 2023)
   ========================================================================== */
window.careerData = {
    name: "Técnico en Mercadeo",
    code: "TM-2023",
    totalUV: 82, 
    curriculum: {
        "1": [
            { id: "pINAN-1", name: "Informática Aplicada a los Negocios", uv: 4, prereq: ["Bachillerato"], domain: "Tech" },
            { id: "vLFG1-2", name: "Liderazgo y Funciones Gerenciales", uv: 3, prereq: ["Bachillerato"], domain: "Gerencia" },
            { id: "vFIEE-10", name: "Filosofía y Ética Empresarial", uv: 4, prereq: ["Bachillerato"], domain: "Humanidades" },
            { id: "sMATE-5", name: "Matemática", uv: 4, prereq: ["Bachillerato"], domain: "Numeros" },
            { id: "sSYAC-3", name: "Servicio y Atención al Cliente", uv: 4, prereq: ["Bachillerato"], domain: "Gerencia" },
            { id: "vSOCI-6", name: "Sociología", uv: 3, prereq: ["Bachillerato"], domain: "Humanidades" }
        ],
        "2": [
            { id: "vMER1-38", name: "Mercadotecnia", uv: 4, prereq: ["vLFG1-2"], domain: "Mercadeo" },
            { id: "sING1-7", name: "Inglés", uv: 4, prereq: ["Bachillerato"], domain: "Idiomas" },
            { id: "sPRYE-13", name: "Protocolo y Etiqueta", uv: 5, prereq: ["sSYAC-3"], domain: "Gerencia" },
            { id: "sESTD-17", name: "Estadística", uv: 4, prereq: ["sMATE-5"], domain: "Numeros" },
            { id: "pDIDI-11", name: "Diseño Digital", uv: 4, prereq: ["pINAN-1"], domain: "Digital" }
        ],
        "3": [
            { id: "sINME-12", name: "Investigación de Mercado", uv: 4, prereq: ["vMER1-38"], domain: "Investigacion" },
            { id: "sGDCV-13", name: "Gerencia de Compras y Ventas", uv: 5, prereq: ["vMER1-38"], domain: "Gerencia" },
            { id: "vRRPP1-14", name: "Relaciones Públicas", uv: 4, prereq: ["sPRYE-13"], domain: "Comunicaciones" },
            { id: "sCOF1-3", name: "Contabilidad Financiera", uv: 4, prereq: ["sMATE-5"], domain: "Finanzas" },
            { id: "sMKDI-16", name: "Marketing Digital", uv: 5, prereq: ["vMER1-38"], domain: "Digital" }
        ],
        "4": [
            { id: "pESCC-17", name: "Estudio del Comportamiento del Consumidor", uv: 4, prereq: ["sINME-12"], domain: "Mercadeo" },
            { id: "sLOYD-18", name: "Logística y Distribución", uv: 4, prereq: ["sMKDI-16"], domain: "Logistica" },
            { id: "sINDP-19", name: "Innovación y Desarrollo de Productos", uv: 5, prereq: ["sMKDI-16"], domain: "Innovacion" },
            { id: "sEYNE-42", name: "Emprendimiento y Negocios", uv: 4, prereq: ["sGDCV-13"], domain: "Gerencia" },
            { id: "vPUBL1-21", name: "Publicidad", uv: 4, prereq: ["sINME-12"], domain: "Publicidad" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "Mercadeo": "Mercadeo General",
    "Gerencia": "Gestión y Ventas",
    "Digital": "Mundo Digital",
    "Numeros": "Matemática y Estadística",
    "Humanidades": "Humanidades",
    "Idiomas": "Idiomas",
    "Investigacion": "Investigación",
    "Comunicaciones": "RRPP y Protocolo",
    "Finanzas": "Contabilidad",
    "Logistica": "Logística",
    "Innovacion": "Innovación",
    "Publicidad": "Publicidad",
    "Tech": "Tecnología"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "Mercadeo": "shopping-bag",    // Bolsa de compras
    "Gerencia": "briefcase",       // Maletín
    "Digital": "smartphone",       // Celular
    "Numeros": "calculator",       // Calculadora
    "Humanidades": "users",        // Usuarios
    "Idiomas": "languages",        // Idiomas
    "Investigacion": "search",     // Lupa
    "Comunicaciones": "mic-2",     // Micrófono
    "Finanzas": "dollar-sign",     // Dinero
    "Logistica": "truck",          // Camión
    "Innovacion": "lightbulb",     // Foco
    "Publicidad": "megaphone",     // Megáfono
    "Tech": "laptop"               // Laptop
};