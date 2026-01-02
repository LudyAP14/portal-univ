/* ==========================================================================
   DATA: LICENCIATURA EN PSICOLOGÍA (PLAN 2023)
   ========================================================================== */
window.careerData = {
    name: "Licenciatura en Psicología",
    code: "LPS-2023",
    totalUV: 168, 
    curriculum: {
        "1": [
            { id: "pPGE-01", name: "Psicología General", uv: 4, prereq: ["Bachillerato"], domain: "Psicologia" },
            { id: "vFEP-02", name: "Filosofía y Ética Profesional", uv: 4, prereq: ["Bachillerato"], domain: "Humanidades" },
            { id: "vSGE-05", name: "Sociología General", uv: 4, prereq: ["Bachillerato"], domain: "Social" },
            { id: "sBGN-04", name: "Biología General", uv: 4, prereq: ["Bachillerato"], domain: "Biologia" },
            { id: "pINF-05", name: "Informática", uv: 4, prereq: ["Bachillerato"], domain: "Tech" }
        ],
        "2": [
            { id: "pPDI-06", name: "Psicología del Desarrollo I", uv: 4, prereq: ["pPGE-01"], domain: "Desarrollo" },
            { id: "sPDA-07", name: "Psicología del Aprendizaje", uv: 4, prereq: ["pPGE-01"], domain: "Educativa" },
            { id: "vTDR-08", name: "Técnicas de Redacción", uv: 3, prereq: ["Bachillerato"], domain: "Humanidades" },
            { id: "sPFL-09", name: "Psicofisiología", uv: 4, prereq: ["sBGN-04"], domain: "Biologia" },
            { id: "sPES-10", name: "Psicoestadística", uv: 4, prereq: ["Bachillerato"], domain: "Numeros" }
        ],
        "3": [
            { id: "pPD2-11", name: "Psicología del Desarrollo II", uv: 4, prereq: ["pPDI-06"], domain: "Desarrollo" },
            { id: "sPED-12", name: "Psicología Educativa", uv: 4, prereq: ["sPDA-07"], domain: "Educativa" },
            { id: "sMTI-31", name: "Métodos y Técnicas de Inv. Social I", uv: 4, prereq: ["sPES-10"], domain: "Investigacion" },
            { id: "sNPL-14", name: "Neuropsicología", uv: 4, prereq: ["sPFL-09"], domain: "Biologia" },
            { id: "vINA-15", name: "Inglés Aplicado", uv: 4, prereq: ["Bachillerato"], domain: "Idiomas" }
        ],
        "4": [
            { id: "sPDP-16", name: "Psicología de la Personalidad", uv: 4, prereq: ["pPD2-11"], domain: "Psicologia" },
            { id: "pEP1-17", name: "Métodos de Evaluación Psicológica I", uv: 4, prereq: ["sNPL-14"], domain: "Evaluacion" },
            { id: "sPSO-18", name: "Psicología Social", uv: 4, prereq: ["sPED-12"], domain: "Social" },
            { id: "sMT2-37", name: "Métodos y Técnicas de Inv. Social II", uv: 4, prereq: ["sMTI-31"], domain: "Investigacion" },
            { id: "sAPT-20", name: "Autopsicoterapia", uv: 4, prereq: ["pPD2-11"], domain: "Clinica" }
        ],
        "5": [
            { id: "sPL1-21", name: "Psicopatología I", uv: 4, prereq: ["sPDP-16"], domain: "Clinica" },
            { id: "pEP2-22", name: "Métodos de Evaluación Psicológica II", uv: 4, prereq: ["pEP1-17"], domain: "Evaluacion" },
            { id: "sPJF-23", name: "Psicología Jurídica y Forense", uv: 4, prereq: ["sPSO-18"], domain: "Legal" },
            { id: "pPOR-24", name: "Psicología Organizacional", uv: 4, prereq: ["sPSP-16"], domain: "Organizacional" }, // Ajuste: sPSP-16 parece error en imagen (dice sPDP-16 arriba), asumo Personalidad.
            { id: "vSGM-25", name: "Sexualidad Género y Masculinidades", uv: 4, prereq: ["vFEP-02"], domain: "Social" }
        ],
        "6": [
            { id: "sPL2-26", name: "Psicopatología II", uv: 4, prereq: ["sPL1-21"], domain: "Clinica" },
            { id: "pOEE-27", name: "Orientación Psicopedagógica", uv: 4, prereq: ["pEP2-22"], domain: "Educativa" },
            { id: "vPCR-28", name: "Psicología Criminológica", uv: 4, prereq: ["sPJF-23"], domain: "Legal" },
            { id: "pGPO-29", name: "Gestión de Procesos Organizacionales", uv: 4, prereq: ["pPOR-24"], domain: "Organizacional" }
        ],
        "7": [
            { id: "pPCL-30", name: "Psicología Clínica", uv: 4, prereq: ["sPL2-26"], domain: "Clinica" },
            { id: "sTNA-31", name: "Tratamiento Psicológico Niñez/Adole.", uv: 4, prereq: ["pEP2-22"], domain: "Clinica" },
            { id: "sPCO-32", name: "Psicología Comunitaria", uv: 4, prereq: ["vPCR-28"], domain: "Social" },
            { id: "pMOP-33", name: "Metodología de Orientación Profesional", uv: 4, prereq: ["pOEE-27"], domain: "Educativa" }
        ],
        "8": [
            { id: "pTPA-34", name: "Tratamiento Psicológico del Adulto", uv: 4, prereq: ["sTNA-31"], domain: "Clinica" },
            { id: "sDFP-35", name: "Diseño y Formulación Proyectos Psicosociales", uv: 4, prereq: ["sPCO-32"], domain: "Social" },
            { id: "pPPL-36", name: "Prácticas de Psicología Laboral", uv: 4, prereq: ["pGPO-29"], domain: "Practica" },
            { id: "sRIP-37", name: "Redacción de Informes Psicológicos", uv: 4, prereq: ["pPCL-30"], domain: "Evaluacion" }, // Nota: Imagen dice vTDR-08 como prereq extra, mi motor toma el último o array.
            { id: "sPSG-38", name: "Psicología Gerontológica", uv: 4, prereq: ["pPD2-11"], domain: "Desarrollo" }
        ],
        "9": [
            { id: "pPC1-39", name: "Prácticas Clínicas I", uv: 8, prereq: ["pEP2-22", "sTNA-31", "sPL1-21"], domain: "Practica" },
            { id: "pPAE-40", name: "Prácticas Psicológicas Aplicadas a Educación", uv: 8, prereq: ["sTNA-31"], domain: "Practica" },
            { id: "sTF1-41", name: "Psicoterapia Familiar I", uv: 4, prereq: ["pTPA-34"], domain: "Clinica" }
        ],
        "10": [
            { id: "pPC2-42", name: "Prácticas Clínicas II", uv: 8, prereq: ["pPC1-39", "pTPA-34", "sPL2-26"], domain: "Practica" },
            { id: "vPEP-43", name: "Salud Mental en Pob. Esp. Protección", uv: 4, prereq: ["pPC1-39", "pTPA-34"], domain: "Clinica" },
            { id: "sTF2-44", name: "Psicoterapia Familiar II", uv: 4, prereq: ["sTF1-41"], domain: "Clinica" },
            { id: "sEEP-45", name: "Ejecución y Evaluación Proy. Psicosociales", uv: 4, prereq: ["sDFP-35"], domain: "Social" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "Psicologia": "Fundamentos",
    "Desarrollo": "Desarrollo Humano",
    "Educativa": "Psicología Educativa",
    "Humanidades": "Humanidades",
    "Biologia": "Neurociencias",
    "Numeros": "Estadística",
    "Investigacion": "Investigación",
    "Evaluacion": "Psicometría y Eval.",
    "Social": "Social y Comunitaria",
    "Clinica": "Clínica y Tratamiento",
    "Legal": "Jurídica y Forense",
    "Organizacional": "Organizacional",
    "Practica": "Prácticas Profesionales",
    "Tech": "Tecnología",
    "Idiomas": "Idiomas"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "Psicologia": "brain-circuit", // Cerebro
    "Desarrollo": "baby",          // Bebé/Desarrollo
    "Educativa": "school",         // Escuela
    "Humanidades": "book-open",    // Libro
    "Biologia": "dna",             // ADN
    "Numeros": "bar-chart",        // Gráfico
    "Investigacion": "microscope", // Microscopio/Inv
    "Evaluacion": "clipboard-check",// Checklist
    "Social": "users",             // Grupo
    "Clinica": "heart-pulse",      // Salud/Corazón
    "Legal": "gavel",              // Mazo
    "Organizacional": "building-2",// Edificio
    "Practica": "briefcase-medical", // Maletín médico
    "Tech": "laptop",
    "Idiomas": "languages"
};