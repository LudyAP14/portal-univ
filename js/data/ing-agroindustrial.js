/* ==========================================================================
   DATA: INGENIERÍA EN INNOVACIÓN AGROINDUSTRIAL (PLAN 2024)
   ========================================================================== */
window.careerData = {
    name: "Ingeniería en Innovación Agroindustrial",
    code: "IIA-2024",
    totalUV: 168, 
    curriculum: {
        "1": [
            { id: "sMATE-5", name: "Matemática", uv: 4, prereq: ["Bachillerato"], domain: "Numeros" },
            { id: "pQG-06", name: "Química General", uv: 4, prereq: ["Bachillerato"], domain: "Quimica" },
            { id: "pBG-04", name: "Biología General", uv: 3, prereq: ["Bachillerato"], domain: "Biologia" },
            { id: "vING-04", name: "Inglés", uv: 4, prereq: ["Bachillerato"], domain: "Idiomas" },
            { id: "pHTIC-05", name: "Herramientas TIC", uv: 3, prereq: ["Bachillerato"], domain: "Tech" }
        ],
        "2": [
            { id: "pFIS-06", name: "Física", uv: 4, prereq: ["sMATE-5"], domain: "Ciencias" },
            { id: "pMYPI-10", name: "Microbiología y Parasitología", uv: 4, prereq: ["pBG-04"], domain: "Biologia" },
            { id: "sBOT-08", name: "Botánica General", uv: 4, prereq: ["Bachillerato"], domain: "Biologia" },
            { id: "vSOCI-6", name: "Sociología", uv: 4, prereq: ["Bachillerato"], domain: "Social" }
        ],
        "3": [
            { id: "sCCO-10", name: "Contabilidad de Costos", uv: 4, prereq: ["sMATE-5"], domain: "Gerencia" },
            { id: "pBQ-07", name: "Bioquímica", uv: 4, prereq: ["pQG-06"], domain: "Quimica" },
            { id: "sFVE-12", name: "Fisiología Vegetal", uv: 4, prereq: ["sBOT-08"], domain: "Biologia" },
            { id: "pPVE-13", name: "Producción Vegetal", uv: 4, prereq: ["sBOT-08"], domain: "Procesos" },
            { id: "pBPM-14", name: "Buenas Prácticas de Manufactura", uv: 4, prereq: ["pMYPI-10"], domain: "Calidad" }
        ],
        "4": [
            { id: "pAEA-15", name: "Admin. de Empresas Agroindustriales", uv: 4, prereq: ["sCCO-10"], domain: "Gerencia" },
            { id: "sMA-05", name: "Microbiología de Alimentos", uv: 4, prereq: ["pMYPI-10"], domain: "Alimentos" },
            { id: "pBIT-17", name: "Biotecnología", uv: 4, prereq: ["pBQ-07"], domain: "Tech" },
            { id: "pPAN-18", name: "Producción Animal", uv: 4, prereq: ["pPVE-13"], domain: "Procesos" },
            { id: "sHSI-19", name: "Higiene y Seguridad Industrial", uv: 4, prereq: ["pBPM-14"], domain: "Calidad" }
        ],
        "5": [
            { id: "sEMP-20", name: "Emprendimiento y Negocios", uv: 4, prereq: ["pAEA-15"], domain: "Gerencia" },
            { id: "pQA-11", name: "Química de Alimentos", uv: 4, prereq: ["sMA-05"], domain: "Alimentos" },
            { id: "sTCA-22", name: "Tecnología para la Conservación Alimentaria", uv: 4, prereq: ["sMA-05"], domain: "Alimentos" },
            { id: "pTFH-23", name: "Tecnología Alimentaria de Frutas y Hortalizas", uv: 4, prereq: ["sFVE-12"], domain: "Procesos" },
            { id: "vFDP-3", name: "Fundamentos de Programación", uv: 4, prereq: ["pHTIC-05"], domain: "Tech" }
        ],
        "6": [
            { id: "pEST1-21", name: "Estadística", uv: 4, prereq: ["sMATE-5"], domain: "Numeros" },
            { id: "sEVS-26", name: "Evaluación Sensorial", uv: 4, prereq: ["pTFH-23"], domain: "Calidad" },
            { id: "pPDC-27", name: "Procesamiento de Cereales", uv: 4, prereq: ["pPVE-13"], domain: "Procesos" },
            { id: "pACU-28", name: "Acuicultura", uv: 4, prereq: ["pPAN-18"], domain: "Procesos" },
            { id: "pFEE-24", name: "Fundamentos de Electricidad y Electrónica", uv: 4, prereq: ["vFDP-3"], domain: "Ingenieria" }
        ],
        "7": [
            { id: "vMTI-30", name: "Métodos y Técnicas de Investigación", uv: 4, prereq: ["pHTIC-05"], domain: "Investigacion" },
            { id: "pNHU-31", name: "Nutrición Humana", uv: 4, prereq: ["sEVS-26"], domain: "Alimentos" },
            { id: "pPCC-32", name: "Procesamiento de Café, Cacao y Caña", uv: 4, prereq: ["pPVE-13"], domain: "Procesos" },
            { id: "pANA-33", name: "Agroindustria No Alimentaria", uv: 4, prereq: ["sEMP-20"], domain: "Procesos" },
            { id: "pSD-133", name: "Sistemas Digitales", uv: 4, prereq: ["pFEE-24"], domain: "Ingenieria" }
        ],
        "8": [
            { id: "sMAG-35", name: "Marketing Agroindustrial", uv: 4, prereq: ["vMTI-30"], domain: "Gerencia" },
            { id: "pGCC-36", name: "Gestión y Control de Calidad Agroalimentaria", uv: 4, prereq: ["sMA-05"], domain: "Calidad" },
            { id: "pPDV-37", name: "Procesamiento de Aves", uv: 4, prereq: ["pPAN-18"], domain: "Procesos" },
            { id: "vLGI-38", name: "Logística y Gestión de Inventario", uv: 4, prereq: ["pAEA-15"], domain: "Gerencia" }
        ],
        "9": [
            { id: "pDNP-39", name: "Diseño de Nuevos Productos", uv: 4, prereq: ["sMAG-35"], domain: "Innovacion" },
            { id: "sGTHU-29", name: "Gestión del Talento Humano", uv: 4, prereq: ["pAEA-15"], domain: "Gerencia" },
            { id: "pIPC-41", name: "Industrialización de Proc. Cárnicos", uv: 4, prereq: ["sTCA-22"], domain: "Procesos" },
            { id: "pEIA-42", name: "Evaluación del Impacto Ambiental", uv: 4, prereq: ["pGCC-36"], domain: "Ambiente" }
        ],
        "10": [
            { id: "sFEP-43", name: "Formulación y Evaluación de Proyectos", uv: 4, prereq: ["pDNP-39"], domain: "Gerencia" },
            { id: "vCOI-44", name: "Comercio Internacional", uv: 4, prereq: ["vMTI-30"], domain: "Gerencia" },
            { id: "pPLD-45", name: "Procesamiento de Lácteos y Derivados", uv: 4, prereq: ["pGCC-36"], domain: "Procesos" },
            { id: "pUDP-46", name: "Ubicación y Diseño de Planta Agroindustrial", uv: 4, prereq: ["pEIA-42"], domain: "Ingenieria" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "Procesos": "Procesos Industriales",
    "Alimentos": "Ciencia de Alimentos",
    "Calidad": "Calidad e Inocuidad",
    "Gerencia": "Gestión y Negocios",
    "Ingenieria": "Ingeniería y Plantas",
    "Tech": "Tecnología e Innovación",
    "Biologia": "Ciencias Biológicas",
    "Quimica": "Química y Bioquímica",
    "Numeros": "Matemáticas",
    "Ciencias": "Física y Ciencias",
    "Ambiente": "Medio Ambiente",
    "Social": "Humanidades",
    "Idiomas": "Idiomas",
    "Investigacion": "Investigación",
    "Innovacion": "R&D Innovación"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "Procesos": "factory",         // Fábrica
    "Alimentos": "utensils",       // Cubiertos/Alimentos
    "Calidad": "clipboard-check",  // Checklist
    "Gerencia": "briefcase",       // Maletín
    "Ingenieria": "settings",      // Engranaje
    "Tech": "cpu",                 // Chip/Tech
    "Biologia": "sprout",          // Brote/Planta
    "Quimica": "flask-conical",    // Matraz
    "Numeros": "calculator",       // Calculadora
    "Ciencias": "atom",            // Átomo
    "Ambiente": "leaf",            // Hoja
    "Social": "users",             // Usuarios
    "Idiomas": "languages",        // Idiomas
    "Investigacion": "search",     // Lupa
    "Innovacion": "lightbulb"      // Foco
};