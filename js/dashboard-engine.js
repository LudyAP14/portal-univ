/* ==========================================================================
   DASHBOARD ENGINE (MASTER VERSION: VERTICAL ID CARD - CLEAN LAYOUT)
   ========================================================================== */

let currentUser = null;
let currentCurriculumState = null;
let allCourses = [];
let isProcessingClick = false;
let confettiInterval = null; 
let activeFilter = 'all'; 
let calculatedTotalUV = 0; 

function initDashboard(userEmail) {
    currentUser = userEmail;
    if (!window.careerData) { alert("Error: No hay datos de carrera."); return; }

    document.getElementById('dashboard-user').textContent = userEmail.split('@')[0].toUpperCase();
    
    loadUserProgress();
    
    createFloatingTipButton();
    injectFilterBar();
    injectReportButton(); 
    
    updateInterface();
    setupEventListeners();
    console.log(`Nexus OS iniciado para: ${window.careerData.name}. Total UV Real: ${calculatedTotalUV}`);
}

function loadUserProgress() {
    const storageKey = `nexus_data_${currentUser}_${window.careerData.code}`;
    const savedData = localStorage.getItem(storageKey);
    
    let baseCurriculum = JSON.parse(JSON.stringify(window.careerData.curriculum));
    
    if (savedData) {
        const savedState = JSON.parse(savedData);
        for (const cycle in baseCurriculum) {
            baseCurriculum[cycle].forEach(course => {
                let savedCourse = null;
                for(const savedCycle in savedState) {
                    const found = savedState[savedCycle].find(sc => sc.id === course.id);
                    if(found) { savedCourse = found; break; }
                }
                if (savedCourse && savedCourse.approved) {
                    course.approved = true;
                }
            });
        }
    }
    
    currentCurriculumState = baseCurriculum;
    allCourses = Object.values(currentCurriculumState).flat();
    calculatedTotalUV = allCourses.reduce((sum, course) => sum + course.uv, 0);
}

function saveUserProgress() {
    const storageKey = `nexus_data_${currentUser}_${window.careerData.code}`;
    localStorage.setItem(storageKey, JSON.stringify(currentCurriculumState));
}

// --- GENERADOR DE CREDENCIAL VERTICAL (LIMPIA) ---
function injectReportButton() {
    const sidebarFooter = document.querySelector('#sidebar .border-t');
    if (sidebarFooter) {
        const printBtn = document.createElement('button');
        printBtn.className = "w-full mb-2 h-10 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 transition-all flex items-center justify-center gap-2 group";
        printBtn.innerHTML = `<i data-lucide="id-card" class="w-4 h-4 group-hover:text-neon-c"></i><span class="sidebar-text text-xs font-mono font-bold">VER CREDENCIAL</span>`;
        printBtn.onclick = () => showDigitalCredential();
        
        sidebarFooter.insertBefore(printBtn, sidebarFooter.firstChild);
    }
}

function showDigitalCredential() {
    // 1. Datos
    const totalUVs = calculateApprovedUVs();
    const maxUVs = calculatedTotalUV;
    const percent = maxUVs > 0 ? ((totalUVs / maxUVs) * 100).toFixed(1) : 0;
    const percentValue = parseFloat(percent);
    const date = new Date().toLocaleDateString('es-SV', { year: 'numeric', month: '2-digit', day: '2-digit' });

    // 2. Rango
    let rankText = "INICIANDO";
    let rankColor = "#9ca3af"; 

    if (percentValue > 0 && percentValue <= 20) { rankText = "NOVATO"; rankColor = "#60a5fa"; } 
    else if (percentValue > 20 && percentValue <= 50) { rankText = "APRENDIZ"; rankColor = "#facc15"; } 
    else if (percentValue > 50 && percentValue <= 85) { rankText = "AVANZADO"; rankColor = "#fb923c"; } 
    else if (percentValue > 85 && percentValue < 100) { rankText = "ELITE"; rankColor = "#f87171"; } 
    else if (percentValue >= 100) { rankText = "MASTER"; rankColor = "#06b6d4"; } 

    // 3. HTML VERTICAL AJUSTADO (Sin espacios extra)
    const cardHTML = `
        <div class="relative w-full mx-auto bg-[#0a0a0c] border border-white/20 rounded-xl overflow-hidden shadow-2xl flex flex-col gap-0 select-none">
            <div class="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-neon-p/20 to-transparent"></div>
            
            <div class="relative z-10 p-5 flex flex-col items-center gap-3">
                
                <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-neon-p to-blue-600 flex items-center justify-center shadow-lg mb-1">
                    <i data-lucide="cpu" class="w-7 h-7 text-white"></i>
                </div>
                
                <div class="text-center mb-1">
                    <h3 class="text-white font-bold tracking-[0.2em] text-sm">NEXUS ID</h3>
                    <p class="text-[9px] text-gray-500 font-mono">CREDENCIAL DIGITAL</p>
                </div>

                <div class="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                    <h2 class="text-lg font-bold text-white uppercase leading-tight truncate px-2">${currentUser.split('@')[0]}</h2>
                    <p class="text-[9px] text-neon-c font-mono tracking-widest uppercase mt-1 truncate px-2">${window.careerData.name}</p>
                </div>

                <div class="w-full grid grid-cols-2 gap-2">
                    <div class="bg-black/40 rounded-lg p-2 text-center border border-white/5">
                        <p class="text-[8px] text-gray-500 uppercase font-bold">Progreso</p>
                        <p class="text-xl font-black text-white">${percent}%</p>
                    </div>
                    <div class="bg-black/40 rounded-lg p-2 text-center border border-white/5">
                        <p class="text-[8px] text-gray-500 uppercase font-bold">Unidades</p>
                        <p class="text-sm font-bold text-white mt-1.5">${totalUVs} / ${maxUVs}</p>
                    </div>
                </div>

                <div class="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-center">
                    <p class="text-[8px] text-gray-500 uppercase font-bold mb-1">Rango Actual</p>
                    <p class="text-sm font-black tracking-widest" style="color: ${rankColor}; text-shadow: 0 0 10px ${rankColor}40;">${rankText}</p>
                </div>

                <div class="w-full mt-2 pt-3 border-t border-dashed border-white/10 flex justify-between items-end">
                    <span class="text-[8px] text-gray-600 font-mono uppercase">FECHA: ${date}</span>
                    <span class="text-[8px] text-gray-700 font-mono">NEXUS SYSTEM v2.0</span>
                </div>
            </div>
        </div>
        
        <div class="text-center mt-3">
            <p class="text-[10px] text-gray-500">Captura la pantalla para guardar</p>
        </div>
    `;

    // 4. Mostrar Modal (Limpiando padding extra del modal original si es posible, o inyectando limpio)
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    const modalTitle = document.getElementById('modal-title');
    const iconContainer = document.getElementById('modal-icon-container');
    const btnConfirm = document.getElementById('modal-confirm-btn');
    const btnCancel = document.getElementById('modal-cancel-btn');

    // Limpiamos elementos del modal por defecto para ganar espacio
    modalTitle.innerText = "";
    modalTitle.style.display = "none"; // Ocultar para quitar margen
    iconContainer.innerHTML = "";
    iconContainer.style.display = "none"; // Ocultar para quitar margen
    
    // Inyectamos la tarjeta
    modalBody.innerHTML = cardHTML;
    
    // Botón
    btnConfirm.innerText = "CERRAR";
    btnCancel.classList.add('hidden');
    
    btnConfirm.onclick = () => {
        modal.classList.add('hidden');
        // Restaurar estilos del modal para otras alertas
        setTimeout(() => {
            modalTitle.style.display = "block";
            iconContainer.style.display = "flex";
        }, 300);
    };
    
    modal.classList.remove('hidden');
    if(window.lucide) lucide.createIcons();
}

// --- FILTROS INTELIGENTES ---
function injectFilterBar() {
    const mainContainer = document.querySelector('main > div'); 
    const gridContainer = document.getElementById('curriculum-grid');
    
    if (mainContainer && gridContainer && !document.getElementById('filter-bar')) {
        const filterContainer = document.createElement('div');
        filterContainer.id = 'filter-bar';
        filterContainer.className = "flex flex-wrap gap-3 mb-8 animate-fade-in";
        filterContainer.innerHTML = `
            <button onclick="setFilter('all')" id="btn-filter-all" class="filter-btn active px-4 py-2 rounded-lg text-xs font-bold font-mono border transition-all duration-300 flex items-center gap-2">
                <i data-lucide="grid" class="w-3 h-3"></i> TODAS
            </button>
            <button onclick="setFilter('pending')" id="btn-filter-pending" class="filter-btn px-4 py-2 rounded-lg text-xs font-bold font-mono border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300 flex items-center gap-2">
                <i data-lucide="circle" class="w-3 h-3"></i> PENDIENTES
            </button>
            <button onclick="setFilter('approved')" id="btn-filter-approved" class="filter-btn px-4 py-2 rounded-lg text-xs font-bold font-mono border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300 flex items-center gap-2">
                <i data-lucide="check-circle-2" class="w-3 h-3"></i> APROBADAS
            </button>
        `;
        mainContainer.insertBefore(filterContainer, gridContainer);
    }
}

window.setFilter = function(filterType) {
    activeFilter = filterType;
    const buttons = {
        'all': document.getElementById('btn-filter-all'),
        'pending': document.getElementById('btn-filter-pending'),
        'approved': document.getElementById('btn-filter-approved')
    };
    
    Object.values(buttons).forEach(btn => {
        if(btn) btn.className = "filter-btn px-4 py-2 rounded-lg text-xs font-bold font-mono border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300 flex items-center gap-2";
    });
    
    const activeBtn = buttons[filterType];
    if(activeBtn) {
        activeBtn.className = "filter-btn active px-4 py-2 rounded-lg text-xs font-bold font-mono border border-neon-c/50 bg-neon-c/10 text-neon-c shadow-[0_0_10px_rgba(6,182,212,0.2)] transition-all duration-300 flex items-center gap-2";
    }
    renderCurriculumGrid();
}

// --- RENDERIZADO ---
function renderCurriculumGrid() {
    const grid = document.getElementById('curriculum-grid');
    const searchTerm = document.getElementById('search-input')?.value.toLowerCase() || '';
    grid.innerHTML = '';
    
    let hasResults = false;

    Object.keys(currentCurriculumState).sort((a,b) => a-b).forEach(cycle => {
        let coursesInCycle = currentCurriculumState[cycle].filter(c => 
            c.name.toLowerCase().includes(searchTerm) || c.id.toLowerCase().includes(searchTerm)
        );

        if (activeFilter === 'approved') {
            coursesInCycle = coursesInCycle.filter(c => c.approved);
        } else if (activeFilter === 'pending') {
            coursesInCycle = coursesInCycle.filter(c => !c.approved);
        }

        if (coursesInCycle.length > 0) {
            hasResults = true;
            const section = document.createElement('div');
            section.innerHTML = `
                <div class="flex items-center gap-4 mb-8 pl-1 animate-fade-in">
                    <div class="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm font-mono text-gray-300 shadow-lg flex items-center gap-2">
                        <span class="w-2 h-2 rounded-full bg-neon-c animate-pulse"></span>
                        CICLO <span class="text-white font-bold">${cycle.toString().padStart(2, '0')}</span>
                    </div>
                    <div class="h-px flex-grow bg-gradient-to-r from-white/10 to-transparent"></div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-1">
                    ${coursesInCycle.map(createCourseCardHTML).join('')}
                </div>
            `;
            grid.appendChild(section);
        }
    });

    if (!hasResults) {
        let emptyMsg = "No se encontraron materias.";
        let emptyIcon = "search-x";
        
        if (activeFilter === 'approved') {
            emptyMsg = "Aún no has aprobado materias en esta selección.";
            emptyIcon = "clipboard-list";
        } else if (activeFilter === 'pending' && calculateApprovedUVs() > 0) {
            emptyMsg = "¡Increíble! No tienes materias pendientes aquí.";
            emptyIcon = "party-popper";
        }

        grid.innerHTML = `
            <div class="flex flex-col items-center justify-center py-20 opacity-50 animate-fade-in">
                <i data-lucide="${emptyIcon}" class="w-16 h-16 text-gray-600 mb-4"></i>
                <p class="text-gray-400 font-mono text-sm">${emptyMsg}</p>
            </div>
        `;
    }
    
    if(window.lucide) lucide.createIcons();
}

function createCourseCardHTML(course) {
    let cardClass, badgeClass, iconColor, clickAttr;
    const iconName = getCourseIcon(course.domain);

    if (course.status === 'approved') {
        cardClass = 'state-approved';
        badgeClass = 'bg-neon-p/20 text-neon-c border border-neon-p/50';
        iconColor = 'text-neon-c';
        clickAttr = `onclick="handleCourseClick('${course.id}')"`;
    } else if (course.status === 'available') {
        cardClass = 'state-available'; 
        badgeClass = 'bg-white/10 text-white border border-white/20';
        iconColor = 'text-white';
        clickAttr = `onclick="handleCourseClick('${course.id}')"`;
    } else {
        cardClass = 'state-locked';
        badgeClass = 'bg-gray-800 text-gray-500 border border-gray-700';
        iconColor = 'text-gray-600';
        clickAttr = `onclick="showModal('BLOQUEADO', 'No puedes cursar esta materia.<br>Requisitos pendientes.', 'error')"`;
    }

    const prereqHtml = course.prereq.filter(p => p !== "Bachillerato").map(req => {
        let isMet = false, label = req;
        if (req.includes("-UV")) { isMet = calculateApprovedUVs() >= parseInt(req); } 
        else { const pCourse = allCourses.find(c => c.id === req); isMet = pCourse?.approved || false; label = req.split('-')[0]; }
        const pClass = isMet ? 'text-neon-c border-neon-c/30 bg-neon-c/5' : 'text-red-400 border-red-500/30 bg-red-500/5';
        return `<span class="text-[9px] font-mono border ${pClass} px-1.5 py-0.5 rounded ml-1">${label}</span>`;
    }).join('');

    return `
        <div id="course-${course.id}" 
             class="course-card ${cardClass} group relative animate-fade-in transition-all duration-300" 
             ${clickAttr} 
             onmouseenter="highlightPrerequisites('${course.id}')"
             onmouseleave="removeHighlight('${course.id}')"
             onmousemove="tiltCard(event, this)">
             
            <div class="flex justify-between items-start mb-2 pointer-events-none">
                <span class="text-[10px] font-mono text-gray-500 font-bold bg-black/40 px-2 py-0.5 rounded tracking-widest border border-white/5">${course.id.split('-')[0]}</span>
                <i data-lucide="${iconName}" class="w-5 h-5 ${iconColor} transition-transform group-hover:scale-110"></i>
            </div>
            <h4 class="text-base font-bold text-gray-200 group-hover:text-white leading-tight mb-4 pointer-events-none transition-colors">${course.name}</h4>
            <div class="flex justify-between items-end pt-3 border-t border-white/5 mt-auto pointer-events-none">
                <span class="text-xs font-bold px-2 py-1 rounded font-mono ${badgeClass}">${course.uv} UV</span>
                <div class="flex flex-wrap justify-end max-w-[60%] gap-y-1">${prereqHtml}</div>
            </div>
        </div>`;
}

// --- CÁLCULOS ---
function calculateApprovedUVs() {
    return allCourses.reduce((total, course) => course.approved ? total + course.uv : total, 0);
}

function checkPrerequisites(course) {
    const approvedUVs = calculateApprovedUVs();
    if (course.prereq.length === 1 && course.prereq[0] === "Bachillerato") return true;

    for (const req of course.prereq) {
        if (req === "Bachillerato") continue;
        if (req.includes("-UV")) {
            const reqUV = parseInt(req.split('-')[0]);
            if (approvedUVs < reqUV) return false;
            continue;
        }
        const prereqCourse = allCourses.find(c => c.id === req);
        if (!prereqCourse || !prereqCourse.approved) return false;
    }
    return true;
}

function recalculateStatuses() {
    allCourses.forEach(course => {
        if (course.approved) {
            course.status = 'approved';
        } else {
            course.status = checkPrerequisites(course) ? 'available' : 'locked';
        }
    });
}

function updateInterface() {
    recalculateStatuses();
    renderCurriculumGrid(); 
    updateSidebarStats();
    updateHeroProgressBar(); 
    saveUserProgress();
    if(window.lucide) lucide.createIcons();
}

function getCourseIcon(domain) {
    if (window.domainIcons && window.domainIcons[domain]) return window.domainIcons[domain];
    return "file-text"; 
}

// --- BARRA DE PROGRESO Y RANGOS ---
function updateHeroProgressBar() {
    const totalUVs = calculateApprovedUVs();
    const maxUVs = calculatedTotalUV; 
    const percent = maxUVs > 0 ? ((totalUVs / maxUVs) * 100).toFixed(1) : 0;
    const percentValue = parseFloat(percent);
    
    document.getElementById('hero-percent').innerText = `${percent}%`;
    document.getElementById('hero-fraction').innerText = `${totalUVs} UV / ${maxUVs} UV`;
    document.getElementById('hero-bar').style.width = `${percent}%`;

    // Sistema de Rangos
    const rankLabel = document.querySelector('#hero-percent').previousElementSibling?.querySelector('span');
    if (rankLabel) {
        let rankText = "INICIANDO SISTEMA...";
        let rankColor = "text-gray-400"; 

        if (percentValue > 0 && percentValue <= 20) {
            rankText = "🔹 INICIANDO CARGA ACADÉMICA";
            rankColor = "text-blue-400";
        } else if (percentValue > 20 && percentValue <= 50) {
            rankText = "⚡ CARGANDO MÓDULOS BÁSICOS";
            rankColor = "text-yellow-400";
        } else if (percentValue > 50 && percentValue <= 85) {
            rankText = "🚀 PROCESANDO CONOCIMIENTO";
            rankColor = "text-orange-400";
        } else if (percentValue > 85 && percentValue < 100) {
            rankText = "🔥 OPTIMIZANDO PERFIL PROFESIONAL";
            rankColor = "text-red-400";
        } else if (percentValue >= 100) {
            rankText = "👑 SISTEMA COMPLETADO (MASTER)";
            rankColor = "text-neon-c"; 
        }
        rankLabel.innerText = rankText;
        rankLabel.className = `text-[10px] md:text-xs font-mono tracking-widest transition-colors duration-500 ${rankColor}`;
    }

    updateTipVisibility(percentValue);
}

// --- INTERACCIÓN CLICK ---
window.handleCourseClick = async function(id) {
    if (isProcessingClick) return;
    let targetCourse = null;
    for (const cycle in currentCurriculumState) {
        const found = currentCurriculumState[cycle].find(c => c.id === id);
        if (found) { targetCourse = found; break; }
    }
    if (!targetCourse || targetCourse.status === 'locked') return;

    if (targetCourse.approved) {
        showConfirmModal('DESMARCAR', `¿Retirar la materia <strong>${targetCourse.name}</strong>?`, () => {
            targetCourse.approved = false;
            updateInterface(); 
        }, "SÍ, RETIRAR", "CANCELAR");
        return;
    }

    isProcessingClick = true;
    const card = document.getElementById(`course-${id}`);
    const overlay = document.createElement('div');
    overlay.className = 'loading-overlay';
    overlay.innerHTML = `<div class="spinner"></div>`;
    card.appendChild(overlay);

    await new Promise(r => setTimeout(r, 400)); 

    targetCourse.approved = true;
    
    if(window.confetti) {
        const rect = card.getBoundingClientRect();
        const x = (rect.left + rect.width / 2) / window.innerWidth;
        const y = (rect.top + rect.height / 2) / window.innerHeight;
        const pColor = getComputedStyle(document.documentElement).getPropertyValue('--neon-p').trim() || '#a855f7';
        const cColor = getComputedStyle(document.documentElement).getPropertyValue('--neon-c').trim() || '#06b6d4';
        
        confetti({
            particleCount: 30, spread: 50, origin: { x, y },
            colors: ['#ffffff', pColor, cColor],
            disableForReducedMotion: true, zIndex: 100
        });
    }

    updateInterface(); 

    const totalUVs = calculateApprovedUVs();
    const maxUVs = calculatedTotalUV; 

    if (totalUVs >= maxUVs) {
        triggerGraduationCelebration();
    } else {
        showModal('APROBADA', `Materia completada: <br><strong style="color:var(--neon-c)">${targetCourse.name}</strong>`, 'success');
    }
    
    isProcessingClick = false;
};

// --- SECUENCIA DE GRADUACIÓN (PERFECTA) ---
function completeAllSubjects() {
    allCourses.forEach(c => c.approved = true);
    updateInterface();
    triggerGraduationCelebration();
}

function triggerGraduationCelebration() {
    // 1. Confeti
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 100, zIndex: 300 };
    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    if (confettiInterval) clearInterval(confettiInterval);

    confettiInterval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(confettiInterval);
        const particleCount = 50 * (timeLeft / duration);
        const pColor = getComputedStyle(document.documentElement).getPropertyValue('--neon-p').trim();
        const cColor = getComputedStyle(document.documentElement).getPropertyValue('--neon-c').trim();
        if(window.confetti) {
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: ['#FFF', pColor] }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: ['#FFF', cColor] }));
        }
    }, 250);

    // 2. Modal Inicial
    setTimeout(() => {
        showModalCustomGraduation();
    }, 600);
}

function showModalCustomGraduation() {
    const modalBody = document.getElementById('modal-body');
    const modalTitle = document.getElementById('modal-title');
    const iconContainer = document.getElementById('modal-icon-container');
    const btnConfirm = document.getElementById('modal-confirm-btn');
    const btnCancel = document.getElementById('modal-cancel-btn');
    const modal = document.getElementById('modal');

    modalTitle.innerHTML = `<span style="color: var(--neon-c); font-size: 1.5rem; text-shadow: 0 0 20px var(--neon-c);">¡GRADUADO!</span>`;
    modalBody.innerHTML = `
        <div class="flex flex-col items-center gap-4 animate-fade-in">
            <p class="text-lg text-white">Felicidades, <strong>${currentUser.split('@')[0].toUpperCase()}</strong></p>
            <div class="p-4 rounded-lg bg-white/5 border border-white/10 w-full text-center shadow-lg transform transition-transform hover:scale-105">
                <p class="text-sm text-gray-400 mb-1">Has completado el plan de estudios de:</p>
                <p class="text-xl font-bold font-mono text-[var(--neon-p)]">${window.careerData.name}</p>
            </div>
            <p class="text-xs text-gray-500">Todo el esfuerzo ha valido la pena. ¡Bienvenido al mundo profesional!</p>
        </div>
    `;
    iconContainer.innerHTML = `<i data-lucide="trophy" class="w-16 h-16 text-yellow-400 animate-bounce"></i>`;
    
    btnConfirm.innerText = "¡LO LOGRAMOS!";
    btnCancel.classList.add('hidden'); 
    
    const innerModal = modal.querySelector('div.bg-\\[\\#1e3a8a\\]') || modal.querySelector('div.bg-\\[\\#0b1121\\]') || modal.querySelector('div.rounded-xl');
    if(innerModal) innerModal.style.borderColor = 'var(--neon-c)';

    btnConfirm.onclick = () => {
        // Cierre y Fin de Confeti
        modal.classList.add('hidden');
        clearInterval(confettiInterval);
        
        // Espera 4 segundos y muestra mensaje final
        setTimeout(() => {
            showModal(
                '¡CARRERA COMPLETADA!',
                'Ya se completó todo tu malla curricular seguirá disponible con todo tu progreso marcado.',
                'info',
                'OKEY, MUCHAS GRACIAS'
            );
        }, 4000);
    };
    
    modal.classList.remove('hidden');
    if(window.lucide) lucide.createIcons();
}

function updateSidebarStats() {
    const kpiContainer = document.getElementById('kpi-container');
    const statsArea = document.getElementById('stats-area');
    const totalSubjects = allCourses.length;
    const approvedSubjects = allCourses.filter(c => c.approved).length;
    const pendingSubjects = totalSubjects - approvedSubjects;

    kpiContainer.innerHTML = `
        <div class="sidebar-header-text text-[10px] font-bold text-gray-500 px-1 uppercase tracking-[0.15em] mb-2 pl-2 border-l-2 border-neon-p">Estado</div>
        <div class="kpi-grid grid grid-cols-3 gap-2">
            <div class="p-2 rounded-xl border border-white/5 bg-white/5 text-center group flex flex-col justify-center min-h-[60px]">
                <span class="text-xl font-black text-green-400 block leading-none mb-1">${approvedSubjects}</span>
                <span class="text-[7px] text-gray-400 font-mono uppercase tracking-tighter">APROBADAS</span>
            </div>
            <div class="p-2 rounded-xl border border-white/5 bg-white/5 text-center group flex flex-col justify-center min-h-[60px]">
                <span class="text-xl font-black text-orange-400 block leading-none mb-1">${pendingSubjects}</span>
                <span class="text-[7px] text-gray-400 font-mono uppercase tracking-tighter">PENDIENTES</span>
            </div>
            <div class="p-2 rounded-xl border border-white/5 bg-white/5 text-center group flex flex-col justify-center min-h-[60px]">
                <span class="text-xl font-black text-blue-400 block leading-none mb-1">${totalSubjects}</span>
                <span class="text-[7px] text-gray-400 font-mono uppercase tracking-tighter">TOTAL</span>
            </div>
        </div>
    `;

    const counts = {};
    allCourses.forEach(c => {
        if (!counts[c.domain]) counts[c.domain] = { total: 0, approved: 0 };
        counts[c.domain].total++;
        if (c.approved) counts[c.domain].approved++;
    });

    let html = '';
    const translations = window.domainTranslation || {};
    for (const [key, val] of Object.entries(counts)) {
        const displayName = translations[key] || key;
        const icon = getCourseIcon(key);
        html += `
            <div class="menu-item flex items-center justify-between p-3 rounded-xl cursor-pointer group mb-1 w-full hover:bg-white/5">
                <i data-lucide="${icon}" class="sidebar-icon flex-shrink-0 mr-3 w-4 h-4 ${val.approved > 0 ? 'text-white' : 'text-gray-500'}"></i>
                <span class="sidebar-text text-xs font-mono text-gray-400 group-hover:text-white truncate flex-grow text-left">${displayName}</span>
                <span class="sidebar-text text-[9px] font-mono text-gray-600 count-badge bg-black/40 px-2 py-0.5 rounded ml-2 border border-white/5">${val.approved}/${val.total}</span>
            </div>
        `;
    }
    statsArea.innerHTML = html;
}

window.highlightPrerequisites = function(courseId) {
    const course = allCourses.find(c => c.id === courseId);
    if (!course || !course.prereq) return;
    course.prereq.forEach(req => {
        if (req !== "Bachillerato" && !req.includes("-UV")) {
            const el = document.getElementById(`course-${req}`);
            if (el) {
                el.style.transform = "scale(1.05)";
                el.style.borderColor = "var(--neon-alert)";
                el.style.boxShadow = "0 0 20px rgba(239, 68, 68, 0.6)"; 
                el.style.zIndex = "50"; 
            }
        }
    });
}

window.removeHighlight = function(courseId) {
    const course = allCourses.find(c => c.id === courseId);
    if (!course || !course.prereq) return;
    course.prereq.forEach(req => {
        if (req !== "Bachillerato" && !req.includes("-UV")) {
            const el = document.getElementById(`course-${req}`);
            if (el) {
                el.style.transform = "";
                el.style.borderColor = "";
                el.style.boxShadow = "";
                el.style.zIndex = "";
                resetTilt(el); 
            }
        }
    });
}

window.tiltCard = function(e, card) {
    if(card.classList.contains('state-locked')) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y - rect.height/2) / rect.height/2) * -5;
    const ry = ((x - rect.width/2) / rect.width/2) * 5;
    card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
}
window.resetTilt = function(card) { card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale(1)`; }

function createFloatingTipButton() {
    if (document.getElementById('tip-fab-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'tip-fab-btn';
    btn.className = `fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-yellow-400 hover:bg-yellow-400 hover:text-black hover:scale-110 shadow-lg flex items-center justify-center transition-all duration-300 animate-bounce-slow`;
    btn.innerHTML = `<i data-lucide="lightbulb" class="w-6 h-6"></i>`;
    btn.title = "Ver Tip";
    btn.onclick = () => {
        showModal('💡 ATAJO RÁPIDO', 'Si ya aprobaste todas tus materias, <strong>no pierdas tiempo marcando una por una</strong>.<br><br>Simplemente haz <strong>DOBLE CLIC</strong> en el título de tu carrera (arriba a la izquierda) para marcar <strong>todo aprobado</strong> automáticamente.', 'info');
    };
    document.body.appendChild(btn);
}

function updateTipVisibility(percent) {
    const btn = document.getElementById('tip-fab-btn');
    if (!btn) return;
    if (percent >= 100) {
        btn.style.opacity = '0';
        btn.style.pointerEvents = 'none';
        setTimeout(() => btn.remove(), 500);
    } else {
        btn.style.opacity = '1';
        btn.style.pointerEvents = 'auto';
    }
}

function setupEventListeners() {
    document.getElementById('search-input')?.addEventListener('input', renderCurriculumGrid);
    
    document.getElementById('reset-button')?.addEventListener('click', () => {
        showConfirmModal('⚠️ ZONA DE PELIGRO', '¿Estás <strong>100% SEGURO</strong> de reiniciar tu progreso?<br><br>Se borrarán todas las materias aprobadas y esta acción <strong>NO SE PUEDE DESHACER</strong>.', () => {
            const storageKey = `nexus_data_${currentUser}_${window.careerData.code}`;
            localStorage.removeItem(storageKey);
            initDashboard(currentUser); 
        }, "SÍ, BORRAR PROGRESO", "CANCELAR");
    });
    
    const titleHeader = document.querySelector('h1');
    if (titleHeader) {
        titleHeader.style.cursor = "help"; 
        titleHeader.title = "Doble clic para aprobar todo";
        titleHeader.addEventListener('dblclick', () => {
            showConfirmModal('APROBACIÓN AUTOMÁTICA', '¿Deseas marcar <strong>TODAS</strong> las materias como aprobadas?<br><br>Utiliza esta función si ya finalizaste la carrera y quieres registrar tu progreso completo en un solo paso.', () => {
                completeAllSubjects();
            }, "SÍ, APROBAR TODO", "CANCELAR");
        });
    }

    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('main-content');
    
    document.getElementById('toggle-sidebar-btn')?.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        mainContent.classList.toggle('expanded');
    });

    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
        sidebar.classList.add('open-mobile');
        document.getElementById('sidebar').style.transform = 'translateX(0)';
        document.getElementById('mobile-overlay').classList.remove('hidden');
    });

    const closeMobile = () => {
        document.getElementById('sidebar').style.transform = 'translateX(-100%)';
        document.getElementById('mobile-overlay').classList.add('hidden');
    };
    document.getElementById('close-mobile-btn')?.addEventListener('click', closeMobile);
    document.getElementById('mobile-overlay')?.addEventListener('click', closeMobile);
}

// --- MODALES (ALERTAS) ---
function setupModalContent(title, content, type) {
    document.getElementById('modal-title').innerHTML = title;
    document.getElementById('modal-body').innerHTML = content;
    const iconContainer = document.getElementById('modal-icon-container');
    
    let iconHtml = '';
    if(type === 'success') {
        iconHtml = '<i data-lucide="check-circle" class="w-8 h-8 text-green-400"></i>';
    } else if (type === 'error' || type === 'warning') {
        iconHtml = '<i data-lucide="alert-triangle" class="w-8 h-8 text-orange-400"></i>';
    } else {
        iconHtml = '<i data-lucide="info" class="w-8 h-8 text-blue-400"></i>';
    }
    iconContainer.innerHTML = iconHtml;
    if(window.lucide) lucide.createIcons();
}

window.showModal = function(title, content, type = 'info', btnText = "ACEPTAR") {
    setupModalContent(title, content, type);
    const btnConfirm = document.getElementById('modal-confirm-btn');
    const btnCancel = document.getElementById('modal-cancel-btn');
    
    btnConfirm.innerText = btnText;
    btnCancel.classList.add('hidden'); 
    
    btnConfirm.onclick = () => {
        document.getElementById('modal').classList.add('hidden');
    };
    
    document.getElementById('modal').classList.remove('hidden'); 
}

window.showConfirmModal = function(title, content, onConfirmAction, confirmText = "ACEPTAR", cancelText = "CANCELAR") {
    setupModalContent(title, content, 'warning');
    const btnConfirm = document.getElementById('modal-confirm-btn');
    const btnCancel = document.getElementById('modal-cancel-btn');
    
    btnConfirm.innerText = confirmText;
    btnCancel.innerText = cancelText;
    btnCancel.classList.remove('hidden'); 
    
    btnConfirm.onclick = () => { 
        document.getElementById('modal').classList.add('hidden'); 
        onConfirmAction(); 
    };
    btnCancel.onclick = () => { 
        document.getElementById('modal').classList.add('hidden'); 
    };
    document.getElementById('modal').classList.remove('hidden');
}