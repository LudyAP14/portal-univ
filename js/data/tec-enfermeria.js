/* ==========================================================================
   DATA: TÉCNICO EN ENFERMERÍA (PLAN 2023)
   ========================================================================== */
window.careerData = {
    name: "Técnico en Enfermería",
    code: "TE-2023",
    totalUV: 82, 
    curriculum: {
        "1": [
            { id: "sAF-01", name: "Anatomía y Fisiología", uv: 5, prereq: ["Bachillerato"], domain: "Anatomia" },
            { id: "sMyP-03", name: "Microbiología y Parasitología", uv: 4, prereq: ["Bachillerato"], domain: "Biologia" },
            { id: "vDAE-04", name: "Didáctica Aplicada a Enfermería", uv: 3, prereq: ["Bachillerato"], domain: "Educacion" },
            { id: "vPS-05", name: "Psicología", uv: 3, prereq: ["Bachillerato"], domain: "Psicologia" },
            { id: "pFEI-07", name: "Fundamentos de Enfermería I", uv: 5, prereq: ["Bachillerato"], domain: "Enfermeria" }
        ],
        "2": [
            { id: "vSO-06", name: "Sociología", uv: 3, prereq: ["Bachillerato"], domain: "Social" },
            { id: "pFEII-08", name: "Fundamentos de Enfermería II", uv: 6, prereq: ["sAF-01", "vDAE-04", "pFEI-07"], domain: "Enfermeria" },
            { id: "sFAE-09", name: "Farmacología Aplicada a Enfermería", uv: 3, prereq: ["sAF-01", "sMyP-03"], domain: "Farmacia" },
            { id: "vEP-18", name: "Epidemiología", uv: 4, prereq: ["sMyP-03"], domain: "SaludPublica" },
            { id: "vEYLE-10", name: "Ética y Legislación en Enfermería", uv: 4, prereq: ["Bachillerato"], domain: "Legal" }
        ],
        "3": [
            { id: "sAAA-11", name: "Atención al Adolescente y Adulto", uv: 10, prereq: ["pFEII-08", "sFAE-09", "vEYLE-10"], domain: "Clinica" },
            { id: "pAMNI-12", name: "Atención a la Mujer y a la Niñez I", uv: 8, prereq: ["vSO-06", "pFEII-08", "vEP-18"], domain: "Materno" },
            { id: "sTQYA-13", name: "Técnicas Quirúrgicas y de Arsenal", uv: 3, prereq: ["sMyP-03", "pFEII-08", "vEYLE-10"], domain: "Quirurgica" }
        ],
        "4": [
            { id: "pAMNII-14", name: "Atención a la Mujer y a la Niñez II", uv: 9, prereq: ["pAMNI-12", "sTQYA-13"], domain: "Materno" },
            { id: "sESC-15", name: "Enfermería en Salud Comunitaria", uv: 9, prereq: ["vEP-18", "sAAA-11", "sTQYA-13"], domain: "SaludPublica" },
            { id: "vIT-16", name: "Inglés Técnico", uv: 2, prereq: ["Bachillerato"], domain: "Idiomas" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "Anatomia": "Anatomía",
    "Biologia": "Microbiología",
    "Educacion": "Educación en Salud",
    "Psicologia": "Psicología",
    "Enfermeria": "Fundamentos de Enfermería",
    "Social": "Sociología",
    "Farmacia": "Farmacología",
    "SaludPublica": "Salud Pública/Comunitaria",
    "Legal": "Ética y Legislación",
    "Clinica": "Atención Adulto",
    "Materno": "Materno Infantil",
    "Quirurgica": "Quirúrgica",
    "Idiomas": "Idiomas"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "Anatomia": "heart-pulse",     // Corazón/Pulso
    "Biologia": "bug",             // Microbio
    "Educacion": "book-open",      // Libro
    "Psicologia": "brain",         // Cerebro
    "Enfermeria": "stethoscope",   // Estetoscopio
    "Social": "users",             // Personas
    "Farmacia": "pill",            // Pastilla
    "SaludPublica": "globe",       // Mundo/Comunidad
    "Legal": "scale",              // Balanza
    "Clinica": "activity",         // Actividad vital
    "Materno": "baby",             // Bebé
    "Quirurgica": "scissors",      // Tijeras/Instrumental
    "Idiomas": "languages"         // Idiomas
};