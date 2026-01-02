/* ==========================================================================
   DATA: LICENCIATURA EN CONTADURÍA PÚBLICA (PLAN 2023)
   ========================================================================== */
window.careerData = {
    name: "Licenciatura en Contaduría Pública",
    code: "CPA-2023",
    totalUV: 168, 
    curriculum: {
        "1": [
            { id: "vIACT-1", name: "Informática aplicada a la contabilidad", uv: 4, prereq: ["Bachillerato"], domain: "Tech" },
            { id: "vLFG1-2", name: "Liderazgo y funciones gerenciales I", uv: 3, prereq: ["Bachillerato"], domain: "Gerencia" },
            { id: "sCOF1-3", name: "Contabilidad financiera I", uv: 4, prereq: ["Bachillerato"], domain: "Contabilidad" },
            { id: "sPRGE-4", name: "Principios generales de economía", uv: 4, prereq: ["Bachillerato"], domain: "Economia" },
            { id: "sMATE-5", name: "Matemática", uv: 4, prereq: ["Bachillerato"], domain: "Numeros" },
            { id: "vSOCI-6", name: "Sociología", uv: 3, prereq: ["Bachillerato"], domain: "Social" }
        ],
        "2": [
            { id: "sING1-7", name: "Inglés I", uv: 4, prereq: ["Bachillerato"], domain: "Idiomas" },
            { id: "sLFG2-8", name: "Liderazgo y funciones gerenciales II", uv: 4, prereq: ["vLFG1-2"], domain: "Gerencia" },
            { id: "sCOF2-9", name: "Contabilidad financiera II", uv: 4, prereq: ["sCOF1-3"], domain: "Contabilidad" },
            { id: "vFIEE-10", name: "Filosofía y ética empresarial", uv: 4, prereq: ["Bachillerato"], domain: "Social" },
            { id: "sMAFI-11", name: "Matemática financiera", uv: 4, prereq: ["sMATE-5"], domain: "Numeros" }
        ],
        "3": [
            { id: "sING2-12", name: "Inglés II", uv: 4, prereq: ["sING1-7"], domain: "Idiomas" },
            { id: "vLEAE-13", name: "Legislación aplicada a la empresa", uv: 4, prereq: ["sLFG2-8"], domain: "Legal" },
            { id: "sCOF3-14", name: "Contabilidad financiera III", uv: 4, prereq: ["sCOF2-9"], domain: "Contabilidad" },
            { id: "sDET1-15", name: "Derecho tributario I", uv: 4, prereq: ["vFIEE-10"], domain: "Legal" },
            { id: "sCOC1-16", name: "Contabilidad de costos I", uv: 4, prereq: ["sMAFI-11"], domain: "Costos" }
        ],
        "4": [
            { id: "sAIEF-17", name: "Análisis e interpretación de EE.FF.", uv: 4, prereq: ["sCOC1-16"], domain: "Finanzas" },
            { id: "sESTD-17", name: "Estadística", uv: 4, prereq: ["sCOF3-14"], domain: "Numeros" },
            { id: "sCOF4-19", name: "Contabilidad financiera IV", uv: 4, prereq: ["sCOF3-14"], domain: "Contabilidad" },
            { id: "sDET2-20", name: "Derecho tributario II", uv: 4, prereq: ["sDET1-15"], domain: "Legal" }
        ],
        "5": [
            { id: "vPSGE-21", name: "Psicología general", uv: 4, prereq: ["vFIEE-10"], domain: "Social" },
            { id: "sESAN-22", name: "Estadística aplicada a los negocios", uv: 4, prereq: ["sESTD-17"], domain: "Numeros" },
            { id: "sPEPV-23", name: "Presupuesto de la empresa privada", uv: 4, prereq: ["sCOF4-19"], domain: "Finanzas" },
            { id: "sMICR-24", name: "Microeconomía", uv: 4, prereq: ["sPRGE-4"], domain: "Economia" },
            { id: "sCOC2-25", name: "Contabilidad de costos II", uv: 4, prereq: ["sCOC1-16"], domain: "Costos" }
        ],
        "6": [
            { id: "sADF1-26", name: "Administración financiera I", uv: 4, prereq: ["sPEPV-23"], domain: "Finanzas" },
            { id: "sAUD1-27", name: "Auditoría I", uv: 4, prereq: ["sCOC2-25"], domain: "Auditoria" },
            { id: "sCOAG-28", name: "Contabilidad agroindustrial", uv: 4, prereq: ["sCOC2-25"], domain: "Contabilidad" },
            { id: "sMACR-29", name: "Macroeconomía", uv: 4, prereq: ["sMICR-24"], domain: "Economia" }
        ],
        "7": [
            { id: "sADF2-30", name: "Administración financiera II", uv: 4, prereq: ["sADF1-26"], domain: "Finanzas" },
            { id: "sAUD2-31", name: "Auditoría II", uv: 4, prereq: ["sAUD1-27"], domain: "Auditoria" },
            { id: "sCODS-32", name: "Contabilidad de seguros", uv: 4, prereq: ["sCOAG-28"], domain: "Contabilidad" },
            { id: "sLYTA-33", name: "Legislación y tributación aduanera", uv: 4, prereq: ["sDET2-20"], domain: "Legal" }
        ],
        "8": [
            { id: "pFEYP-34", name: "Formulación y evaluación de proyectos", uv: 4, prereq: ["sADF2-30"], domain: "Gerencia" },
            { id: "sAUFI-35", name: "Auditoría fiscal", uv: 4, prereq: ["sAUD2-31"], domain: "Auditoria" },
            { id: "sCOGU-36", name: "Contabilidad gubernamental", uv: 4, prereq: ["sCODS-32"], domain: "Contabilidad" },
            { id: "sMEDI-37", name: "Metodología de la investigación", uv: 4, prereq: ["sPEPV-23"], domain: "Investigacion" }
        ],
        "9": [
            { id: "vMERC-38", name: "Mercadotecnia", uv: 4, prereq: ["pFEYP-34"], domain: "Mercadeo" },
            { id: "sAUSI-39", name: "Auditoría de sistemas", uv: 4, prereq: ["sAUFI-35"], domain: "Auditoria" },
            { id: "sCOEG-40", name: "Contabilidad en el entorno global", uv: 4, prereq: ["sMEDI-37"], domain: "Contabilidad" },
            { id: "sSFIN-41", name: "Sistema financiero", uv: 4, prereq: ["sCOGU-36"], domain: "Finanzas" }
        ],
        "10": [
            { id: "sEYNE-42", name: "Emprendimiento y negocios", uv: 4, prereq: ["vMERC-38"], domain: "Gerencia" },
            { id: "sAGUB-43", name: "Auditoría gubernamental", uv: 4, prereq: ["sAUSI-39"], domain: "Auditoria" },
            { id: "pOYPC-44", name: "Organización y práctica contable", uv: 6, prereq: ["sCOEG-40"], domain: "Contabilidad" },
            { id: "sMECA-45", name: "Mercado de capitales", uv: 4, prereq: ["sSFIN-41"], domain: "Finanzas" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "Contabilidad": "Contabilidad Pura",
    "Auditoria": "Auditoría y Control",
    "Finanzas": "Finanzas Corporativas",
    "Costos": "Costos y Presupuestos",
    "Legal": "Marco Legal y Tributario",
    "Economia": "Economía",
    "Numeros": "Ciencias Numéricas",
    "Gerencia": "Gerencia y Negocios",
    "Tech": "Tecnología Contable",
    "Idiomas": "Idiomas",
    "Social": "Humanidades",
    "Investigacion": "Investigación",
    "Mercadeo": "Mercadeo"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "Contabilidad": "book-open-check", 
    "Auditoria": "file-search",        
    "Finanzas": "landmark",             
    "Costos": "coins",                  
    "Legal": "gavel",                   
    "Economia": "trending-up",          
    "Numeros": "calculator",            
    "Gerencia": "briefcase",            
    "Tech": "laptop-2",                 
    "Idiomas": "languages",             
    "Social": "users",                  
    "Investigacion": "search",          
    "Mercadeo": "store"                 
};