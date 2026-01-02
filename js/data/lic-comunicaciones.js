/* ==========================================================================
   DATA: LICENCIATURA EN COMUNICACIONES (PLAN 2023)
   ========================================================================== */
window.careerData = {
    name: "Licenciatura en Comunicaciones",
    code: "LCO-2023",
    totalUV: 168, 
    curriculum: {
        "1": [
            { id: "pIAP-1", name: "Informática Aplicada", uv: 4, prereq: ["Bachillerato"], domain: "Tech" },
            { id: "vTCO-2", name: "Teoría de la Comunicación", uv: 4, prereq: ["Bachillerato"], domain: "Teoria" },
            { id: "pFOT-3", name: "Fotografía", uv: 4, prereq: ["Bachillerato"], domain: "Media" },
            { id: "vENG-4", name: "English", uv: 4, prereq: ["Bachillerato"], domain: "Idiomas" },
            { id: "vSGE-5", name: "Sociología General", uv: 4, prereq: ["Bachillerato"], domain: "Social" }
        ],
        "2": [
            { id: "pIAC-6", name: "Informática Aplicada a la Comunicación", uv: 4, prereq: ["pIAP-1"], domain: "Tech" },
            { id: "vSEC-7", name: "Semiótica de la Comunicación", uv: 4, prereq: ["vTCO-2"], domain: "Teoria" },
            { id: "pRMC-8", name: "Redacción para Medios de Comunicación", uv: 4, prereq: ["Bachillerato"], domain: "Periodismo" },
            { id: "vEFM-9", name: "English for Media", uv: 4, prereq: ["vENG-4"], domain: "Idiomas" },
            { id: "vPGE-10", name: "Psicología General", uv: 4, prereq: ["Bachillerato"], domain: "Social" }
        ],
        "3": [
            { id: "sDMU-11", name: "Diseño Multimedia", uv: 4, prereq: ["pIAC-6"], domain: "Design" },
            { id: "pEVR-12", name: "Expresión Verbal", uv: 4, prereq: ["vTCO-2"], domain: "Comunicaciones" },
            { id: "sRPE-13", name: "Redacción Periodística", uv: 4, prereq: ["pRMC-8"], domain: "Periodismo" },
            { id: "vHRN-14", name: "Historia de El Salvador y Realidad Nacional", uv: 4, prereq: ["vSGE-5"], domain: "Social" },
            { id: "vPSC-15", name: "Psicología de la Comunicación", uv: 4, prereq: ["vPGE-10"], domain: "Social" }
        ],
        "4": [
            { id: "pDAW-16", name: "Diseño y Aplicaciones Web", uv: 4, prereq: ["sDMU-11"], domain: "Design" },
            { id: "pPR1-17", name: "Producción de Radio I", uv: 4, prereq: ["pEVR-12"], domain: "Radio" },
            { id: "vCOP-18", name: "Comunicación Política y Opinión Pública", uv: 4, prereq: ["vHRN-14"], domain: "Comunicaciones" },
            { id: "sEST1-19", name: "Estadística I", uv: 4, prereq: ["Bachillerato"], domain: "Numeros" },
            { id: "vFEP-20", name: "Filosofía y Ética Profesional", uv: 4, prereq: ["Bachillerato"], domain: "Humanidades" }
        ],
        "5": [
            { id: "sFPU-21", name: "Fotografía Publicitaria", uv: 4, prereq: ["pFOT-3"], domain: "Media" },
            { id: "pPR2-22", name: "Producción de Radio II", uv: 4, prereq: ["pPR1-17"], domain: "Radio" },
            { id: "sPMU-23", name: "Periodismo Multimedia", uv: 4, prereq: ["vCOP-18"], domain: "Periodismo" },
            { id: "sEST2-24", name: "Estadística II", uv: 4, prereq: ["sEST1-19"], domain: "Numeros" },
            { id: "vLAC-25", name: "Legislación Aplicada a Comunicaciones", uv: 4, prereq: ["vHRN-14"], domain: "Legal" }
        ],
        "6": [
            { id: "vPUB1-26", name: "Publicidad I", uv: 4, prereq: ["sFPU-21"], domain: "Publicidad" },
            { id: "sPTV1-27", name: "Producción de Televisión I", uv: 4, prereq: ["pPR2-22"], domain: "TV" },
            { id: "pOEV-28", name: "Organización de Eventos", uv: 4, prereq: ["pEVR-12"], domain: "RRPP" },
            { id: "vMDI-29", name: "Metodología de la Investigación", uv: 4, prereq: ["sEST2-24"], domain: "Investigacion" }
        ],
        "7": [
            { id: "vPUB2-30", name: "Publicidad II", uv: 4, prereq: ["vPUB1-26"], domain: "Publicidad" },
            { id: "sPTV2-31", name: "Producción de Televisión II", uv: 4, prereq: ["sPTV1-27"], domain: "TV" },
            { id: "vRP1-32", name: "Relaciones Públicas I", uv: 4, prereq: ["pOEV-28"], domain: "RRPP" },
            { id: "sINM-33", name: "Investigación de Mercado", uv: 4, prereq: ["vMDI-29"], domain: "Investigacion" }
        ],
        "8": [
            { id: "vTGE-34", name: "Teoría Gerencial", uv: 4, prereq: ["vLAC-25"], domain: "Gerencia" },
            { id: "sPCI-35", name: "Producción Cinematográfica", uv: 4, prereq: ["sPTV2-31"], domain: "Cinema" },
            { id: "vRP2-36", name: "Relaciones Públicas II", uv: 4, prereq: ["vRP1-32"], domain: "RRPP" },
            { id: "sMKD1-37", name: "Marketing Digital I", uv: 4, prereq: ["sINM-33"], domain: "Digital" }
        ],
        "9": [
            { id: "vCRE-38", name: "Creación de Empresas", uv: 4, prereq: ["vTGE-34"], domain: "Gerencia" },
            { id: "vCCO-39", name: "Comunicación Corporativa", uv: 4, prereq: ["vRP2-36"], domain: "Comunicaciones" },
            { id: "sMKD2-40", name: "Marketing Digital II", uv: 4, prereq: ["sMKD1-37"], domain: "Digital" },
            { id: "pPMC-41", name: "Práctica de Medios de Comunicación", uv: 5, prereq: ["sPMU-23", "sPTV2-31"], domain: "Practica" }
        ],
        "10": [
            { id: "vDOR-42", name: "Desarrollo Organizacional", uv: 4, prereq: ["vCRE-38"], domain: "Gerencia" },
            { id: "sFEVP-43", name: "Formulación y Evaluación de Proyectos", uv: 4, prereq: ["vCRE-38"], domain: "Gerencia" },
            { id: "pPMRP-44", name: "Práctica en Marketing y Relaciones Públicas", uv: 5, prereq: ["vRP2-36", "sMKD2-40"], domain: "Practica" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "Comunicaciones": "Comunicación",
    "Teoria": "Teoría y Fundamentos",
    "Media": "Medios Visuales",
    "Periodismo": "Periodismo",
    "Radio": "Producción Radial",
    "TV": "Producción TV",
    "Cinema": "Cine y Video",
    "Design": "Diseño y Web",
    "Publicidad": "Publicidad",
    "RRPP": "Relaciones Públicas",
    "Digital": "Marketing Digital",
    "Tech": "Tecnología",
    "Idiomas": "Idiomas",
    "Social": "Ciencias Sociales",
    "Humanidades": "Humanidades",
    "Numeros": "Estadística",
    "Legal": "Marco Legal",
    "Investigacion": "Investigación",
    "Gerencia": "Gestión y Proyectos",
    "Practica": "Prácticas Profesionales"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "Comunicaciones": "message-circle",
    "Teoria": "book",
    "Media": "camera",
    "Periodismo": "newspaper",
    "Radio": "mic",
    "TV": "tv",
    "Cinema": "clapperboard",
    "Design": "palette",
    "Publicidad": "megaphone",
    "RRPP": "users",
    "Digital": "share-2",
    "Tech": "laptop",
    "Idiomas": "languages",
    "Social": "globe",
    "Humanidades": "user",
    "Numeros": "bar-chart",
    "Legal": "scale",
    "Investigacion": "search",
    "Gerencia": "briefcase",
    "Practica": "star"
};