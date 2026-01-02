/* ==========================================================================
   DATA: LICENCIATURA EN MERCADEO ESTRATÉGICO (PLAN 2023)
   ========================================================================== */
window.careerData = {
    name: "Licenciatura en Mercadeo Estratégico",
    code: "MKT-2023",
    totalUV: 168, // Estimado basado en conteo
    curriculum: {
        "1": [
            { id: "pINAN-1", name: "Informática aplicada a los negocios", uv: 4, prereq: ["Bachillerato"], domain: "Tech" },
            { id: "vLFG1-2", name: "Liderazgo y funciones gerenciales I", uv: 3, prereq: ["Bachillerato"], domain: "Gerencia" },
            { id: "vFIEE-10", name: "Filosofía y ética empresarial", uv: 4, prereq: ["Bachillerato"], domain: "Humanidades" },
            { id: "sMATE-5", name: "Matemática", uv: 4, prereq: ["Bachillerato"], domain: "Numeros" },
            { id: "sSYAC-3", name: "Servicio y atención al cliente", uv: 4, prereq: ["Bachillerato"], domain: "Mercadeo" },
            { id: "vSOCI-6", name: "Sociología", uv: 3, prereq: ["Bachillerato"], domain: "Humanidades" }
        ],
        "2": [
            { id: "vMER1-38", name: "Mercadotecnia I", uv: 4, prereq: ["vLFG1-2"], domain: "Mercadeo" },
            { id: "sING1-7", name: "Inglés I", uv: 4, prereq: ["Bachillerato"], domain: "Idiomas" },
            { id: "sPRYE-13", name: "Protocolo y etiqueta", uv: 5, prereq: ["sSYAC-3"], domain: "Gerencia" },
            { id: "sESTD-17", name: "Estadística", uv: 4, prereq: ["sMATE-5"], domain: "Numeros" },
            { id: "pDIDI-11", name: "Diseño Digital", uv: 4, prereq: ["pINAN-1"], domain: "Digital" }
        ],
        "3": [
            { id: "sINME-12", name: "Investigación de mercados", uv: 4, prereq: ["vMER1-38"], domain: "Investigacion" },
            { id: "sGDCV-13", name: "Gerencia de compras y ventas", uv: 5, prereq: ["vMER1-38"], domain: "Gerencia" },
            { id: "vRRPP1-14", name: "Relaciones públicas", uv: 4, prereq: ["sPRYE-13"], domain: "Mercadeo" },
            { id: "sCOF1-3", name: "Contabilidad financiera", uv: 4, prereq: ["sMATE-5"], domain: "Finanzas" },
            { id: "sMKDI-16", name: "Marketing Digital", uv: 5, prereq: ["pDIDI-11"], domain: "Digital" }
        ],
        "4": [
            { id: "pESCC-17", name: "Estudio del comportamiento del consumidor", uv: 4, prereq: ["sINME-12"], domain: "Investigacion" },
            { id: "sLOYD-18", name: "Logística y distribución", uv: 4, prereq: ["sMKDI-16"], domain: "Gerencia" },
            { id: "sINDP-19", name: "Innovación y desarrollo de productos", uv: 5, prereq: ["sMKDI-16"], domain: "Innovacion" },
            { id: "sEYNE-42", name: "Emprendimiento y negocios", uv: 4, prereq: ["sGDCV-13"], domain: "Gerencia" },
            { id: "vPUBLI-21", name: "Publicidad", uv: 4, prereq: ["sINME-12"], domain: "Mercadeo" }
        ],
        "5": [
            { id: "sMER2-22", name: "Mercadotecnia II", uv: 4, prereq: ["vMER1-38"], domain: "Mercadeo" },
            { id: "sLFG2-8", name: "Liderazgo y funciones gerenciales II", uv: 4, prereq: ["vLFG1-2"], domain: "Gerencia" },
            { id: "sPRGE-4", name: "Principios gerenciales de economía", uv: 4, prereq: ["sESTD-17"], domain: "Finanzas" },
            { id: "sESAN-22", name: "Estadística aplicada a los negocios", uv: 4, prereq: ["sESTD-17"], domain: "Numeros" },
            { id: "vPSGE-21", name: "Psicología general", uv: 4, prereq: ["vFIEE-10"], domain: "Humanidades" }
        ],
        "6": [
            { id: "pNEAC-27", name: "Neurociencias aplicadas al consumo", uv: 5, prereq: ["sMER2-22"], domain: "Investigacion" },
            { id: "sING2-12", name: "Inglés II", uv: 4, prereq: ["sING1-7"], domain: "Idiomas" },
            { id: "pADEF-16", name: "Administración de empresas familiares", uv: 4, prereq: ["sPRGE-4"], domain: "Gerencia" },
            { id: "sMAFI-11", name: "Matemática financiera", uv: 4, prereq: ["sCOF1-3"], domain: "Finanzas" }
        ],
        "7": [
            { id: "sSMMK-31", name: "Social media marketing", uv: 5, prereq: ["pNEAC-27"], domain: "Digital" },
            { id: "sMKSE-32", name: "Marketing de servicios", uv: 4, prereq: ["sMER2-22"], domain: "Mercadeo" },
            { id: "sMICR-24", name: "Microeconomía", uv: 4, prereq: ["sPRGE-4"], domain: "Finanzas" },
            { id: "vLEAE-13", name: "Legislación aplicada a la empresa", uv: 4, prereq: ["pADEF-16"], domain: "Legal" }
        ],
        "8": [
            { id: "vMYCI-35", name: "Mercadeo y comercio internacional", uv: 4, prereq: ["sMKSE-32"], domain: "Mercadeo" },
            { id: "sADF1-26", name: "Administración financiera", uv: 4, prereq: ["sMICR-24"], domain: "Finanzas" },
            { id: "sGETH-29", name: "Gestión del talento humano", uv: 4, prereq: ["sMKSE-32"], domain: "Gerencia" },
            { id: "sMEDI-37", name: "Metodología de la investigación", uv: 4, prereq: ["sESAN-22"], domain: "Investigacion" }
        ],
        "9": [
            { id: "sRESE-45", name: "Responsabilidad social estratégica", uv: 4, prereq: ["sGETH-29"], domain: "Gerencia" },
            { id: "sDIES-45", name: "Dirección estratégica", uv: 5, prereq: ["vMYCI-35"], domain: "Estrategia" },
            { id: "sGEDP-41", name: "Gestión de precios", uv: 4, prereq: ["sADF1-26"], domain: "Finanzas" },
            { id: "vGEMAR-42", name: "Gerencia de marca", uv: 4, prereq: ["vMYCI-35"], domain: "Mercadeo" }
        ],
        "10": [
            { id: "sINNE-43", name: "Inteligencia de negocios", uv: 5, prereq: ["sDIES-45"], domain: "Estrategia" },
            { id: "vMKES-44", name: "Marketing estratégico", uv: 4, prereq: ["sDIES-45"], domain: "Estrategia" },
            { id: "pCOEM-45", name: "Consultoría empresarial", uv: 4, prereq: ["sGEDP-41"], domain: "Gerencia" },
            { id: "sMKNL-46", name: "Marketing no lucrativo", uv: 4, prereq: ["vGEMAR-42"], domain: "Mercadeo" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "Mercadeo": "Marketing Core",
    "Digital": "Mundo Digital",
    "Gerencia": "Gerencia y Liderazgo",
    "Finanzas": "Finanzas y Economía",
    "Estrategia": "Alta Estrategia",
    "Investigacion": "Investigación y Datos",
    "Innovacion": "Innovación",
    "Numeros": "Ciencias Numéricas",
    "Humanidades": "Ciencias Sociales",
    "Idiomas": "Idiomas",
    "Legal": "Marco Legal",
    "Tech": "Tecnología"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "Mercadeo": "megaphone",           // Megáfono
    "Digital": "smartphone",           // Celular/Dispositivo
    "Gerencia": "briefcase",           // Maletín
    "Finanzas": "coins",               // Monedas
    "Estrategia": "chess-knight",      // Caballo de ajedrez (Estrategia)
    "Investigacion": "search-check",   // Lupa
    "Innovacion": "lightbulb",         // Bombilla
    "Numeros": "calculator",           // Calculadora
    "Humanidades": "users",            // Gente
    "Idiomas": "languages",            // Idiomas
    "Legal": "scale",                  // Balanza
    "Tech": "laptop-2"                 // Laptop
};