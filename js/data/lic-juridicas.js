/* ==========================================================================
   DATA: LICENCIATURA EN CIENCIAS JURÍDICAS (PLAN 2023)
   ========================================================================== */
window.careerData = {
    name: "Licenciatura en Ciencias Jurídicas",
    code: "JUR-2023",
    totalUV: 168, 
    curriculum: {
        "1": [
            { id: "pED1-1", name: "Introducción al Estudio del Derecho I", uv: 4, prereq: ["Bachillerato"], domain: "General" },
            { id: "vSOJ-2", name: "Sociología Jurídica", uv: 4, prereq: ["Bachillerato"], domain: "Social" },
            { id: "pINF-3", name: "Informática", uv: 4, prereq: ["Bachillerato"], domain: "Tech" },
            { id: "vFDD-4", name: "Filosofía del Derecho", uv: 4, prereq: ["Bachillerato"], domain: "General" },
            { id: "vTDE-5", name: "Teoría del Estado", uv: 4, prereq: ["Bachillerato"], domain: "General" }
        ],
        "2": [
            { id: "sED2-6", name: "Introducción al Estudio del Derecho II", uv: 4, prereq: ["pED1-1"], domain: "General" },
            { id: "pIDP-7", name: "Introducción al Derecho Procesal", uv: 4, prereq: ["pED1-1"], domain: "Procesal" },
            { id: "pMIN-8", name: "Metodología de la Investigación", uv: 4, prereq: ["Bachillerato"], domain: "Investigación" },
            { id: "sDCO-9", name: "Derecho Constitucional", uv: 4, prereq: ["vTDE-5"], domain: "Publico" },
            { id: "vEJU-10", name: "Ética Jurídica", uv: 4, prereq: ["vFDD-4"], domain: "General" }
        ],
        "3": [
            { id: "vDDF-11", name: "Derecho de Familia", uv: 4, prereq: ["sED2-6"], domain: "Civil" },
            { id: "pDPC-12", name: "Derecho Procesal Constitucional", uv: 4, prereq: ["pIDP-7", "sDCO-9"], domain: "Procesal" },
            { id: "sDC1-13", name: "Derecho Civil I", uv: 4, prereq: ["sED2-6"], domain: "Civil" },
            { id: "sRAJ-14", name: "Redacción y Argumentación Jurídica", uv: 4, prereq: ["Bachillerato"], domain: "Practica" },
            { id: "vENG-15", name: "English", uv: 4, prereq: ["Bachillerato"], domain: "Idiomas" }
        ],
        "4": [
            { id: "sDPF-16", name: "Derecho Procesal de Familia", uv: 4, prereq: ["vDDF-11"], domain: "Procesal" },
            { id: "sDM1-17", name: "Derecho Mercantil I", uv: 4, prereq: ["sDC1-13"], domain: "Mercantil" },
            { id: "sDC2-18", name: "Derecho Civil II", uv: 4, prereq: ["sDC1-13"], domain: "Civil" },
            { id: "sDL1-19", name: "Derecho Laboral I", uv: 4, prereq: ["sDCO-9"], domain: "Laboral" },
            { id: "sDP1-20", name: "Derecho Penal I", uv: 4, prereq: ["sDCO-9"], domain: "Penal" }
        ],
        "5": [
            { id: "vDHU-21", name: "Derechos Humanos", uv: 4, prereq: ["sDCO-9"], domain: "Publico" },
            { id: "sDM2-22", name: "Derecho Mercantil II", uv: 4, prereq: ["sDM1-17"], domain: "Mercantil" },
            { id: "sDC3-23", name: "Derecho Civil III", uv: 4, prereq: ["sDC2-18"], domain: "Civil" },
            { id: "sDL2-24", name: "Derecho Laboral II", uv: 4, prereq: ["sDL1-19"], domain: "Laboral" },
            { id: "sDP2-25", name: "Derecho Penal II", uv: 4, prereq: ["sDP1-20"], domain: "Penal" }
        ],
        "6": [
            { id: "sDA1-26", name: "Derecho Administrativo I", uv: 4, prereq: ["sDL2-24"], domain: "Admin" },
            { id: "sDM3-27", name: "Derecho Mercantil III", uv: 4, prereq: ["sDM2-22"], domain: "Mercantil" },
            { id: "sDC4-28", name: "Derecho Civil IV", uv: 4, prereq: ["sDC3-23"], domain: "Civil" },
            { id: "sDPL-29", name: "Derecho Procesal Laboral", uv: 4, prereq: ["sDL2-24"], domain: "Procesal" },
            { id: "sPP1-30", name: "Derecho Procesal Penal I", uv: 4, prereq: ["sDP2-25"], domain: "Procesal" }
        ],
        "7": [
            { id: "sDA2-31", name: "Derecho Administrativo II", uv: 4, prereq: ["sDA1-26"], domain: "Admin" },
            { id: "sPCM1-32", name: "Derecho Procesal Civil y Mercantil I", uv: 4, prereq: ["sDC4-28"], domain: "Procesal" },
            { id: "vDAM-33", name: "Derecho Ambiental", uv: 4, prereq: ["sDA1-26"], domain: "Publico" },
            { id: "sPP2-34", name: "Derecho Procesal Penal II", uv: 4, prereq: ["sPP1-30"], domain: "Procesal" }
        ],
        "8": [
            { id: "sDA2-35", name: "Derecho Procesal Administrativo", uv: 4, prereq: ["sDA2-31"], domain: "Procesal" },
            { id: "sPCM2-36", name: "Derecho Procesal Civil y Mercantil II", uv: 4, prereq: ["sPCM1-32"], domain: "Procesal" },
            { id: "vDIP-37", name: "Derecho Internacional Público", uv: 4, prereq: ["vDHU-21"], domain: "Internacional" },
            { id: "vFPU-38", name: "Finanzas Públicas", uv: 4, prereq: ["sDA2-31"], domain: "Admin" },
            { id: "sDPJ-39", name: "Derecho Penal Juvenil", uv: 4, prereq: ["sPP2-34"], domain: "Penal" }
        ],
        "9": [
            { id: "vDPE-40", name: "Derecho Penitenciario", uv: 4, prereq: ["sPP2-34"], domain: "Penal" },
            { id: "sDNO-41", name: "Derecho Notarial", uv: 4, prereq: ["sDC4-28"], domain: "Notarial" },
            { id: "vDIP-42", name: "Derecho Internacional Privado", uv: 4, prereq: ["vDIP-37"], domain: "Internacional" },
            { id: "sCMF-43", name: "Criminología y Medicina Forense", uv: 4, prereq: ["sPP2-34"], domain: "Penal" }
        ],
        "10": [
            { id: "vDBU-44", name: "Derecho Bursátil", uv: 4, prereq: ["sDM3-27"], domain: "Mercantil" },
            { id: "vDRE-45", name: "Derecho Registral", uv: 4, prereq: ["sDNO-41"], domain: "Notarial" },
            { id: "sLTO-46", name: "Litigación Oral", uv: 5, prereq: ["sPP2-34"], domain: "Practica" },
            { id: "sMSC-47", name: "Métodos Alternos de Solución de Conflictos", uv: 4, prereq: ["sPCM1-32"], domain: "Practica" }
        ]
    }
};

// NOMBRES BONITOS PARA LA BARRA LATERAL
window.domainTranslation = {
    "General": "Fundamentos Jurídicos",
    "Social": "Ciencias Sociales",
    "Tech": "Tecnología Aplicada",
    "Procesal": "Derecho Procesal",
    "Investigación": "Investigación Jurídica",
    "Publico": "Derecho Público",
    "Civil": "Civil y Familia",
    "Practica": "Práctica Forense",
    "Idiomas": "Idiomas",
    "Mercantil": "Derecho Mercantil",
    "Laboral": "Derecho Laboral",
    "Penal": "Ciencias Penales",
    "Admin": "Derecho Administrativo",
    "Internacional": "Derecho Internacional",
    "Notarial": "Notarial y Registral"
};

// ICONOS ESPECÍFICOS PARA CADA ÁREA (Lucide Icons)
window.domainIcons = {
    "General": "scroll-text",       // Pergamino para fundamentos
    "Social": "users-round",        // Grupo de personas
    "Tech": "cpu",                  // Chip (mantenemos el de tecnología)
    "Procesal": "gavel",            // Mazo de juez
    "Investigación": "search-check",// Lupa con check
    "Publico": "landmark",          // Edificio de gobierno/corte
    "Civil": "heart-handshake",     // Apretón de manos/Acuerdo
    "Practica": "briefcase-business",// Maletín de abogado
    "Idiomas": "languages",         // Icono de idiomas
    "Mercantil": "coins",           // Monedas/Negocios
    "Laboral": "hard-hat",          // Casco de trabajo
    "Penal": "shield-alert",        // Escudo de alerta (representa defensa/crimen)
    "Admin": "building-2",          // Edificio de oficinas
    "Internacional": "globe-2",     // Globo terráqueo
    "Notarial": "stamp"             // Sello de notario
};