/* ==========================================================================
   DATA: LICENCIATURA EN GESTIÓN DEL TURISMO (PLAN 2023)
   ========================================================================== */
window.careerData = {
    name: "Licenciatura en Gestión del Turismo",
    code: "TUR-2023",
    totalUV: 168, 
    curriculum: {
        "1": [
            { id: "sHDSV-1", name: "Historia de El Salvador", uv: 4, prereq: ["Bachillerato"], domain: "Humanidades" },
            { id: "pTETU-2", name: "Teoría del Turismo", uv: 4, prereq: ["Bachillerato"], domain: "Turismo" },
            { id: "sSYAC-3", name: "Servicio y Atención al Cliente", uv: 4, prereq: ["Bachillerato"], domain: "Gerencia" },
            { id: "pGEMTU-4", name: "Gestión de Empresas Turísticas", uv: 3, prereq: ["Bachillerato"], domain: "Gerencia" },
            { id: "pINAN-1", name: "Informática Aplicada a los Negocios", uv: 4, prereq: ["Bachillerato"], domain: "Tech" },
            { id: "vSOCI-6", name: "Sociología", uv: 3, prereq: ["Bachillerato"], domain: "Humanidades" }
        ],
        "2": [
            { id: "pGETU-7", name: "Geografía Turística", uv: 4, prereq: ["pTETU-2"], domain: "Turismo" },
            { id: "sPATU-8", name: "Patrimonio Turístico", uv: 4, prereq: ["sHDSV-1"], domain: "Turismo" },
            { id: "sING1-7", name: "Inglés I", uv: 4, prereq: ["Bachillerato"], domain: "Idiomas" },
            { id: "vEYLT-10", name: "Ética y Legislación Turística", uv: 4, prereq: ["pTETU-2"], domain: "Legal" },
            { id: "sEOAV-11", name: "Estructura y Op. de Agencias de Viaje", uv: 4, prereq: ["pINAN-1"], domain: "Turismo" }
        ],
        "3": [
            { id: "sECTU-12", name: "Ecoturismo", uv: 4, prereq: ["pGETU-7"], domain: "Eco" },
            { id: "sPRYE-13", name: "Protocolo y Etiqueta", uv: 5, prereq: ["sSYAC-3"], domain: "Gerencia" },
            { id: "sING2-12", name: "Inglés II", uv: 4, prereq: ["sING1-7"], domain: "Idiomas" },
            { id: "sGAST-15", name: "Gastronomía", uv: 5, prereq: ["sPATU-8"], domain: "Gastronomia" },
            { id: "vCOTT-16", name: "Competitividad Turística Territorial", uv: 4, prereq: ["sEOAV-11"], domain: "Turismo" }
        ],
        "4": [
            { id: "pADEF-17", name: "Administración de Empresas Familiares", uv: 4, prereq: ["sEOAV-11"], domain: "Gerencia" },
            { id: "sOREV-18", name: "Organización de Eventos", uv: 5, prereq: ["sPRYE-13"], domain: "Gerencia" },
            { id: "sMKTU-19", name: "Marketing Turístico", uv: 3, prereq: ["sECTU-12"], domain: "Mercadeo" },
            { id: "sHOTE-20", name: "Hotelería", uv: 4, prereq: ["sGAST-15"], domain: "Hoteleria" },
            { id: "pINTU-21", name: "Intermediación Turística", uv: 5, prereq: ["vCOTT-16"], domain: "Turismo" }
        ],
        "5": [
            { id: "sGCIA-22", name: "Gestión de Calidad e Inocuidad", uv: 5, prereq: ["sGAST-15"], domain: "Gastronomia" },
            { id: "sMATE-5", name: "Matemática", uv: 4, prereq: ["Bachillerato"], domain: "Numeros" },
            { id: "sINGT-24", name: "Inglés Técnico para Turismo", uv: 4, prereq: ["sING2-12"], domain: "Idiomas" },
            { id: "vLFG1-2", name: "Liderazgo y Funciones Gerenciales I", uv: 3, prereq: ["pADEF-17"], domain: "Gerencia" }
        ],
        "6": [
            { id: "sASHR-26", name: "Admin. de Servicios Hoteleros", uv: 4, prereq: ["sGCIA-22"], domain: "Hoteleria" },
            { id: "sESTD-17", name: "Estadística", uv: 4, prereq: ["sMATE-5"], domain: "Numeros" },
            { id: "sGTHU-29", name: "Gestión del Talento Humano", uv: 4, prereq: ["vLFG1-2"], domain: "Gerencia" },
            { id: "sLFG2-8", name: "Liderazgo y Funciones Gerenciales II", uv: 4, prereq: ["vLFG1-2"], domain: "Gerencia" }
        ],
        "7": [
            { id: "sGALB-30", name: "Gerencia de Alimentos y Bebidas", uv: 4, prereq: ["sASHR-26"], domain: "Gastronomia" },
            { id: "sPRGE-4", name: "Principios Generales de Economía", uv: 4, prereq: ["sLFG2-8"], domain: "Economia" },
            { id: "vLEAE-13", name: "Legislación Aplicada a la Empresa", uv: 4, prereq: ["vEYLT-10"], domain: "Legal" },
            { id: "sCOF1-3", name: "Contabilidad Financiera", uv: 4, prereq: ["sMATE-5"], domain: "Finanzas" }
        ],
        "8": [
            { id: "vPSGE-21", name: "Psicología General", uv: 4, prereq: ["vLEAE-13"], domain: "Humanidades" },
            { id: "sMEDI-37", name: "Metodología de la Investigación", uv: 4, prereq: ["sESTD-17"], domain: "Investigacion" },
            { id: "sMAFI-11", name: "Matemática Financiera", uv: 4, prereq: ["sCOF1-3"], domain: "Finanzas" },
            { id: "sCOC1-16", name: "Contabilidad de Costo", uv: 4, prereq: ["sPRGE-4"], domain: "Finanzas" }
        ],
        "9": [
            { id: "sGTIN-38", name: "Gestión Turística Internacional", uv: 4, prereq: ["sMEDI-37"], domain: "Turismo" },
            { id: "sPEPV-23", name: "Presupuesto de la Empresa Privada", uv: 4, prereq: ["sCOC1-16"], domain: "Finanzas" },
            { id: "sTSIT-40", name: "Tecnologías y Sistemas Informáticos", uv: 4, prereq: ["sMEDI-37"], domain: "Tech" },
            { id: "sDIES-45", name: "Dirección Estratégica", uv: 5, prereq: ["sGALB-30"], domain: "Gerencia" }
        ],
        "10": [
            { id: "sPLDT-42", name: "Planeación y Desarrollo Turístico", uv: 5, prereq: ["sGTIN-38"], domain: "Turismo" },
            { id: "sEYNE-42", name: "Emprendimiento y Negocios", uv: 4, prereq: ["sPEPV-23"], domain: "Gerencia" },
            { id: "sINNE-43", name: "Inteligencia de Negocios", uv: 5, prereq: ["sTSIT-40"], domain: "Tech" },
            { id: "sRESE-45", name: "Responsabilidad Social Estratégica", uv: 4, prereq: ["sDIES-45"], domain: "Gerencia" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "Turismo": "Gestión Turística",
    "Gerencia": "Alta Gerencia",
    "Hoteleria": "Hotelería y Alojamiento",
    "Gastronomia": "Gastronomía y A&B",
    "Idiomas": "Idiomas",
    "Eco": "Ecoturismo",
    "Tech": "Tecnología Aplicada",
    "Humanidades": "Humanidades",
    "Legal": "Marco Legal",
    "Finanzas": "Finanzas y Costos",
    "Economia": "Economía",
    "Numeros": "Ciencias Numéricas",
    "Mercadeo": "Marketing",
    "Investigacion": "Investigación"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "Turismo": "plane",            // Avión
    "Gerencia": "briefcase",       // Maletín
    "Hoteleria": "hotel",          // Hotel (o Bed)
    "Gastronomia": "utensils",     // Cubiertos
    "Idiomas": "languages",        // Idiomas
    "Eco": "leaf",                 // Hoja
    "Tech": "laptop-2",            // Laptop
    "Humanidades": "book-open",    // Libro
    "Legal": "scale",              // Balanza
    "Finanzas": "coins",           // Monedas
    "Economia": "trending-up",     // Tendencia
    "Numeros": "calculator",       // Calculadora
    "Mercadeo": "megaphone",       // Megáfono
    "Investigacion": "search"      // Lupa
};