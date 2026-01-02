/* ==========================================================================
   DATA: LICENCIATURA EN ENFERMERÍA (PLAN 2022)
   ========================================================================== */
window.careerData = {
    name: "Licenciatura en Enfermería",
    code: "ENF-2022",
    totalUV: 172, // Suma total estimada
    curriculum: {
        "1": [
            { id: "sAF-01", name: "Anatomía y Fisiología", uv: 5, prereq: ["Bachillerato"], domain: "Basicas" },
            { id: "sPQG-02", name: "Principios de Química General", uv: 2, prereq: ["Bachillerato"], domain: "Basicas" },
            { id: "sMyP-03", name: "Microbiología y Parasitología", uv: 4, prereq: ["Bachillerato"], domain: "Basicas" },
            { id: "vDAE-04", name: "Didáctica Aplicada a Enfermería", uv: 3, prereq: ["Bachillerato"], domain: "Docencia" },
            { id: "vPS-05", name: "Psicología", uv: 3, prereq: ["Bachillerato"], domain: "Social" },
            { id: "vSO-06", name: "Sociología", uv: 3, prereq: ["Bachillerato"], domain: "Social" }
        ],
        "2": [
            { id: "sFEI-07", name: "Fundamentos de Enfermería I", uv: 5, prereq: ["sAF-01", "sMyP-03"], domain: "Clinica" },
            { id: "sBQ-08", name: "Bioquímica", uv: 4, prereq: ["sPQG-02"], domain: "Basicas" },
            { id: "vFAE-09", name: "Farmacología Aplicada a Enfermería", uv: 3, prereq: ["sAF-01"], domain: "Clinica" },
            { id: "vEYLE-10", name: "Ética y Legislación en Enfermería", uv: 4, prereq: ["Bachillerato"], domain: "Humanistica" },
            { id: "sPAE-11", name: "Proceso de Atención de Enfermería", uv: 4, prereq: ["sAF-01"], domain: "Clinica" }
        ],
        "3": [
            { id: "sFEII-12", name: "Fundamentos de Enfermería II", uv: 8, prereq: ["sFEI-07", "vFAE-09", "vEYLE-10"], domain: "Clinica" },
            { id: "vFP-13", name: "Fisiopatología", uv: 4, prereq: ["sAF-01"], domain: "Basicas" },
            { id: "sND-14", name: "Nutrición y Dietoterapia", uv: 4, prereq: ["sBQ-08"], domain: "Clinica" },
            { id: "vBE-15", name: "Bioestadística", uv: 4, prereq: ["Bachillerato"], domain: "Investigacion" }
        ],
        "4": [
            { id: "sEAA-16", name: "Enfermería al Adolescente y Adulto", uv: 10, prereq: ["sPAE-11", "sFEII-12", "vFP-13"], domain: "Clinica" },
            { id: "sAED-17", name: "Atención en Emergencias y Desastres", uv: 4, prereq: ["sFEII-12"], domain: "Urgencias" },
            { id: "vEP-18", name: "Epidemiología", uv: 4, prereq: ["sMyP-03", "vBE-15"], domain: "Publica" },
            { id: "vIB-19", name: "Inglés Básico", uv: 2, prereq: ["Bachillerato"], domain: "Idiomas" }
        ],
        "5": [
            { id: "sESM-20", name: "Enfermería en Salud Mental", uv: 4, prereq: ["vPS-05", "sEAA-16"], domain: "Clinica" },
            { id: "sEGG-21", name: "Enfermería en Gerontología y Geriatría", uv: 4, prereq: ["sND-14", "sEAA-16"], domain: "Clinica" },
            { id: "vTAE-22", name: "TICs Aplicada a Enfermería", uv: 4, prereq: ["Bachillerato"], domain: "Tech" },
            { id: "sESCYAPSII-23", name: "Enfermería en Salud Comunitaria y APSI I", uv: 7, prereq: ["vSO-06", "sAED-17", "vEP-18"], domain: "Publica" }
        ],
        "6": [
            { id: "sESCYAPSIII-24", name: "Enfermería en Salud Comunitaria y APSI II", uv: 6, prereq: ["sESCYAPSII-23"], domain: "Publica" },
            { id: "sEQ-25", name: "Enfermería Quirúrgica", uv: 6, prereq: ["sEGG-21"], domain: "Quirurgica" },
            { id: "sEOCP-26", name: "Enfermería Oncológica y Cuidados Paliativos", uv: 4, prereq: ["sEGG-21"], domain: "Clinica" },
            { id: "sMI-27", name: "Metodología de la Investigación", uv: 4, prereq: ["vEP-18", "vTAE-22"], domain: "Investigacion" }
        ],
        "7": [
            { id: "sEMII-28", name: "Enfermería Materno Infantil I", uv: 7, prereq: ["sEQ-25", "sESCYAPSIII-24"], domain: "Materno" },
            { id: "sEAAEC-29", name: "Enfermería al Adolescente y Adulto en Estado Crítico", uv: 8, prereq: ["sEQ-25"], domain: "Urgencias" },
            { id: "sEP-30", name: "Enfermería Psiquiátrica", uv: 5, prereq: ["sESM-20"], domain: "Clinica" }
        ],
        "8": [
            { id: "sEMIII-31", name: "Enfermería Materno Infantil II", uv: 8, prereq: ["sEMII-28"], domain: "Materno" },
            { id: "sAGSEI-32", name: "Administración y Gerencia de los Servicios de Enfermería I", uv: 8, prereq: ["sEAAEC-29", "sEP-30"], domain: "Admin" },
            { id: "vIAEI-33", name: "Investigación Aplicada a Enfermería I", uv: 4, prereq: ["sMI-27"], domain: "Investigacion" }
        ],
        "9": [
            { id: "sEMIII-34", name: "Enfermería Materno Infantil III", uv: 8, prereq: ["sEMIII-31"], domain: "Materno" },
            { id: "sAGSEII-35", name: "Administración y Gerencia de los Servicios de Enfermería II", uv: 8, prereq: ["sESCYAPSIII-24", "sAGSEI-32"], domain: "Admin" },
            { id: "vIAEII-36", name: "Investigación Aplicada a Enfermería II", uv: 4, prereq: ["vIAEI-33"], domain: "Investigacion" }
        ],
        "10": [
            { id: "sDAE-37", name: "Docencia Aplicada a Enfermería", uv: 5, prereq: ["vDAE-04", "sAGSEII-35"], domain: "Docencia" },
            { id: "sESE-38", name: "Enfermería en la Salud Escolar", uv: 4, prereq: ["sEMIII-34"], domain: "Publica" },
            { id: "vIAE-39", name: "Inglés Aplicado a Enfermería", uv: 4, prereq: ["vIB-19"], domain: "Idiomas" },
            { id: "vEAE-40", name: "Emprendedurismo Aplicado a Enfermería", uv: 4, prereq: ["sAGSEII-35"], domain: "Admin" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "Basicas": "Ciencias Básicas",
    "Clinica": "Enfermería Clínica",
    "Docencia": "Docencia y Ética",
    "Social": "Ciencias Sociales",
    "Humanistica": "Humanística y Legal",
    "Investigacion": "Investigación",
    "Urgencias": "Cuidados Críticos",
    "Publica": "Salud Pública/Comunitaria",
    "Tech": "Tecnología",
    "Quirurgica": "Enfermería Quirúrgica",
    "Materno": "Materno Infantil",
    "Admin": "Administración y Gerencia",
    "Idiomas": "Idiomas"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "Basicas": "flask-conical",
    "Clinica": "stethoscope",
    "Docencia": "presentation",
    "Social": "users",
    "Humanistica": "scale",
    "Investigacion": "microscope",
    "Urgencias": "ambulance",
    "Publica": "heart-handshake",
    "Tech": "laptop-2",
    "Quirurgica": "scissors",
    "Materno": "baby",
    "Admin": "briefcase-medical",
    "Idiomas": "languages"
};