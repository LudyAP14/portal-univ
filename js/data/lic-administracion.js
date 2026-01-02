/* ==========================================================================
   DATA: LICENCIATURA EN ADMINISTRACIÓN DE EMPRESAS (PLAN 2023)
   ========================================================================== */
window.careerData = {
    name: "Licenciatura en Administración de Empresas",
    code: "ADE-2023",
    totalUV: 168, 
    curriculum: {
        "1": [
            { id: "pINAN-1", name: "Informática Aplicada a los Negocios", uv: 4, prereq: ["Bachillerato"], domain: "Tech" },
            { id: "vLFG1-2", name: "Liderazgo y Funciones Gerenciales I", uv: 3, prereq: ["Bachillerato"], domain: "Gerencia" },
            { id: "sMATE-5", name: "Matemática", uv: 4, prereq: ["Bachillerato"], domain: "Numeros" },
            { id: "sCOF1-3", name: "Contabilidad Financiera I", uv: 4, prereq: ["Bachillerato"], domain: "Finanzas" },
            { id: "vSOCI-6", name: "Sociología", uv: 3, prereq: ["Bachillerato"], domain: "Social" }
        ],
        "2": [
            { id: "sING1-7", name: "Inglés I", uv: 4, prereq: ["Bachillerato"], domain: "Idiomas" },
            { id: "sLFG2-8", name: "Liderazgo y Funciones Gerenciales II", uv: 4, prereq: ["vLFG1-2"], domain: "Gerencia" },
            { id: "sPRGE-4", name: "Principios Generales de Economía", uv: 4, prereq: ["Bachillerato"], domain: "Economia" },
            { id: "sCOF2-9", name: "Contabilidad Financiera II", uv: 4, prereq: ["sCOF1-3"], domain: "Finanzas" }
        ],
        "3": [
            { id: "sING2-12", name: "Inglés II", uv: 4, prereq: ["sING1-7"], domain: "Idiomas" },
            { id: "vMER1-38", name: "Mercadotecnia", uv: 4, prereq: ["sLFG2-8"], domain: "Mercadeo" },
            { id: "sMICR-24", name: "Microeconomía", uv: 4, prereq: ["sPRGE-4"], domain: "Economia" },
            { id: "vLEAE-13", name: "Legislación Aplicada a la Empresa", uv: 4, prereq: ["sPRGE-4"], domain: "Legal" }
        ],
        "4": [
            { id: "sESTD-17", name: "Estadística", uv: 4, prereq: ["sMICR-24"], domain: "Numeros" },
            { id: "sRESE-45", name: "Responsabilidad Social Estratégica", uv: 4, prereq: ["vMER1-38"], domain: "Gerencia" },
            { id: "sMACR-29", name: "Macroeconomía", uv: 4, prereq: ["sMICR-24"], domain: "Economia" },
            { id: "sCOC1-16", name: "Contabilidad de Costos I", uv: 4, prereq: ["sCOF2-9"], domain: "Finanzas" },
            { id: "sMAFI-11", name: "Matemática Financiera", uv: 4, prereq: ["sMATE-5"], domain: "Numeros" }
        ],
        "5": [
            { id: "sESAN-22", name: "Estadística Aplicada a los Negocios", uv: 4, prereq: ["sESTD-17"], domain: "Numeros" },
            { id: "sSYAC-3", name: "Servicio y Atención al Cliente", uv: 4, prereq: ["sRESE-45"], domain: "Mercadeo" },
            { id: "vPSGE-21", name: "Psicología General", uv: 4, prereq: ["vSOCI-6"], domain: "Social" },
            { id: "sCOC2-25", name: "Contabilidad de Costos II", uv: 4, prereq: ["sCOC1-16"], domain: "Finanzas" }
        ],
        "6": [
            { id: "sMEDI-37", name: "Metodología de la Investigación", uv: 4, prereq: ["sESAN-22"], domain: "Investigacion" },
            { id: "pADEF-16", name: "Administración de Empresas Familiares", uv: 4, prereq: ["sRESE-45"], domain: "Gerencia" },
            { id: "sADF1-26", name: "Administración Financiera I", uv: 4, prereq: ["sCOC2-25"], domain: "Finanzas" },
            { id: "sAIEF-18", name: "Análisis e Interpretación de EE.FF.", uv: 4, prereq: ["sCOC2-25"], domain: "Finanzas" },
            { id: "vFIEE-10", name: "Filosofía y Ética Empresarial", uv: 4, prereq: ["vPSGE-21"], domain: "Social" }
        ],
        "7": [
            { id: "sADOP-28", name: "Administración de Operaciones", uv: 4, prereq: ["sADF1-26"], domain: "Operaciones" },
            { id: "sINME-12", name: "Investigación de Mercados", uv: 4, prereq: ["sSYAC-3"], domain: "Mercadeo" },
            { id: "sADF2-30", name: "Administración Financiera II", uv: 4, prereq: ["sADF1-26"], domain: "Finanzas" },
            { id: "sPEPV-23", name: "Presupuesto de la Empresa Privada", uv: 4, prereq: ["sAIEF-18"], domain: "Finanzas" }
        ],
        "8": [
            { id: "sEYNE-42", name: "Emprendimiento y Negocios", uv: 4, prereq: ["pADEF-16"], domain: "Gerencia" },
            { id: "vMYCI-35", name: "Mercadeo y Comercio Internacional", uv: 4, prereq: ["sINME-12"], domain: "Mercadeo" },
            { id: "sOYME-34", name: "Organización y Métodos", uv: 4, prereq: ["sADOP-28"], domain: "Operaciones" },
            { id: "sGTHU-29", name: "Gestión del Talento Humano", uv: 4, prereq: ["pADEF-16"], domain: "RRHH" },
            { id: "sMECA-45", name: "Mercado de Capitales", uv: 4, prereq: ["sPEPV-23"], domain: "Finanzas" }
        ],
        "9": [
            { id: "pSIEM-37", name: "Simulación Empresarial", uv: 5, prereq: ["sMECA-45"], domain: "Gerencia" },
            { id: "sGDCV-13", name: "Gerencia de Compras y Ventas", uv: 5, prereq: ["vMYCI-35"], domain: "Mercadeo" },
            { id: "sGECA-39", name: "Gestión de la Calidad", uv: 4, prereq: ["sADOP-28"], domain: "Operaciones" },
            { id: "sCOGE-40", name: "Control de Gestión", uv: 5, prereq: ["sADF2-30"], domain: "Gerencia" }
        ],
        "10": [
            { id: "sINNE-43", name: "Inteligencia de Negocios", uv: 5, prereq: ["pSIEM-37"], domain: "Tech" },
            { id: "sDHGE-42", name: "Desarrollo de Habilidades Gerenciales", uv: 5, prereq: ["sGDCV-13"], domain: "RRHH" },
            { id: "pCOEM-43", name: "Consultoría Empresarial", uv: 4, prereq: ["sEYNE-42"], domain: "Gerencia" },
            { id: "pFYEP-34", name: "Formulación y Evaluación de Proyectos", uv: 4, prereq: ["sGECA-39"], domain: "Gerencia" },
            { id: "sDIES-45", name: "Dirección Estratégica", uv: 5, prereq: ["sGECA-39"], domain: "Gerencia" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "Gerencia": "Alta Gerencia",
    "Finanzas": "Finanzas y Contabilidad",
    "Economia": "Economía",
    "Mercadeo": "Mercadeo",
    "Operaciones": "Operaciones y Calidad",
    "RRHH": "Talento Humano",
    "Numeros": "Ciencias Numéricas",
    "Social": "Ciencias Sociales",
    "Tech": "Tecnología y BI",
    "Idiomas": "Idiomas",
    "Legal": "Marco Legal",
    "Investigacion": "Investigación"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "Gerencia": "briefcase",           
    "Finanzas": "badge-dollar-sign",   
    "Economia": "trending-up",         
    "Mercadeo": "megaphone",           
    "Operaciones": "settings-2",       
    "RRHH": "users-2",                 
    "Numeros": "calculator",           
    "Social": "book-open",             
    "Tech": "bar-chart-big",           
    "Idiomas": "languages",            
    "Legal": "scale",                  
    "Investigacion": "search"          
};