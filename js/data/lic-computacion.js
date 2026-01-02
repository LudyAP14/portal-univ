/* ==========================================================================
   DATA: LICENCIATURA EN COMPUTACIÓN GERENCIAL (PLAN 2023)
   ========================================================================== */
window.careerData = {
    name: "Licenciatura en Computación Gerencial",
    code: "LCG-2023",
    totalUV: 168, 
    curriculum: {
        "1": [
            { id: "sFPRO-01", name: "Fundamentos de Programación", uv: 4, prereq: ["Bachillerato"], domain: "Dev" },
            { id: "sMATE-05", name: "Matemática", uv: 4, prereq: ["Bachillerato"], domain: "Numeros" },
            { id: "sCDSO-03", name: "Configuración de Sistemas Operativos", uv: 4, prereq: ["Bachillerato"], domain: "Infraestructura" },
            { id: "vAPEN-04", name: "Applied English", uv: 4, prereq: ["Bachillerato"], domain: "Idiomas" },
            { id: "pHTIC-05", name: "Herramientas TIC", uv: 3, prereq: ["Bachillerato"], domain: "Tech" }
        ],
        "2": [
            { id: "sPRO1-06", name: "Programación I", uv: 4, prereq: ["sFPRO-01"], domain: "Dev" },
            { id: "pFDEE-07", name: "Fundamentos de Electricidad y Electrónica", uv: 4, prereq: ["sMATE-05"], domain: "Hardware" },
            { id: "sRED1-08", name: "Redes Informáticas I", uv: 4, prereq: ["sCDSO-03"], domain: "Infraestructura" },
            { id: "sDIBD-09", name: "Diseño e Implementación de Bases de Datos", uv: 4, prereq: ["sFPRO-01"], domain: "Data" },
            { id: "vFIEP-10", name: "Filosofía y Ética Profesional", uv: 4, prereq: ["Bachillerato"], domain: "Humanidades" }
        ],
        "3": [
            { id: "sPRO2-12", name: "Programación II", uv: 4, prereq: ["sPRO1-06"], domain: "Dev" },
            { id: "pMDDC-13", name: "Mantenimiento de Dispositivos Computacionales", uv: 4, prereq: ["pFDEE-07"], domain: "Hardware" },
            { id: "sRED2-14", name: "Redes Informáticas II", uv: 4, prereq: ["sRED1-08"], domain: "Infraestructura" },
            { id: "sADBD-15", name: "Administración de Bases de Datos", uv: 4, prereq: ["sDIBD-09"], domain: "Data" },
            { id: "sCOF1-3", name: "Contabilidad Financiera", uv: 4, prereq: ["sMATE-05"], domain: "Finanzas" }
        ],
        "4": [
            { id: "sPRO3-16", name: "Programación III", uv: 4, prereq: ["sPRO2-12"], domain: "Dev" },
            { id: "sDWE1-18", name: "Desarrollo WEB I", uv: 4, prereq: ["sPRO2-12"], domain: "Web" },
            { id: "sSGUI-18", name: "Seguridad Informática", uv: 4, prereq: ["sRED2-14"], domain: "Security" },
            { id: "sDDPI-19", name: "Desarrollo de Proyectos Informáticos", uv: 4, prereq: ["sADBD-15"], domain: "Gerencia" },
            { id: "vTDR-08", name: "Técnicas de Redacción", uv: 3, prereq: ["Bachillerato"], domain: "Humanidades" }
        ],
        "5": [
            { id: "pDWE2-21", name: "Desarrollo WEB II", uv: 4, prereq: ["sPRO3-16", "sDWE1-18"], domain: "Web" },
            { id: "vLFG1-2", name: "Liderazgo y Funciones Gerenciales", uv: 3, prereq: ["Bachillerato"], domain: "Gerencia" },
            { id: "vPSGE-21", name: "Psicología General", uv: 4, prereq: ["Bachillerato"], domain: "Humanidades" },
            { id: "pGRIN-24", name: "Gestión de Recursos Informáticos", uv: 4, prereq: ["sDDPI-19"], domain: "Gerencia" }
        ],
        "6": [
            { id: "pDWE3-25", name: "Desarrollo WEB III", uv: 4, prereq: ["pDWE2-21"], domain: "Web" },
            { id: "sPRGE-4", name: "Principios Generales de Economía", uv: 4, prereq: ["vLFG1-2"], domain: "Economia" },
            { id: "sMAFI-11", name: "Matemática Financiera", uv: 4, prereq: ["sCOF1-3"], domain: "Finanzas" },
            { id: "sESTD-17", name: "Estadística", uv: 4, prereq: ["sMATE-05"], domain: "Numeros" }
        ],
        "7": [
            { id: "pASER-29", name: "Aplicaciones Orientadas a Servicios", uv: 4, prereq: ["pDWE3-2"], domain: "Dev" },
            { id: "vLEAE-13", name: "Legislación Aplicada a la Empresa", uv: 4, prereq: ["sPRGE-4"], domain: "Legal" },
            { id: "sASIS-31", name: "Auditoría de Sistemas Computacionales", uv: 4, prereq: ["pGRIN-24"], domain: "Gerencia" },
            { id: "sESAN-22", name: "Estadística Aplicada a los Negocios", uv: 4, prereq: ["sESTD-17"], domain: "Numeros" }
        ],
        "8": [
            { id: "pINSO-33", name: "Ingeniería de Software", uv: 4, prereq: ["pASER-29"], domain: "Dev" },
            { id: "pADEE-34", name: "Administración de Empresas", uv: 4, prereq: ["vLEAE-13"], domain: "Gerencia" },
            { id: "sMEDI-37", name: "Metodología de la Investigación", uv: 4, prereq: ["sESAN-22"], domain: "Investigacion" },
            { id: "sINNE-43", name: "Inteligencia de Negocios", uv: 5, prereq: ["sESAN-22"], domain: "Data" }
        ],
        "9": [
            { id: "pCOME-37", name: "Comercio Electrónico", uv: 4, prereq: ["sINNE-43"], domain: "Web" },
            { id: "pSIEM-37", name: "Simulación Empresarial", uv: 5, prereq: ["pADEE-34"], domain: "Gerencia" },
            { id: "sGECA-39", name: "Gestión de Calidad", uv: 4, prereq: ["pADEE-34"], domain: "Gerencia" },
            { id: "vGSIS-40", name: "Gerencia de Sistemas", uv: 4, prereq: ["sINNE-43"], domain: "Gerencia" }
        ],
        "10": [
            { id: "pFYEP-34", name: "Formulación y Evaluación de Proyectos", uv: 4, prereq: ["sMEDI-37"], domain: "Gerencia" },
            { id: "sDHGE-42", name: "Desarrollo de Habilidades Gerenciales", uv: 5, prereq: ["pSIEM-37"], domain: "Gerencia" },
            { id: "pCOEM-43", name: "Consultoría Empresarial", uv: 4, prereq: ["sGECA-39"], domain: "Gerencia" },
            { id: "sEYNE-42", name: "Emprendimiento y Negocios", uv: 4, prereq: ["pSIEM-37"], domain: "Gerencia" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "Dev": "Desarrollo de Software",
    "Numeros": "Matemática y Estadística",
    "Infraestructura": "Redes y SO",
    "Idiomas": "Idiomas",
    "Tech": "Tecnología General",
    "Hardware": "Hardware y Electrónica",
    "Data": "Bases de Datos & BI",
    "Humanidades": "Humanidades",
    "Finanzas": "Finanzas y Contabilidad",
    "Web": "Desarrollo Web & E-com",
    "Security": "Ciberseguridad",
    "Gerencia": "Gerencia IT y Proyectos",
    "Economia": "Economía",
    "Legal": "Legislación",
    "Investigacion": "Investigación"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "Dev": "code-2",               // Código
    "Numeros": "calculator",       // Calculadora
    "Infraestructura": "server",   // Servidor
    "Idiomas": "languages",        // Idiomas
    "Tech": "cpu",                 // CPU
    "Hardware": "cable",           // Cable/Conexión
    "Data": "database",            // Base de datos
    "Humanidades": "user",         // Usuario
    "Finanzas": "dollar-sign",     // Dinero
    "Web": "globe",                // Mundo/Web
    "Security": "shield-check",    // Escudo
    "Gerencia": "briefcase",       // Maletín
    "Economia": "trending-up",     // Tendencia
    "Legal": "scale",              // Balanza
    "Investigacion": "search"      // Lupa
};