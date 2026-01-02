/* ==========================================================================
   DATA: LICENCIATURA EN DISEÑO GRÁFICO MULTIMEDIA (PLAN 2024)
   ========================================================================== */
window.careerData = {
    name: "Licenciatura en Diseño Gráfico Multimedia",
    code: "LDGM-2024",
    totalUV: 168, 
    curriculum: {
        "1": [
            { id: "sTDC-01", name: "Teoría del Color", uv: 4, prereq: ["Bachillerato"], domain: "Teoria" },
            { id: "vTCO-02", name: "Teoría de la Comunicación", uv: 4, prereq: ["Bachillerato"], domain: "Teoria" },
            { id: "pDTC-03", name: "Dibujo Técnico", uv: 4, prereq: ["Bachillerato"], domain: "Dibujo" },
            { id: "vFDD-04", name: "Fundamentos del Diseño", uv: 4, prereq: ["Bachillerato"], domain: "Diseno" },
            { id: "pFT1-05", name: "Fotografía I", uv: 4, prereq: ["Bachillerato"], domain: "Foto" }
        ],
        "2": [
            { id: "pDD1-06", name: "Diseño Digital I", uv: 4, prereq: ["sTDC-01"], domain: "Digital" },
            { id: "sSDI-07", name: "Semiótica de la Imagen", uv: 4, prereq: ["pDTC-03"], domain: "Teoria" },
            { id: "pDAV-08", name: "Dibujo Avanzado", uv: 4, prereq: ["pDTC-03"], domain: "Dibujo" },
            { id: "sCDD-09", name: "Conceptualización del Diseño", uv: 4, prereq: ["vFDD-04"], domain: "Diseno" },
            { id: "pFT2-10", name: "Fotografía II", uv: 4, prereq: ["pFT1-05"], domain: "Foto" }
        ],
        "3": [
            { id: "pDD2-11", name: "Diseño Digital II", uv: 4, prereq: ["pDD1-06"], domain: "Digital" },
            { id: "vRMM-12", name: "Redacción Multimedia", uv: 4, prereq: ["vTCO-02"], domain: "Multimedia" },
            { id: "sILC-13", name: "Ilustración", uv: 4, prereq: ["pDAV-08"], domain: "Ilustracion" },
            { id: "pDIC-14", name: "Diseño de Imagen Corporativa", uv: 4, prereq: ["sCDD-09"], domain: "Branding" },
            { id: "vING-15", name: "Applied English", uv: 4, prereq: ["Bachillerato"], domain: "Idiomas" }
        ],
        "4": [
            { id: "sDW1-16", name: "Diseño Web I", uv: 4, prereq: ["pDD1-06"], domain: "Web" },
            { id: "sCTG-17", name: "Composición Tipográfica", uv: 4, prereq: ["vRMM-12"], domain: "Tipografia" },
            { id: "sIGF-18", name: "Ilustración Gráfica", uv: 4, prereq: ["sILC-13"], domain: "Ilustracion" },
            { id: "vFEP-19", name: "Filosofía y Ética Profesional", uv: 4, prereq: ["Bachillerato"], domain: "Humanidades" }
        ],
        "5": [
            { id: "sDW2-20", name: "Diseño Web II", uv: 4, prereq: ["sDW1-16"], domain: "Web" },
            { id: "sSYS-21", name: "Storytelling y Storyboard", uv: 4, prereq: ["sCTG-17"], domain: "Multimedia" },
            { id: "pAN1-22", name: "Animación I", uv: 4, prereq: ["sIGF-18"], domain: "Animacion" },
            { id: "sMDI-23", name: "Métodos de Impresión", uv: 4, prereq: ["pDIC-14"], domain: "Impresion" },
            { id: "pMAT-24", name: "Matemática", uv: 4, prereq: ["Bachillerato"], domain: "Numeros" }
        ],
        "6": [
            { id: "pDUU-25", name: "Diseño UX-UI", uv: 4, prereq: ["pDD2-11"], domain: "Web" },
            { id: "sPVA-26", name: "Producción de Video y Audio", uv: 4, prereq: ["sSYS-21"], domain: "Multimedia" },
            { id: "pAN2-27", name: "Animación II", uv: 4, prereq: ["pAN1-22"], domain: "Animacion" },
            { id: "vEDI-28", name: "Editorial", uv: 4, prereq: ["sMDI-23"], domain: "Editorial" },
            { id: "sEST-29", name: "Estadística", uv: 4, prereq: ["pMAT-24"], domain: "Numeros" }
        ],
        "7": [
            { id: "sPDA-30", name: "Prototipado de App's", uv: 4, prereq: ["pDUU-25"], domain: "Web" },
            { id: "vPPM-31", name: "Pre-Producción Multimedia", uv: 4, prereq: ["sPVA-26"], domain: "Multimedia" },
            { id: "sMKD-32", name: "Marketing Digital", uv: 5, prereq: ["pAN2-27"], domain: "Mercadeo" },
            { id: "sPKG-33", name: "Packaging", uv: 4, prereq: ["vEDI-28"], domain: "Editorial" }
        ],
        "8": [
            { id: "sDVJ-34", name: "Diseño de Videojuegos", uv: 4, prereq: ["sPDA-30"], domain: "GameDesign" },
            { id: "sPMM-35", name: "Producción Multimedia", uv: 4, prereq: ["vPPM-31"], domain: "Multimedia" },
            { id: "sESPU-36", name: "Estrategia Publicitaria", uv: 4, prereq: ["sMKD-32"], domain: "Publicidad" },
            { id: "vMDI-37", name: "Metodología de la Investigación", uv: 4, prereq: ["sEST-29"], domain: "Investigacion" }
        ],
        "9": [
            { id: "vPTF-38", name: "Portafolio", uv: 4, prereq: ["sPMM-35", "sESPU-36"], domain: "Practica" },
            { id: "pIDP-39", name: "Innovación y Desarrollo de Productos", uv: 4, prereq: ["sESPU-36"], domain: "Innovacion" },
            { id: "vLEAE-40", name: "Legislación Aplicada a la Empresa", uv: 4, prereq: ["sMKD-32"], domain: "Legal" },
            { id: "vPSI-41", name: "Psicología", uv: 4, prereq: ["vFEP-19"], domain: "Humanidades" }
        ],
        "10": [
            { id: "sPPF-42", name: "Práctica Profesional", uv: 6, prereq: ["vPTF-38"], domain: "Practica" },
            { id: "pFYP-43", name: "Formulación y Evaluación de Proyectos", uv: 4, prereq: ["vMDI-37"], domain: "Gerencia" },
            { id: "sGPD-44", name: "Gestión de Proyectos de Diseño", uv: 4, prereq: ["sESPU-36"], domain: "Gerencia" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "Diseno": "Fundamentos Diseño",
    "Digital": "Diseño Digital",
    "Foto": "Fotografía",
    "Dibujo": "Dibujo",
    "Teoria": "Teoría Visual",
    "Multimedia": "Producción Multimedia",
    "Animacion": "Animación 2D/3D",
    "Web": "Web & UX/UI",
    "GameDesign": "Videojuegos",
    "Editorial": "Editorial & Packaging",
    "Branding": "Identidad Corporativa",
    "Mercadeo": "Marketing & Ads",
    "Ilustracion": "Ilustración",
    "Impresion": "Artes Gráficas",
    "Gerencia": "Gestión de Proyectos",
    "Practica": "Portafolio y Práctica",
    "Humanidades": "Humanidades",
    "Idiomas": "Idiomas",
    "Numeros": "Estadística",
    "Tipografia": "Tipografía",
    "Publicidad": "Publicidad",
    "Investigacion": "Investigación",
    "Innovacion": "Innovación",
    "Legal": "Legislación"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "Diseno": "palette",
    "Digital": "monitor",
    "Foto": "camera",
    "Dibujo": "pen-tool",
    "Teoria": "book-open",
    "Multimedia": "film",
    "Animacion": "aperture",
    "Web": "layout",
    "GameDesign": "gamepad-2",
    "Editorial": "book",
    "Branding": "briefcase",
    "Mercadeo": "target",
    "Ilustracion": "brush",
    "Impresion": "printer",
    "Gerencia": "kanban",
    "Practica": "star",
    "Humanidades": "user",
    "Idiomas": "languages",
    "Numeros": "bar-chart",
    "Tipografia": "type",
    "Publicidad": "megaphone",
    "Investigacion": "search",
    "Innovacion": "lightbulb",
    "Legal": "scale"
};