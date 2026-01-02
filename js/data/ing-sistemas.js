/* ==========================================================================
   ARCHIVO DE DATOS: INGENIERÍA EN SISTEMAS
   --------------------------------------------------------------------------
   Este archivo contiene SOLO información estática. No hay lógica compleja.
   Aquí definimos qué materias existen, sus requisitos y sus categorías.
   ========================================================================== */

// 1. TRADUCCIONES DE CATEGORÍAS
// Esto sirve para que en el código usemos "Math" (corto), pero el usuario vea "Matemáticas".
window.domainTranslation = {
    "Math": "Matemáticas", 
    "Code": "Programación", 
    "Data": "Datos/BD", 
    "Network": "Redes",
    "Hardware": "Hardware", 
    "OS": "Sistemas Operativos", 
    "Software": "Ing. Software", 
    "Security": "Ciberseguridad",
    "Business": "Negocios", 
    "AI": "I. Artificial", 
    "Design": "Diseño", 
    "Science": "Ciencias",
    "Humanities": "Humanidades", 
    "Engineering": "Ingeniería"
};

// 2. DATOS DE LA CARRERA
// Aquí guardamos toda la información de la carrera en un objeto global
window.careerData = {
    name: "Ingeniería en Sistemas", // Nombre que saldrá en el título
    code: "K04-ING",                // Código interno
    totalUV: 176,                   // Total de UVs para graduarse (usado para la barra de progreso)
    
    // LA MALLA CURRICULAR
    // Organizada por Ciclos (1, 2, 3...). 
    // Cada materia tiene: ID único, Nombre, UVs, Prerrequisitos (qué materia pasar antes) y el Dominio (Categoría).
    curriculum: {
        1: [ // Ciclo 1
            { id: "SMAT1-1", name: "Matemática I", uv: 4, prereq: ["Bachillerato"], domain: "Math", approved: false },
            { id: "VING-2", name: "Inglés", uv: 4, prereq: ["Bachillerato"], domain: "Humanities", approved: false },
            { id: "VFDP-3", name: "Fundamentos de Programación", uv: 4, prereq: ["Bachillerato"], domain: "Code", approved: false },
            { id: "VLFG-4", name: "Liderazgo y Funciones Gerenciales", uv: 4, prereq: ["Bachillerato"], domain: "Business", approved: false },
            { id: "VOTI-5", name: "Orientación Técnica de Ingeniería", uv: 4, prereq: ["Bachillerato"], domain: "Engineering", approved: false },
            { id: "VPSG-6", name: "Psicología General", uv: 4, prereq: ["Bachillerato"], domain: "Humanities", approved: false },
        ],
        2: [ // Ciclo 2
            { id: "SMAT2-7", name: "Matemática II", uv: 4, prereq: ["SMAT1-1"], domain: "Math", approved: false },
            { id: "SDID-8", name: "Diseño Digital", uv: 4, prereq: ["Bachillerato"], domain: "Design", approved: false },
            { id: "VPOA-9", name: "Programación Orientada a Objetos", uv: 4, prereq: ["VFDP-3"], domain: "Code", approved: false },
            { id: "SSDEM10", name: "Software de Diseño y Edición Multimedia", uv: 4, prereq: ["VOTI-5"], domain: "Design", approved: false },
            { id: "SDBD-11", name: "Diseño de Base de Datos", uv: 4, prereq: ["VFDP-3"], domain: "Data", approved: false },
        ],
        3: [ // Ciclo 3
            { id: "SMAT3-12", name: "Matemática III", uv: 4, prereq: ["SMAT2-7"], domain: "Math", approved: false },
            { id: "SFIS1-13", name: "Fisica I", uv: 4, prereq: ["SMAT2-7"], domain: "Science", approved: false },
            { id: "VPG1-14", name: "Programación I", uv: 4, prereq: ["VPOA-9"], domain: "Code", approved: false },
            { id: "VADS-15", name: "Análisis y Diseño de Sistemas", uv: 4, prereq: ["SDBD-11"], domain: "Software", approved: false },
            { id: "SABD16", name: "Administración de Base de Datos", uv: 4, prereq: ["SDBD-11"], domain: "Data", approved: false },
            { id: "VFEP-17", name: "Filosofía y Ética Profesional", uv: 4, prereq: ["Bachillerato"], domain: "Humanities", approved: false },
        ],
        4: [ // Ciclo 4
            { id: "SMAT4-18", name: "Matemática IV", uv: 4, prereq: ["SMAT3-12"], domain: "Math", approved: false },
            { id: "SFIS2-19", name: "Física II", uv: 4, prereq: ["SFIS1-13"], domain: "Science", approved: false },
            { id: "SPG2-20", name: "Programación II", uv: 4, prereq: ["VPG1-14"], domain: "Code", approved: false },
            { id: "VSOP-21", name: "Sistemas Operativos Propietarios", uv: 4, prereq: ["SSDEM10"], domain: "OS", approved: false },
            { id: "SRD1-22", name: "Redes I", uv: 4, prereq: ["Bachillerato"], domain: "Network", approved: false },
            { id: "VEST-28", name: "Estadística", uv: 4, prereq: ["SMAT2-7"], domain: "Math", approved: false },
        ],
        5: [ // Ciclo 5
            { id: "VGER-23", name: "Gestión Empresarial de Recursos Tecnológicos", uv: 4, prereq: ["VLFG-4"], domain: "Business", approved: false },
            { id: "SFEE-24", name: "Fundamentos de Electricidad y Electrónica", uv: 4, prereq: ["SFIS2-19"], domain: "Hardware", approved: false },
            { id: "SPG3-25", name: "Programación III", uv: 4, prereq: ["SPG2-20"], domain: "Code", approved: false },
            { id: "VSOPL-26", name: "Sistemas Operativos de Libre Distribución", uv: 4, prereq: ["VSOP-21"], domain: "OS", approved: false },
            { id: "SRD2-27", name: "Redes II", uv: 4, prereq: ["SRD1-22"], domain: "Network", approved: false },
        ],
        6: [ // Ciclo 6
            { id: "SSIE-29", name: "Sistemas Expertos", uv: 4, prereq: ["SFEE-24"], domain: "AI", approved: false },
            { id: "SSDI-30", name: "Sistemas Digitales", uv: 4, prereq: ["SFEE-24"], domain: "Hardware", approved: false },
            { id: "SPG4-31", name: "Programación IV", uv: 4, prereq: ["SPG3-25"], domain: "Code", approved: false },
            { id: "SICS-32", name: "Ingeniería de Calidad de Software", uv: 4, prereq: ["SPG3-25"], domain: "Software", approved: false },
            { id: "SMDD-33", name: "Mantenimiento de Dispositivos Digitales", uv: 4, prereq: ["VSOP-21"], domain: "Hardware", approved: false },
        ],
        7: [ // Ciclo 7
            { id: "SADS-34", name: "Auditoría de Sistemas", uv: 4, prereq: ["SICS-32"], domain: "Security", approved: false },
            { id: "SRBT-35", name: "Robótica", uv: 4, prereq: ["SSDI-30"], domain: "AI", approved: false },
            { id: "VDWA-36", name: "Desarrollo WEB y Aplicaciones para Móviles", uv: 4, prereq: ["SPG4-31"], domain: "Code", approved: false },
            { id: "VDSE-37", name: "Desarrollo de Software Empresarial", uv: 4, prereq: ["SICS-32"], domain: "Software", approved: false },
            { id: "SMID-38", name: "Minería de datos", uv: 4, prereq: ["SSIE-29"], domain: "Data", approved: false },
            { id: "VEYN-39", name: "Emprendimiento y Negocios", uv: 4, prereq: ["VLFG-4"], domain: "Business", approved: false },
        ],
        8: [ // Ciclo 8
            { id: "VFEP-40", name: "Formulación y Evaluación de Proyectos", uv: 4, prereq: ["148-UV"], domain: "Business", approved: false }, 
            { id: "VSIG-41", name: "Sistemas de Información Gerencial", uv: 4, prereq: ["148-UV"], domain: "Data", approved: false }, 
            { id: "VAIN-42", name: "Analítica e Inteligencia de Negocios", uv: 4, prereq: ["SMID-38"], domain: "AI", approved: false },
            { id: "SDSR-43", name: "Diseño de Sistemas de Seguridad de Redes de Datos", uv: 4, prereq: ["SRD2-27"], domain: "Security", approved: false },
            { id: "VNDIG-44", name: "Negocios Digitales", uv: 4, prereq: ["VDSE-37"], domain: "Business", approved: false },
        ]
    }
};