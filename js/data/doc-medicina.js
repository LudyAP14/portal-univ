/* ==========================================================================
   DATA: DOCTORADO EN MEDICINA (PLAN 2026-2033)
   ========================================================================== */
window.careerData = {
    name: "Doctorado en Medicina",
    code: "MED-2026",
    totalUV: 360, // Aproximado según la densidad de la carrera
    curriculum: {
        "1": [
            { id: "pANAH1-1", name: "Anatomía Humana I", uv: 6, prereq: ["Bachillerato"], domain: "Anatomia" },
            { id: "pFISH1-2", name: "Fisiología Humana I", uv: 5, prereq: ["Bachillerato"], domain: "Fisiologia" },
            { id: "pBIOQ1-3", name: "Bioquímica I", uv: 5, prereq: ["Bachillerato"], domain: "Quimica" },
            { id: "vINGL1-4", name: "Inglés Básico A1", uv: 4, prereq: ["Bachillerato"], domain: "Idiomas" }
        ],
        "2": [
            { id: "pANAH2-5", name: "Anatomía Humana II", uv: 6, prereq: ["pANAH1-1"], domain: "Anatomia" },
            { id: "pFISH2-6", name: "Fisiología Humana II", uv: 5, prereq: ["pFISH1-2"], domain: "Fisiologia" },
            { id: "pBIOQ2-7", name: "Bioquímica II", uv: 5, prereq: ["pBIOQ1-3"], domain: "Quimica" },
            { id: "sAPS1-8", name: "Atención Primaria en Salud I", uv: 4, prereq: ["Bachillerato"], domain: "SaludPublica" }
        ],
        "3": [
            { id: "pMYP1-9", name: "Microbiología y Parasitología I", uv: 5, prereq: ["pBIOQ2-7"], domain: "Biologia" },
            { id: "sPSIC1-10", name: "Psicología I", uv: 4, prereq: ["Bachillerato"], domain: "Psicologia" },
            { id: "vINGL2-11", name: "Inglés Básico A2", uv: 4, prereq: ["vINGL1-4"], domain: "Idiomas" },
            { id: "pINFS-12", name: "Informática para la Salud", uv: 4, prereq: ["Bachillerato"], domain: "Tech" },
            { id: "vFEBI-13", name: "Filosofía y Bioética", uv: 4, prereq: ["Bachillerato"], domain: "Humanidades" }
        ],
        "4": [
            { id: "pMYP2-14", name: "Microbiología y Parasitología II", uv: 5, prereq: ["pMYP1-9"], domain: "Biologia" },
            { id: "sPSIC2-15", name: "Psicología II", uv: 4, prereq: ["sPSIC1-10"], domain: "Psicologia" },
            { id: "sAPS2-16", name: "Atención Primaria en Salud II", uv: 4, prereq: ["sAPS1-8"], domain: "SaludPublica" },
            { id: "sBIOE-17", name: "Bioestadística", uv: 3, prereq: ["pINFS-12"], domain: "Numeros" }
        ],
        "5": [
            { id: "pINMG-18", name: "Inmunología y Genética", uv: 4, prereq: ["pMYP2-14"], domain: "Biologia" },
            { id: "pPAT1-19", name: "Patología I", uv: 5, prereq: ["pANAH2-5", "pFISH2-6"], domain: "Patologia" },
            { id: "vINGL3-20", name: "Inglés Aplicado a Medicina I", uv: 4, prereq: ["vINGL2-11"], domain: "Idiomas" },
            { id: "vETYL-21", name: "Ética y Legislación en Salud", uv: 3, prereq: ["vFEBI-13"], domain: "Legal" }
        ],
        "6": [
            { id: "pNUTH-22", name: "Nutrición Humana y Clínica", uv: 4, prereq: ["pBIOQ2-7"], domain: "Clinica" },
            { id: "pPAT2-23", name: "Patología II", uv: 5, prereq: ["pPAT1-19"], domain: "Patologia" },
            { id: "vINGL4-24", name: "Inglés Aplicado a Medicina II", uv: 4, prereq: ["vINGL3-20"], domain: "Idiomas" },
            { id: "sPPNA-25", name: "Proyección de Primer Nivel", uv: 4, prereq: ["sAPS2-16"], domain: "SaludPublica" }
        ],
        "7": [
            { id: "pIMAG-26", name: "Imagenología", uv: 5, prereq: ["pANAH2-5"], domain: "Tech" },
            { id: "pSEM1-27", name: "Semiología I", uv: 6, prereq: ["pPAT2-23"], domain: "Clinica" },
            { id: "pFAR1-28", name: "Farmacología I", uv: 5, prereq: ["pFISH2-6"], domain: "Farmacia" },
            { id: "vMINV1-29", name: "Metodología de la Inv. I", uv: 4, prereq: ["sBIOE-17"], domain: "Investigacion" }
        ],
        "8": [
            { id: "pSEM2-30", name: "Semiología II", uv: 6, prereq: ["pSEM1-27"], domain: "Clinica" },
            { id: "pFAR2-31", name: "Farmacología II", uv: 5, prereq: ["pFAR1-28"], domain: "Farmacia" },
            { id: "sSINT-32", name: "Salud Integral", uv: 4, prereq: ["sPPNA-25"], domain: "SaludPublica" },
            { id: "sPSNS-33", name: "Proyección en Segundo Nivel", uv: 4, prereq: ["sPPNA-25"], domain: "SaludPublica" }
        ],
        "9": [
            { id: "cCIR1-34", name: "Cirugía I", uv: 8, prereq: ["pSEM2-30"], domain: "Cirugia" },
            { id: "cMED1-35", name: "Medicina Interna I", uv: 8, prereq: ["pSEM2-30"], domain: "Interna" },
            { id: "pICXL-36", name: "Interpretación de Exámenes", uv: 4, prereq: ["pPAT2-23"], domain: "Clinica" },
            { id: "pDER-37", name: "Dermatología", uv: 5, prereq: ["pSEM2-30"], domain: "Clinica" }
        ],
        "10": [
            { id: "cGYOB1-38", name: "Ginecología y Obstetricia I", uv: 8, prereq: ["pSEM2-30"], domain: "Gineco" },
            { id: "cPED1-39", name: "Pediatría I", uv: 8, prereq: ["pSEM2-30"], domain: "Pediatria" },
            { id: "pMEDF-40", name: "Medicina Forense", uv: 4, prereq: ["vETYL-21"], domain: "Legal" },
            { id: "pEPID-41", name: "Epidemiología", uv: 3, prereq: ["sBIOE-17"], domain: "SaludPublica" },
            { id: "vMINV2-42", name: "Metodología de la Inv. II", uv: 4, prereq: ["vMINV1-29"], domain: "Investigacion" }
        ],
        "11": [
            { id: "cGYOB2-43", name: "Ginecología y Obstetricia II", uv: 8, prereq: ["cGYOB1-38"], domain: "Gineco" },
            { id: "cPED2-44", name: "Pediatría II", uv: 8, prereq: ["cPED1-39"], domain: "Pediatria" },
            { id: "pMAM-45", name: "Medicina del Adulto Mayor", uv: 4, prereq: ["cMED1-35"], domain: "Interna" },
            { id: "pMEDT-46", name: "Medicina del Trabajo", uv: 3, prereq: ["sSINT-32"], domain: "SaludPublica" }
        ],
        "12": [
            { id: "cCIR2-48", name: "Cirugía II", uv: 8, prereq: ["cCIR1-34"], domain: "Cirugia" },
            { id: "cMED2-49", name: "Medicina Interna II", uv: 8, prereq: ["cMED1-35"], domain: "Interna" },
            { id: "pPSIQ-50", name: "Psiquiatría", uv: 5, prereq: ["sPSIC2-15"], domain: "Psicologia" },
            { id: "vJOCL-51", name: "Journal Club", uv: 4, prereq: ["vINGL4-24"], domain: "Investigacion" },
            { id: "pSALP-52", name: "Salud Pública", uv: 3, prereq: ["pEPID-41"], domain: "SaludPublica" },
            { id: "vMINV3-47", name: "Metodología de la Inv. III", uv: 4, prereq: ["vMINV2-42"], domain: "Investigacion" }
        ],
        "13": [
            { id: "rCQ-53", name: "Clínica Quirúrgica (Rotado)", uv: 10, prereq: ["cCIR2-48"], domain: "Practica" },
            { id: "rCPED-54", name: "Clínica Pediátrica (Rotado)", uv: 10, prereq: ["cPED2-44"], domain: "Practica" },
            { id: "rCPSI-55", name: "Clínica Psiquiátrica", uv: 5, prereq: ["pPSIQ-50"], domain: "Practica" }
        ],
        "14": [
            { id: "rCGYOB-56", name: "Clínica Ginecología y Obst. (Rotado)", uv: 10, prereq: ["cGYOB2-43"], domain: "Practica" },
            { id: "rCMED-57", name: "Clínica Médica (Rotado)", uv: 10, prereq: ["cMED2-49"], domain: "Practica" },
            { id: "pADMS-58", name: "Administración Sanitaria", uv: 5, prereq: ["pSALP-52"], domain: "Gerencia" }
        ]
    }
};

// Traducciones para la barra lateral
window.domainTranslation = {
    "Anatomia": "Anatomía",
    "Fisiologia": "Fisiología",
    "Quimica": "Bioquímica",
    "Idiomas": "Idiomas",
    "Biologia": "Microbiología/Genética",
    "Psicologia": "Psicología/Psiquiatría",
    "SaludPublica": "Salud Pública",
    "Tech": "Tecnología Médica",
    "Humanidades": "Bioética y Hum.",
    "Numeros": "Bioestadística",
    "Patologia": "Patología",
    "Legal": "Medicina Legal",
    "Clinica": "Ciencias Clínicas",
    "Farmacia": "Farmacología",
    "Investigacion": "Investigación",
    "Cirugia": "Cirugía",
    "Interna": "Medicina Interna",
    "Gineco": "Ginecología",
    "Pediatria": "Pediatría",
    "Gerencia": "Administración",
    "Practica": "Rotaciones Clínicas"
};

// Iconos personalizados (Lucide)
window.domainIcons = {
    "Anatomia": "bone",            // Hueso
    "Fisiologia": "activity",      // Ritmo cardiaco
    "Quimica": "flask-round",      // Matraz
    "Idiomas": "languages",        // Idiomas
    "Biologia": "dna",             // ADN
    "Psicologia": "brain",         // Cerebro
    "SaludPublica": "users",       // Personas
    "Tech": "scan",                // Escáner
    "Humanidades": "heart-handshake", // Ética
    "Numeros": "bar-chart-2",      // Gráfico
    "Patologia": "microscope",     // Microscopio
    "Legal": "scale",              // Balanza
    "Clinica": "stethoscope",      // Estetoscopio
    "Farmacia": "pill",            // Pastilla
    "Investigacion": "file-search",// Archivo
    "Cirugia": "scissors",         // Bisturí/Tijeras
    "Interna": "thermometer",      // Termómetro
    "Gineco": "baby",              // Bebé (o related)
    "Pediatria": "smile",          // Cara feliz
    "Gerencia": "building-2",      // Hospital
    "Practica": "hospital"         // Edificio Hospital
};