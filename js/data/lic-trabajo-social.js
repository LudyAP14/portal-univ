/* ==========================================================================
   DATA: LICENCIATURA EN TRABAJO SOCIAL (PLAN 2023)
   ========================================================================== */
window.careerData = {
    name: "Licenciatura en Trabajo Social",
    code: "LTS-2023",
    totalUV: 168, // Estimado basado en la carga académica
    curriculum: {
        "1": [
            { id: "pEVR-1", name: "Expresión Verbal", uv: 4, prereq: ["Bachillerato"], domain: "Comunicacion" },
            { id: "vSGE-5", name: "Sociología General", uv: 4, prereq: ["Bachillerato"], domain: "Social" },
            { id: "pITS-3", name: "Introducción al Trabajo Social", uv: 4, prereq: ["Bachillerato"], domain: "TrabajoSocial" },
            { id: "pOFIA-4", name: "Ofimática Aplicada", uv: 4, prereq: ["Bachillerato"], domain: "Tech" },
            { id: "vING-5", name: "Inglés", uv: 4, prereq: ["Bachillerato"], domain: "Idiomas" }
        ],
        "2": [
            { id: "vAG-6", name: "Antropología General", uv: 4, prereq: ["vSGE-5"], domain: "Social" },
            { id: "vPSG-7", name: "Psicología General", uv: 4, prereq: ["Bachillerato"], domain: "Psicologia" },
            { id: "vFG-8", name: "Filosofía General", uv: 4, prereq: ["Bachillerato"], domain: "Humanidades" },
            { id: "pFTS-9", name: "Fundamentos del Trabajo Social", uv: 4, prereq: ["pITS-3"], domain: "TrabajoSocial" },
            { id: "sMAT-10", name: "Matemática", uv: 4, prereq: ["Bachillerato"], domain: "Numeros" }
        ],
        "3": [
            { id: "vDHU-11", name: "Derechos Humanos", uv: 4, prereq: ["vAG-6"], domain: "Legal" },
            { id: "vPSD-12", name: "Psicología del Desarrollo", uv: 4, prereq: ["vPSG-7"], domain: "Psicologia" },
            { id: "sEPT-13", name: "Ética Profesional del Trabajo Social", uv: 4, prereq: ["Bachillerato"], domain: "Etica" },
            { id: "vLS-14", name: "Legislación Social", uv: 4, prereq: ["vSGE-5"], domain: "Legal" },
            { id: "pTSE-15", name: "Trabajo Social en Educación", uv: 4, prereq: ["pFTS-9"], domain: "TrabajoSocial" }
        ],
        "4": [
            { id: "sTSF-16", name: "Trabajo Social con Familia", uv: 4, prereq: ["pTSE-15"], domain: "TrabajoSocial" },
            { id: "vPSP-17", name: "Psicopatología", uv: 4, prereq: ["vPSD-12"], domain: "Psicologia" },
            { id: "pMNI-18", name: "Metodología del Trabajo Social a Nivel Individual", uv: 4, prereq: ["vDHU-11"], domain: "Metodologia" },
            { id: "sRIT-19", name: "Redacción de Informes Técnicos", uv: 4, prereq: ["sEPT-13"], domain: "Tecnica" },
            { id: "pRAC-20", name: "Resolución Alterna de Conflictos", uv: 4, prereq: ["vLS-14"], domain: "Social" }
        ],
        "5": [
            { id: "sPP1-21", name: "Práctica Profesional I", uv: 6, prereq: ["pMNI-18"], domain: "Practica" },
            { id: "sPGE-22", name: "Principios Generales de Economía", uv: 4, prereq: ["sMAT-10"], domain: "Economia" },
            { id: "vPSS-23", name: "Psicología Social", uv: 4, prereq: ["vPSP-17"], domain: "Psicologia" },
            { id: "pFEEPS-24", name: "Formulación, Evaluación y Ejecución de Proyectos Sociales", uv: 4, prereq: ["sRIT-19"], domain: "Proyectos" },
            { id: "sEST-25", name: "Estadística", uv: 4, prereq: ["sMAT-10"], domain: "Numeros" }
        ],
        "6": [
            { id: "pMNG-26", name: "Metodología del Trabajo Social a Nivel Grupal", uv: 4, prereq: ["sPP1-21"], domain: "Metodologia" },
            { id: "vTSM-27", name: "Trabajo Social y Migración", uv: 4, prereq: ["pFEEPS-24"], domain: "TrabajoSocial" },
            { id: "vHSE-28", name: "Historia Social y Económica de El Salvador", uv: 4, prereq: ["sPGE-22"], domain: "Historia" },
            { id: "pTSG-29", name: "Trabajo Social y Género", uv: 4, prereq: ["vPSS-23"], domain: "TrabajoSocial" }
        ],
        "7": [
            { id: "sPP2-30", name: "Práctica Profesional II", uv: 6, prereq: ["sPP1-21", "pMNG-26"], domain: "Practica" },
            { id: "sMT1-31", name: "Métodos y Técnicas de Investigación Social I", uv: 4, prereq: ["sEST-25"], domain: "Investigacion" },
            { id: "pTSS-32", name: "Trabajo Social en Salud", uv: 4, prereq: ["sTSF-16"], domain: "Salud" },
            { id: "vPPS-33", name: "Política Pública y Social", uv: 4, prereq: ["vHSE-28"], domain: "Politica" }
        ],
        "8": [
            { id: "pMNC-34", name: "Metodología del Trabajo Social a Nivel Comunal", uv: 4, prereq: ["sPP2-30"], domain: "Metodologia" },
            { id: "vTPC-35", name: "Trabajo Social y Participación Ciudadana", uv: 4, prereq: ["vPPS-33"], domain: "TrabajoSocial" },
            { id: "sTIS-36", name: "TIC en la Intervención del Trabajo Social", uv: 4, prereq: ["pOFIA-4", "sMT1-31"], domain: "Tech" },
            { id: "sMT2-37", name: "Métodos y Técnicas de Investigación Social II", uv: 4, prereq: ["sMT1-31"], domain: "Investigacion" }
        ],
        "9": [
            { id: "sPP3-38", name: "Práctica Profesional III", uv: 6, prereq: ["pMNC-34"], domain: "Practica" },
            { id: "vDLR-39", name: "Desarrollo Local, Regional y Nacional", uv: 4, prereq: ["vTPC-35"], domain: "Desarrollo" },
            { id: "vGS-40", name: "Gerencia Social", uv: 4, prereq: ["sMT2-37"], domain: "Gerencia" },
            { id: "pETS-41", name: "Emprendimiento en Trabajo Social", uv: 4, prereq: ["sMT2-37"], domain: "Gerencia" }
        ],
        "10": [
            { id: "sPP4-42", name: "Práctica Profesional IV", uv: 6, prereq: ["sPP3-38"], domain: "Practica" },
            { id: "vSRN-43", name: "Seminario de la Realidad Nacional Social", uv: 4, prereq: ["vDLR-39"], domain: "Social" },
            { id: "vEGR-44", name: "Ecología y Gestión de Riesgo a Desastres", uv: 4, prereq: ["vGS-40"], domain: "Eco" },
            { id: "pPSF-45", name: "Peritaje Social Forense", uv: 4, prereq: ["sPP3-38"], domain: "Legal" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "TrabajoSocial": "Trabajo Social",
    "Social": "Ciencias Sociales",
    "Psicologia": "Psicología",
    "Practica": "Prácticas Profesionales",
    "Investigacion": "Investigación",
    "Metodologia": "Metodología TS",
    "Legal": "Marco Legal y DDHH",
    "Gerencia": "Gestión y Proyectos",
    "Humanidades": "Humanidades",
    "Salud": "Salud y Bienestar",
    "Tech": "Tecnología",
    "Idiomas": "Idiomas",
    "Numeros": "Matemática/Estadística",
    "Eco": "Ecología y Riesgos",
    "Politica": "Políticas Públicas",
    "Desarrollo": "Desarrollo Local",
    "Comunicacion": "Comunicación",
    "Etica": "Ética",
    "Historia": "Historia",
    "Tecnica": "Técnicas",
    "Proyectos": "Proyectos",
    "Economia": "Economía"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "TrabajoSocial": "heart-handshake", // Manos/Corazón
    "Social": "users",              // Grupo
    "Psicologia": "brain",          // Cerebro
    "Practica": "briefcase-medical",// Maletín práctico
    "Investigacion": "search",      // Lupa
    "Metodologia": "clipboard-list",// Lista
    "Legal": "scale",               // Balanza
    "Gerencia": "briefcase",        // Maletín
    "Humanidades": "book-open",     // Libro
    "Salud": "stethoscope",         // Estetoscopio
    "Tech": "laptop",               // Laptop
    "Idiomas": "languages",         // Idiomas
    "Numeros": "calculator",        // Calculadora
    "Eco": "leaf",                  // Hoja
    "Politica": "landmark",         // Edificio gob
    "Desarrollo": "map",            // Mapa
    "Comunicacion": "message-circle",
    "Etica": "shield",
    "Historia": "hourglass",
    "Tecnica": "pen-tool",
    "Proyectos": "layers",
    "Economia": "trending-up"
};