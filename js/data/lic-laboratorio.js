/* ==========================================================================
   DATA: LICENCIATURA EN LABORATORIO CLÍNICO (PLAN 2023)
   ========================================================================== */
window.careerData = {
    name: "Licenciatura en Laboratorio Clínico",
    code: "LLC-2023",
    totalUV: 179, 
    curriculum: {
        "1": [
            { id: "vPS-02", name: "Psicología y Sociedad", uv: 4, prereq: ["Bachillerato"], domain: "Humanidades" },
            { id: "vEPYLLC-15", name: "Ética Profesional y Legislación en Lab.", uv: 4, prereq: ["Bachillerato"], domain: "Legal" },
            { id: "sBF-09", name: "Biofísica", uv: 3, prereq: ["Bachillerato"], domain: "Fisica" },
            { id: "sAI-05", name: "Análisis Instrumental", uv: 3, prereq: ["Bachillerato"], domain: "Tecnica" },
            { id: "pCB-11", name: "Computación Básica", uv: 3, prereq: ["Bachillerato"], domain: "Tech" }
        ],
        "2": [
            { id: "pQG-06", name: "Química General", uv: 4, prereq: ["sAI-05"], domain: "Quimica" },
            { id: "pBG-04", name: "Biología General", uv: 3, prereq: ["sAI-05"], domain: "Biologia" },
            { id: "sTYMA-17", name: "Tecnología y Medio Ambiente", uv: 3, prereq: ["Bachillerato"], domain: "Ambiente" },
            { id: "sBE-16", name: "Bioestadística", uv: 4, prereq: ["Bachillerato"], domain: "Numeros" },
            { id: "sITLCL-03", name: "Inglés Técnico para Lab. Clínico", uv: 4, prereq: ["sAI-05"], domain: "Idiomas" }
        ],
        "3": [
            { id: "pBQ-07", name: "Bioquímica", uv: 4, prereq: ["pQG-06"], domain: "Quimica" },
            { id: "pMYPI-10", name: "Microbiología y Parasitología I", uv: 4, prereq: ["pBG-04"], domain: "Microbiologia" },
            { id: "sAF-01", name: "Anatomía y Fisiología", uv: 5, prereq: ["pBG-04"], domain: "Anatomia" },
            { id: "sSP-21", name: "Salud Pública", uv: 3, prereq: ["Bachillerato"], domain: "SaludPublica" }
        ],
        "4": [
            { id: "sDVIR-24", name: "Diagnóstico Virológico", uv: 4, prereq: ["pMYPI-10"], domain: "Microbiologia" },
            { id: "pMYPII-19", name: "Microbiología y Parasitología II", uv: 4, prereq: ["pMYPI-10"], domain: "Microbiologia" },
            { id: "sFP-12", name: "Fisiopatología", uv: 4, prereq: ["pMYPI-10", "sAF-01"], domain: "Patologia" },
            { id: "sTBLCL-20", name: "Técnicas de Bioseguridad en Lab.", uv: 5, prereq: ["vEPYLLC-15", "pMYPI-10", "sAF-01"], domain: "Seguridad" },
            { id: "vMICI-18", name: "Métodos de Investigación Científica I", uv: 3, prereq: ["pCB-11", "sBE-16"], domain: "Investigacion" }
        ],
        "5": [
            { id: "sBM-08", name: "Biología Molecular", uv: 4, prereq: ["pBQ-07", "sFP-12"], domain: "Biologia" },
            { id: "sSEI-27", name: "Serología e Inmunología", uv: 4, prereq: ["sFP-12"], domain: "Inmunologia" },
            { id: "sDM-23", name: "Diagnóstico Micológico", uv: 4, prereq: ["pMYPI-10"], domain: "Microbiologia" },
            { id: "sMICII-22", name: "Métodos de Investigación Científica II", uv: 4, prereq: ["vMICI-18"], domain: "Investigacion" }
        ],
        "6": [
            { id: "pHEI-31", name: "Hematología I", uv: 3, prereq: ["sSEI-27"], domain: "Hematologia" },
            { id: "sUR-28", name: "Uroanálisis", uv: 4, prereq: ["sFP-12"], domain: "Uroanalisis" },
            { id: "sDP-29", name: "Diagnóstico Parasitológico", uv: 7, prereq: ["pMYPI-10"], domain: "Microbiologia" },
            { id: "pDBI-34", name: "Diagnóstico Bacteriológico I", uv: 3, prereq: ["pMYPI-10"], domain: "Microbiologia" },
            { id: "sEPI-14", name: "Epidemiología", uv: 3, prereq: ["sFP-12", "sMICII-22"], domain: "SaludPublica" }
        ],
        "7": [
            { id: "sPCYS-30", name: "Prácticas de Coprouroanálisis y Seroinmunología", uv: 10, prereq: ["sTBLCL-20", "sSEI-27", "sUR-28", "sDP-29"], domain: "Practica" },
            { id: "pHEII-40", name: "Hematología II", uv: 3, prereq: ["pHEI-31"], domain: "Hematologia" },
            { id: "sQC-32", name: "Química Clínica", uv: 6, prereq: ["pBQ-07", "sFP-12"], domain: "Quimica" }
        ],
        "8": [
            { id: "sPQH-33", name: "Prácticas Químico Hematológicas", uv: 8, prereq: ["pHEII-40", "sQC-32"], domain: "Practica" },
            { id: "pDBII-41", name: "Diagnóstico Bacteriológico II", uv: 4, prereq: ["pDBI-34"], domain: "Microbiologia" },
            { id: "sIH-35", name: "Inmuno-Hematología", uv: 4, prereq: ["pHEII-40"], domain: "Hematologia" }
        ],
        "9": [
            { id: "sPIYB-36", name: "Prácticas Inmunohematológica y de Bacteriología", uv: 10, prereq: ["pDBII-41", "sIH-35"], domain: "Practica" },
            { id: "sSC-25", name: "Salud Comunitaria", uv: 6, prereq: ["sEPI-14", "sPCYS-30"], domain: "SaludPublica" },
            { id: "sTPFOCS-13", name: "Técnicas para Formación y Capacitación en Salud", uv: 5, prereq: ["pCB-11", "sSP-21"], domain: "Educacion" }
        ],
        "10": [
            { id: "sAGSLCL-38", name: "Admin. y Gestión de Servicios de Lab.", uv: 5, prereq: ["sPCYS-30", "sPQH-33", "sPIYB-36", "sTPFOCS-13"], domain: "Gerencia" },
            { id: "sCCYDL-39", name: "Correlación Clínica y Diagnóstico", uv: 4, prereq: ["sPCYS-30", "sPQH-33", "sPIYB-36"], domain: "Clinica" },
            { id: "sCYTH-26", name: "Citología y Técnicas Histopatológicas", uv: 4, prereq: ["sBM-08", "pDBII-41"], domain: "Patologia" },
            { id: "sBMF-37", name: "Bases de la Medicina Forense", uv: 3, prereq: ["sPQH-33"], domain: "Legal" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "Quimica": "Química y Bioquímica",
    "Biologia": "Biología",
    "Microbiologia": "Microbiología",
    "Hematologia": "Hematología",
    "Inmunologia": "Inmunología",
    "Uroanalisis": "Uroanálisis",
    "Patologia": "Patología/Cito",
    "Practica": "Prácticas de Laboratorio",
    "SaludPublica": "Salud Pública",
    "Investigacion": "Investigación",
    "Gerencia": "Gestión de Lab.",
    "Legal": "Legal y Forense",
    "Seguridad": "Bioseguridad",
    "Humanidades": "Humanidades",
    "Idiomas": "Inglés Técnico",
    "Tech": "Informática",
    "Numeros": "Estadística",
    "Fisica": "Física",
    "Tecnica": "Técnicas",
    "Anatomia": "Anatomía",
    "Ambiente": "Medio Ambiente",
    "Educacion": "Educación en Salud",
    "Clinica": "Correlación Clínica"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "Quimica": "flask-conical",    // Matraz
    "Biologia": "sprout",          // Brote
    "Microbiologia": "bug",        // Bicho/Virus
    "Hematologia": "droplet",      // Gota de sangre
    "Inmunologia": "shield",       // Escudo
    "Uroanalisis": "beaker",       // Vaso precipitado
    "Patologia": "microscope",     // Microscopio
    "Practica": "clipboard-list",  // Lista
    "SaludPublica": "users",       // Personas
    "Investigacion": "search",     // Lupa
    "Gerencia": "briefcase",       // Maletín
    "Legal": "scale",              // Balanza
    "Seguridad": "alert-triangle", // Alerta
    "Humanidades": "user",         // Usuario
    "Idiomas": "languages",        // Idiomas
    "Tech": "laptop",              // Laptop
    "Numeros": "bar-chart",        // Gráfico
    "Fisica": "zap",               // Rayo
    "Tecnica": "settings-2",       // Ajustes
    "Anatomia": "bone",            // Hueso
    "Ambiente": "leaf",            // Hoja
    "Educacion": "graduation-cap", // Gorro
    "Clinica": "stethoscope"       // Estetoscopio
};