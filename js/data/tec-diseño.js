/* ==========================================================================
   DATA: TÉCNICO EN DISEÑO GRÁFICO (PLAN 2023)
   ========================================================================== */
window.careerData = {
    name: "Técnico en Diseño Gráfico",
    code: "TDG-2023",
    totalUV: 82, 
    curriculum: {
        "1": [
            { id: "sTDC-01", name: "Teoría del Color", uv: 4, prereq: ["Bachillerato"], domain: "Teoria" },
            { id: "vTCO-02", name: "Teoría de la Comunicación", uv: 4, prereq: ["Bachillerato"], domain: "Teoria" },
            { id: "pFT1-03", name: "Fotografía I", uv: 4, prereq: ["Bachillerato"], domain: "Foto" },
            { id: "vFDD-04", name: "Fundamentos del Diseño", uv: 4, prereq: ["Bachillerato"], domain: "Diseno" },
            { id: "pDTC-05", name: "Dibujo Técnico", uv: 4, prereq: ["Bachillerato"], domain: "Dibujo" }
        ],
        "2": [
            { id: "sSDI-06", name: "Semiótica de la Imagen", uv: 4, prereq: ["pDTC-05"], domain: "Teoria" },
            { id: "pDD1-07", name: "Diseño Digital I", uv: 4, prereq: ["sTDC-01"], domain: "Digital" },
            { id: "pFT2-08", name: "Fotografía II", uv: 4, prereq: ["pFT1-03"], domain: "Foto" },
            { id: "sCDD-09", name: "Conceptualización del Diseño", uv: 4, prereq: ["vFDD-04"], domain: "Diseno" },
            { id: "pDAV-10", name: "Dibujo Avanzado", uv: 4, prereq: ["pDTC-05"], domain: "Dibujo" }
        ],
        "3": [
            { id: "vRMM-11", name: "Redacción Multimedia", uv: 4, prereq: ["vTCO-02"], domain: "Multimedia" },
            { id: "pDD2-12", name: "Diseño Digital II", uv: 4, prereq: ["pDD1-07"], domain: "Digital" },
            { id: "sILC-13", name: "Ilustración", uv: 4, prereq: ["pDAV-10"], domain: "Ilustracion" },
            { id: "pDIC-14", name: "Diseño de Imagen Corporativa", uv: 4, prereq: ["sCDD-09"], domain: "Branding" },
            { id: "vING-15", name: "Applied English", uv: 4, prereq: ["Bachillerato"], domain: "Idiomas" }
        ],
        "4": [
            { id: "sCTG-16", name: "Composición Tipográfica", uv: 4, prereq: ["vRMM-11"], domain: "Tipografia" },
            { id: "sDW1-17", name: "Diseño Web", uv: 4, prereq: ["pDD2-12"], domain: "Web" },
            { id: "sIGF-18", name: "Ilustración Gráfica", uv: 4, prereq: ["sILC-13"], domain: "Ilustracion" },
            { id: "pEIL-19", name: "Emprendimiento e Inserción Laboral", uv: 5, prereq: ["pDIC-14"], domain: "Negocios" },
            { id: "vFEP-20", name: "Filosofía y Ética Profesional", uv: 4, prereq: ["Bachillerato"], domain: "Humanidades" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "Diseno": "Fundamentos de Diseño",
    "Digital": "Diseño Digital",
    "Foto": "Fotografía",
    "Dibujo": "Dibujo y Técnicas",
    "Teoria": "Teoría y Comunicación",
    "Ilustracion": "Ilustración",
    "Branding": "Branding Corporativo",
    "Web": "Diseño Web",
    "Tipografia": "Tipografía",
    "Multimedia": "Multimedia",
    "Negocios": "Emprendimiento",
    "Humanidades": "Humanidades",
    "Idiomas": "Idiomas"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "Diseno": "palette",           // Paleta de colores
    "Digital": "monitor",          // Monitor
    "Foto": "camera",              // Cámara
    "Dibujo": "pen-tool",          // Pluma/Bézier
    "Teoria": "book-open",         // Libro
    "Ilustracion": "brush",        // Pincel (si existe, o pen-tool)
    "Branding": "briefcase",       // Maletín
    "Web": "globe",                // Mundo/Web
    "Tipografia": "type",          // Letra T
    "Multimedia": "play-circle",   // Play
    "Negocios": "rocket",          // Cohete
    "Humanidades": "user",         // Usuario
    "Idiomas": "languages"         // Idiomas
};