/* ==========================================================================
   DATA: LIC. IDIOMA INGLÉS CON ÉNFASIS EN NEGOCIOS DIGITALES (PLAN 2024)
   ========================================================================== */
window.careerData = {
    name: "Licenciatura en Idioma Inglés con Énfasis en Negocios Digitales",
    code: "LIE-2024",
    totalUV: 160, 
    curriculum: {
        "1": [
            { id: "pENG1-01", name: "English I", uv: 4, prereq: ["Bachillerato"], domain: "EnglishCore" },
            { id: "vGIES-02", name: "Spanish Grammar", uv: 4, prereq: ["Bachillerato"], domain: "Grammar" },
            { id: "pLCOE1-03", name: "Listening Comprehension and Oral Expression I", uv: 4, prereq: ["Bachillerato"], domain: "EnglishCore" },
            { id: "vLFG1-2", name: "Leadership and Management Functions", uv: 4, prereq: ["Bachillerato"], domain: "Business" },
            { id: "pINFO-04", name: "Informatics", uv: 4, prereq: ["Bachillerato"], domain: "Tech" }
        ],
        "2": [
            { id: "pENG2-06", name: "English II", uv: 4, prereq: ["pENG1-01"], domain: "EnglishCore" },
            { id: "sIEG-07", name: "Introduction to English Grammar", uv: 4, prereq: ["pENG1-01"], domain: "Grammar" },
            { id: "pLCOE2-08", name: "Listening Comprehension and Oral Expression II", uv: 4, prereq: ["pLCOE1-03"], domain: "EnglishCore" },
            { id: "sIL-09", name: "Introduction to Linguistics", uv: 4, prereq: ["pENG1-01"], domain: "Linguistics" },
            { id: "vPGE-10", name: "General Psychology", uv: 4, prereq: ["Bachillerato"], domain: "Humanidades" }
        ],
        "3": [
            { id: "pENG3-11", name: "English III", uv: 4, prereq: ["pENG2-06"], domain: "EnglishCore" },
            { id: "pBGRA-12", name: "Basic Grammar", uv: 4, prereq: ["sIEG-07"], domain: "Grammar" },
            { id: "sENPP-13", name: "English Pronunciation Principles", uv: 4, prereq: ["pLCOE2-08"], domain: "Linguistics" },
            { id: "vBE-14", name: "Business Ethics", uv: 4, prereq: ["Bachillerato"], domain: "Business" },
            { id: "sMUD-11", name: "Multimedia Design", uv: 4, prereq: ["pINFO-04"], domain: "Tech" }
        ],
        "4": [
            { id: "pENG4-16", name: "English IV", uv: 4, prereq: ["pENG3-11"], domain: "EnglishCore" },
            { id: "pIGRA-17", name: "Intermediate Grammar", uv: 4, prereq: ["pBGRA-12"], domain: "Grammar" },
            { id: "sRCWC1-18", name: "Reading Comprehension and Written Composition I", uv: 4, prereq: ["pENG3-11"], domain: "EnglishCore" },
            { id: "vCCO-39", name: "Corporate Communication", uv: 4, prereq: ["vBE-14"], domain: "Business" },
            { id: "sEST1-19", name: "Statistics", uv: 4, prereq: ["Bachillerato"], domain: "Numeros" }
        ],
        "5": [
            { id: "pENG5-21", name: "English V", uv: 4, prereq: ["pENG4-16"], domain: "EnglishCore" },
            { id: "pAGRA-22", name: "Advanced Grammar", uv: 4, prereq: ["pIGRA-17"], domain: "Grammar" },
            { id: "sRCWC2-23", name: "Reading Comprehension and Written Composition II", uv: 4, prereq: ["sRCWC1-18"], domain: "EnglishCore" },
            { id: "vLEAE-13", name: "Legislation Applied to Business", uv: 4, prereq: ["Bachillerato"], domain: "Legal" },
            { id: "sINRE-25", name: "International Relationships", uv: 4, prereq: ["vCCO-39"], domain: "Business" }
        ],
        "6": [
            { id: "vEGM-26", name: "English Management", uv: 4, prereq: ["pENG5-21"], domain: "Business" },
            { id: "pEGCS-27", name: "English Grammar Complex Structures", uv: 4, prereq: ["pAGRA-22"], domain: "Grammar" },
            { id: "pTRPR-28", name: "Translation Principles", uv: 4, prereq: ["pAGRA-22"], domain: "Translation" },
            { id: "sMKD1-37", name: "Digital Marketing I", uv: 4, prereq: ["sMUD-11"], domain: "Digital" }
        ],
        "7": [
            { id: "vBENG-30", name: "Business English", uv: 4, prereq: ["vEGM-26"], domain: "Business" },
            { id: "vCBES-31", name: "Contrast Between English and Spanish", uv: 4, prereq: ["pAGRA-22"], domain: "Linguistics" },
            { id: "pCOIN-32", name: "Consecutive Interpretation", uv: 4, prereq: ["pTRPR-28"], domain: "Translation" },
            { id: "sINM-33", name: "Market Research", uv: 4, prereq: ["sEST1-19"], domain: "Digital" },
            { id: "sMKD2-40", name: "Digital Marketing II", uv: 4, prereq: ["sMKD1-37"], domain: "Digital" }
        ],
        "8": [
            { id: "pEOEI-35", name: "English Oral and Written Expression", uv: 4, prereq: ["pENG5-21"], domain: "EnglishCore" },
            { id: "sTRTE-36", name: "Translation Techniques", uv: 4, prereq: ["vCBES-31"], domain: "Translation" },
            { id: "pSIIN-37", name: "Simultaneous Interpretation", uv: 4, prereq: ["pCOIN-32"], domain: "Translation" }
        ],
        "9": [
            { id: "sCS-38", name: "Customer Service", uv: 4, prereq: ["vCBES-31"], domain: "Business" },
            { id: "sGTT-39", name: "General Texts Translation", uv: 4, prereq: ["sTRTE-36"], domain: "Translation" },
            { id: "vPIL-42", name: "Private International Law", uv: 4, prereq: ["vLEAE-13"], domain: "Legal" }
        ],
        "10": [
            { id: "sPI-41", name: "Institutional Protocol", uv: 4, prereq: ["vBE-14"], domain: "Business" },
            { id: "sEMPB-42", name: "Bilingual Entrepreneurship", uv: 4, prereq: ["sMKD2-40"], domain: "Business" },
            { id: "sPPR-43", name: "Business Practice", uv: 5, prereq: ["vPIL-42"], domain: "Practica" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "EnglishCore": "Core English",
    "Grammar": "Grammar Structure",
    "Linguistics": "Linguistics",
    "Business": "Business & Management",
    "Digital": "Digital Business",
    "Translation": "Translation & Interpretation",
    "Tech": "Technology",
    "Humanidades": "Humanities",
    "Numeros": "Statistics",
    "Legal": "Legal Framework",
    "Practica": "Professional Practice"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "EnglishCore": "languages",    // Idiomas
    "Grammar": "book-a",           // Libro A
    "Linguistics": "speech",       // Burbuja voz
    "Business": "briefcase",       // Maletín
    "Digital": "globe",            // Mundo digital
    "Translation": "mic-2",        // Micrófono/Interpretación
    "Tech": "laptop",              // Laptop
    "Humanidades": "user",         // Usuario
    "Numeros": "bar-chart",        // Gráfico
    "Legal": "scale",              // Balanza
    "Practica": "star"             // Estrella
};