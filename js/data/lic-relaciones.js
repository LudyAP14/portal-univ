/* ==========================================================================
   DATA: LICENCIATURA EN RELACIONES PÚBLICAS (PLAN 2023)
   ========================================================================== */
window.careerData = {
    name: "Licenciatura en Relaciones Públicas",
    code: "RRPP-2023",
    totalUV: 168, 
    curriculum: {
        "1": [
            { id: "pINAN-1", name: "Informática Aplicada a los Negocios", uv: 4, prereq: ["Bachillerato"], domain: "Tech" },
            { id: "vLFG1-2", name: "Liderazgo y Funciones Gerenciales", uv: 3, prereq: ["Bachillerato"], domain: "Gerencia" },
            { id: "sMATE-5", name: "Matemática", uv: 4, prereq: ["Bachillerato"], domain: "Numeros" },
            { id: "sCOF1-3", name: "Contabilidad Financiera", uv: 4, prereq: ["Bachillerato"], domain: "Finanzas" },
            { id: "sHDSV-1", name: "Historia de El Salvador", uv: 4, prereq: ["Bachillerato"], domain: "Humanidades" }
        ],
        "2": [
            { id: "sING1-7", name: "Inglés I", uv: 4, prereq: ["Bachillerato"], domain: "Idiomas" },
            { id: "sRCMP-7", name: "Redacción Creativa para Medios Publicitarios", uv: 4, prereq: ["vLFG1-2"], domain: "Comunicaciones" },
            { id: "sESTD-17", name: "Estadística", uv: 4, prereq: ["sMATE-5"], domain: "Numeros" },
            { id: "vSOCI-6", name: "Sociología", uv: 3, prereq: ["Bachillerato"], domain: "Humanidades" }
        ],
        "3": [
            { id: "sING2-12", name: "Inglés II", uv: 4, prereq: ["sING1-7"], domain: "Idiomas" },
            { id: "sEDYP-11", name: "Editorial y Propaganda", uv: 4, prereq: ["sRCMP-7"], domain: "Comunicaciones" },
            { id: "vPSGE-21", name: "Psicología General", uv: 4, prereq: ["vSOCI-6"], domain: "Humanidades" },
            { id: "vFIEE-10", name: "Filosofía y Ética Empresarial", uv: 4, prereq: ["sHDSV-1"], domain: "Humanidades" }
        ],
        "4": [
            { id: "pIECI-14", name: "Identidad e Imagen Corporativa", uv: 4, prereq: ["vPSGE-21"], domain: "RRPP" },
            { id: "sCOMCO-15", name: "Comunicación Corporativa", uv: 4, prereq: ["sEDYP-11"], domain: "Comunicaciones" },
            { id: "vRRPP1-14", name: "Relaciones Públicas I", uv: 4, prereq: ["vFIEE-10"], domain: "RRPP" },
            { id: "vMER1-38", name: "Mercadotecnia I", uv: 4, prereq: ["vSOCI-6"], domain: "Mercadeo" },
            { id: "sMEDI-37", name: "Metodología de la Investigación", uv: 4, prereq: ["sESTD-17"], domain: "Investigacion" }
        ],
        "5": [
            { id: "sCYMC-19", name: "Comunicación y Manejo de Crisis", uv: 4, prereq: ["pIECI-14"], domain: "RRPP" },
            { id: "vENDI-20", name: "Entorno Digital", uv: 4, prereq: ["sCOMCO-15"], domain: "Digital" },
            { id: "vRRPP2-21", name: "Relaciones Públicas II", uv: 4, prereq: ["vRRPP1-14"], domain: "RRPP" },
            { id: "sMER2-22", name: "Mercadotecnia II", uv: 4, prereq: ["vMER1-38"], domain: "Mercadeo" },
            { id: "vLEAE-13", name: "Legislación Aplicada a la Empresa", uv: 4, prereq: ["sMEDI-37"], domain: "Legal" }
        ],
        "6": [
            { id: "pIYOP-24", name: "Imagen y Opinión Pública", uv: 4, prereq: ["sCYMC-19"], domain: "RRPP" },
            { id: "pDIDI-11", name: "Diseño Digital", uv: 4, prereq: ["vENDI-20"], domain: "Digital" },
            { id: "pPDRP-26", name: "Práctica de Relaciones Públicas", uv: 5, prereq: ["vRRPP2-21"], domain: "RRPP" },
            { id: "vPUBL1-21", name: "Publicidad I", uv: 4, prereq: ["sMER2-22"], domain: "Publicidad" }
        ],
        "7": [
            { id: "pFOTO-28", name: "Fotografía", uv: 4, prereq: ["sCYMC-19"], domain: "Media" },
            { id: "sMKDI-16", name: "Marketing Digital", uv: 5, prereq: ["vENDI-20"], domain: "Digital" },
            { id: "sINME-12", name: "Investigación de Mercados", uv: 4, prereq: ["vRRPP2-21"], domain: "Investigacion" },
            { id: "vPUBL2-31", name: "Publicidad II", uv: 4, prereq: ["vPUBL1-21"], domain: "Publicidad" }
        ],
        "8": [
            { id: "pFOPU-32", name: "Fotografía Publicitaria", uv: 4, prereq: ["pFOTO-28"], domain: "Media" },
            { id: "sESPU-33", name: "Estrategia Publicitaria", uv: 4, prereq: ["vPUBL2-31"], domain: "Publicidad" },
            { id: "pESCC-17", name: "Estudio del Comportamiento del Consumidor", uv: 4, prereq: ["sINME-12"], domain: "Mercadeo" },
            { id: "sPUDI-35", name: "Publicidad Digital", uv: 5, prereq: ["vPUBL2-31"], domain: "Digital" },
            { id: "sMKNL-46", name: "Marketing No Lucrativo", uv: 4, prereq: ["pIYOP-24"], domain: "Mercadeo" }
        ],
        "9": [
            { id: "sMKSE-32", name: "Marketing de Servicios", uv: 4, prereq: ["sMKNL-46"], domain: "Mercadeo" },
            { id: "sPRYE-13", name: "Protocolo y Etiqueta", uv: 5, prereq: ["sESPU-33"], domain: "RRPP" },
            { id: "pNEAC-27", name: "Neurociencias Aplicadas al Consumo", uv: 5, prereq: ["pESCC-17"], domain: "Investigacion" },
            { id: "sRESE-45", name: "Responsabilidad Social Estratégica", uv: 4, prereq: ["sMKNL-46"], domain: "Gerencia" },
            { id: "vGEMAR-42", name: "Gerencia de Marca", uv: 4, prereq: ["sPUDI-35"], domain: "Mercadeo" }
        ],
        "10": [
            { id: "sDHGE-42", name: "Desarrollo de Habilidades Gerenciales", uv: 5, prereq: ["sRESE-45"], domain: "Gerencia" },
            { id: "sCOEM-43", name: "Consultoría Empresarial en RR.PP.", uv: 4, prereq: ["sPUDI-35"], domain: "RRPP" },
            { id: "sEYNE-42", name: "Emprendimiento y Negocios", uv: 4, prereq: ["pNEAC-27"], domain: "Gerencia" },
            { id: "sDIES-45", name: "Dirección Estratégica", uv: 5, prereq: ["sRESE-45"], domain: "Gerencia" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "RRPP": "Relaciones Públicas",
    "Comunicaciones": "Comunicación y Medios",
    "Digital": "Mundo Digital",
    "Publicidad": "Publicidad",
    "Mercadeo": "Mercadeo",
    "Media": "Producción Multimedia",
    "Gerencia": "Gestión y Estrategia",
    "Humanidades": "Ciencias Humanas",
    "Investigacion": "Investigación",
    "Legal": "Marco Legal",
    "Finanzas": "Finanzas",
    "Numeros": "Matemática",
    "Idiomas": "Idiomas",
    "Tech": "Tecnología"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "RRPP": "users",               // Grupo de personas
    "Comunicaciones": "mic-2",     // Micrófono
    "Digital": "share-2",          // Redes/Compartir
    "Publicidad": "megaphone",     // Megáfono
    "Mercadeo": "shopping-bag",    // Bolsa/Venta
    "Media": "camera",             // Cámara
    "Gerencia": "briefcase",       // Maletín
    "Humanidades": "book-open",    // Libro
    "Investigacion": "search",     // Lupa
    "Legal": "scale",              // Balanza
    "Finanzas": "dollar-sign",     // Dinero
    "Numeros": "calculator",       // Calculadora
    "Idiomas": "languages",        // Idiomas
    "Tech": "laptop"               // Laptop
};