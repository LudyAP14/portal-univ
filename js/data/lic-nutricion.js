/* ==========================================================================
   DATA: LICENCIATURA EN NUTRICIÓN (PLAN 2023)
   ========================================================================== */
window.careerData = {
    name: "Licenciatura en Nutrición",
    code: "LN-2023",
    totalUV: 168, 
    curriculum: {
        "1": [
            { id: "pQG-06", name: "Química General", uv: 4, prereq: ["Bachillerato"], domain: "Quimica" },
            { id: "pBG-04", name: "Biología General", uv: 3, prereq: ["Bachillerato"], domain: "Biologia" },
            { id: "vPS-02", name: "Psicología y Sociedad", uv: 4, prereq: ["Bachillerato"], domain: "Humanidades" },
            { id: "pCB-11", name: "Computación Básica", uv: 3, prereq: ["Bachillerato"], domain: "Tech" }
        ],
        "2": [
            { id: "sAF-01", name: "Anatomía y Fisiología", uv: 5, prereq: ["pQG-06", "pBG-04"], domain: "Anatomia" },
            { id: "sMA-05", name: "Microbiología de los Alimentos", uv: 5, prereq: ["pBG-04"], domain: "Biologia" },
            { id: "vEPLN-08", name: "Ética Profesional y Legislación en Nutrición", uv: 4, prereq: ["vPS-02"], domain: "Legal" },
            { id: "sITN-38", name: "Inglés Técnico para Nutrición", uv: 2, prereq: ["Bachillerato"], domain: "Idiomas" }
        ],
        "3": [
            { id: "pBQ-07", name: "Bioquímica", uv: 4, prereq: ["pQG-06"], domain: "Quimica" },
            { id: "sFEN-39", name: "Farmacología en Nutrición", uv: 5, prereq: ["sAF-01"], domain: "Clinica" },
            { id: "sICPN-09", name: "Introducción al Campo Profesional", uv: 4, prereq: ["vEPLN-08"], domain: "Nutricion" },
            { id: "vSP-03", name: "Salud Pública", uv: 3, prereq: ["Bachillerato"], domain: "SaludPublica" },
            { id: "sBE-16", name: "Bioestadística", uv: 4, prereq: ["Bachillerato"], domain: "Numeros" }
        ],
        "4": [
            { id: "pQA-10", name: "Química de los Alimentos", uv: 5, prereq: ["pBQ-07"], domain: "Alimentos" },
            { id: "vFP-12", name: "Fisiopatología", uv: 4, prereq: ["sAF-01", "sMA-05", "pBQ-07"], domain: "Clinica" },
            { id: "sTPFOCS-13", name: "Técnicas de Formación en Salud", uv: 5, prereq: ["sICPN-09"], domain: "Educacion" },
            { id: "vMICI-18", name: "Métodos de Investigación Científica I", uv: 3, prereq: ["vPS-02", "sBE-16"], domain: "Investigacion" }
        ],
        "5": [
            { id: "sALI-11", name: "Alimentos I", uv: 4, prereq: ["pQA-10"], domain: "Alimentos" },
            { id: "vSAN-15", name: "Seguridad Alimentaria Nutricional", uv: 4, prereq: ["vSP-03"], domain: "SaludPublica" },
            { id: "pNHDI-17", name: "Nutrición Humana y Dietética I", uv: 4, prereq: ["vFP-12"], domain: "Nutricion" },
            { id: "sMICII-22", name: "Métodos de Investigación Científica II", uv: 4, prereq: ["vMICI-18"], domain: "Investigacion" }
        ],
        "6": [
            { id: "sALII-19", name: "Alimentos II", uv: 4, prereq: ["sALI-11"], domain: "Alimentos" },
            { id: "pNCDI-23", name: "Nutrición Clínica y Dietoterapia I", uv: 5, prereq: ["sFEN-39", "pNHDI-17"], domain: "Clinica" },
            { id: "sNHDII-20", name: "Nutrición Humana y Dietética II", uv: 5, prereq: ["pNHDI-17"], domain: "Nutricion" },
            { id: "vEPI-14", name: "Epidemiología", uv: 3, prereq: ["sMICII-22"], domain: "SaludPublica" }
        ],
        "7": [
            { id: "pNSP-24", name: "Nutrición en la Salud Pública", uv: 6, prereq: ["vSP-03", "sTPFOCS-13", "sNHDII-20"], domain: "SaludPublica" },
            { id: "sNCDII-27", name: "Nutrición Clínica y Dietoterapia II", uv: 4, prereq: ["pNCDI-23"], domain: "Clinica" },
            { id: "sSC-25", name: "Salud Comunitaria", uv: 6, prereq: ["vSP-03", "sTPFOCS-13", "vEPI-14"], domain: "SaludPublica" }
        ],
        "8": [
            { id: "sNSA-21", name: "Nutrición en Servicios de Alimentación", uv: 3, prereq: ["sALII-19", "sNHDII-20"], domain: "Gerencia" },
            { id: "pGA-26", name: "Gastronomía", uv: 4, prereq: ["sALII-19", "pNSP-24"], domain: "Alimentos" },
            { id: "sASS-28", name: "Administración de Servicios de Salud", uv: 4, prereq: ["pNSP-24"], domain: "Gerencia" },
            { id: "pPNCDAPSS-29", name: "Práctica Nutrición Clínica (Adulto/Pediatría)", uv: 8, prereq: ["sTPFOCS-13", "sNHDII-20", "sNCDII-27"], domain: "Practica" }
        ],
        "9": [
            { id: "sNI-30", name: "Nutrición en la Industria", uv: 4, prereq: ["sNSA-21", "pGA-26"], domain: "Alimentos" },
            { id: "sMN-31", name: "Marketing Nutricional", uv: 5, prereq: ["sMICII-22", "sNCDII-27", "pGA-26"], domain: "Gerencia" },
            { id: "sFPPN-32", name: "Formulación de Programas de Nutrición", uv: 4, prereq: ["sMICII-22", "sNSA-21", "pGA-26"], domain: "Gerencia" },
            { id: "pPNSA-33", name: "Práctica Nutrición Servicios Alimentación", uv: 5, prereq: ["sNSA-21", "sASS-28", "pPNCDAPSS-29"], domain: "Practica" }
        ],
        "10": [
            { id: "sGAB-36", name: "Gerencia de Alimentos y Bebidas", uv: 4, prereq: ["sNI-30", "pPNSA-33"], domain: "Gerencia" },
            { id: "sND-34", name: "Nutrición Deportiva", uv: 5, prereq: ["sALI-11", "pNHDI-17"], domain: "Nutricion" },
            { id: "sIPPN-35", name: "Implementación de Programas Nutricionales", uv: 5, prereq: ["sFPPN-32"], domain: "Gerencia" },
            { id: "pPASA-37", name: "Práctica Admin. Servicios de Alimentos", uv: 6, prereq: ["pPNSA-33"], domain: "Practica" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "Quimica": "Química y Bioquímica",
    "Biologia": "Biología y Micro",
    "Humanidades": "Humanidades",
    "Tech": "Tecnología",
    "Anatomia": "Anatomía y Fisiología",
    "Legal": "Ética y Legislación",
    "Idiomas": "Idiomas",
    "Clinica": "Nutrición Clínica",
    "Nutricion": "Dietética y Nutrición",
    "SaludPublica": "Salud Pública",
    "Numeros": "Estadística",
    "Alimentos": "Ciencia de Alimentos",
    "Educacion": "Educación en Salud",
    "Investigacion": "Investigación",
    "Gerencia": "Gestión y Servicios",
    "Practica": "Prácticas Profesionales"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "Quimica": "flask-round",      // Matraz redondo
    "Biologia": "microscope",      // Microscopio
    "Humanidades": "user",         // Usuario
    "Tech": "laptop",              // Laptop
    "Anatomia": "heart-pulse",     // Corazón
    "Legal": "scale",              // Balanza
    "Idiomas": "languages",        // Idiomas
    "Clinica": "stethoscope",      // Estetoscopio
    "Nutricion": "apple",          // Manzana
    "SaludPublica": "users",       // Gente
    "Numeros": "bar-chart",        // Gráfico
    "Alimentos": "utensils",       // Cubiertos
    "Educacion": "book-open",      // Libro abierto
    "Investigacion": "search",     // Lupa
    "Gerencia": "briefcase",       // Maletín
    "Practica": "clipboard-check"  // Clipboard
};