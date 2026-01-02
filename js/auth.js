/* ==========================================================================
   MAIN JS (AUTH + UI + CAMPUS TOUR CINEMATIC)
   ========================================================================== */

let targetDestination = '';

// --- 1. EFECTO TYPEWRITER ---
const words = ["FUTURO", "DIGITAL", "GLOBAL", "TUYO"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeElement = document.getElementById('typewriter-text');

function typeEffect() {
    if(!typeElement) return;
    const currentWord = words[wordIndex];
    if (isDeleting) { charIndex--; } else { charIndex++; }
    
    typeElement.textContent = currentWord.substring(0, charIndex);
    
    let speed = isDeleting ? 50 : 150;
    if (!isDeleting && charIndex === currentWord.length) { speed = 2000; isDeleting = true; } 
    else if (isDeleting && charIndex === 0) { isDeleting = false; wordIndex = (wordIndex + 1) % words.length; speed = 500; }
    
    setTimeout(typeEffect, speed);
}

// --- 2. CAMPUS VIRTUAL (ANIMACIÓN MEJORADA) ---
const locations = [
    { 
        title: "CAMPUS", 
        desc: "Infraestructura moderna, laboratorios especializados y áreas verdes diseñadas para potenciar tu experiencia universitaria.", 
        img: "../img/campus.jpg"
    },
    { 
        title: "OFICINAS ADMINISTRATIVAS", 
        desc: "Centro de atención integral para gestionar tus inscripciones, pagos y trámites académicos con agilidad y soporte personalizado.", 
        img: "../img/oficinas-administrativas.jpg"
    },
    { 
        title: "BIBLIOTECA CENTRAL", 
        desc: "Un espacio de silencio y concentración con acceso a millones de libros digitales.", 
        img: "../img/biblioteca.jpg"
    },
    { 
        title: "LABORATORIOS DE SALUD", 
        desc: "Equipos de última generación para que practiques con tecnología real.", 
        img: "../img/laboratorio-salud.jpg" 
    },
    { 
        title: "CENTRO DE CÓMPUTO", 
        desc: "Laboratorios de alto rendimiento equipados con tecnología de punta y software especializado para diseño, programación e investigación.", 
        img: "../img/centro-computo.jpg"
    },
    { 
        title: "ZONA DE DESCANSO", 
        desc: "Áreas verdes diseñadas para despejar la mente y conectar con compañeros.", 
        img: "../img/zona-descanso.jpg" 
    },
    { 
        title: "VISTA AÉREA CAMPUS", 
        desc: "Tu nuevo hogar académico. Una ciudad diseñada para la innovación.", 
        img: "../img/vista-aerea.jpg"
    }
];
let currentLoc = 0;
let isAnimating = false; // Evita clics rápidos que rompan la animación

function preloadImages() {
    locations.forEach(loc => { const img = new Image(); img.src = loc.img; });
}

function openCampusTour() {
    const view = document.getElementById('view-campus');
    const bg = document.getElementById('campus-bg');
    view.classList.remove('hidden');
    bg.classList.add('animate-pan-slow');
    
    // Inicializar estilos de texto para animación
    const elements = [document.getElementById('loc-title'), document.getElementById('loc-desc'), document.getElementById('loc-index')];
    elements.forEach(el => {
        el.style.transition = "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)"; // Curva suave
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
    });

    updateCampusView(true); // true = primera carga
}

function closeCampusTour() {
    document.getElementById('view-campus').classList.add('hidden');
    document.getElementById('campus-bg').classList.remove('animate-pan-slow');
}

function nextLocation() {
    if(isAnimating) return;
    currentLoc = (currentLoc + 1) % locations.length;
    updateCampusView();
}

function prevLocation() {
    if(isAnimating) return;
    currentLoc = (currentLoc - 1 + locations.length) % locations.length;
    updateCampusView();
}

function updateCampusView(isFirstLoad = false) {
    isAnimating = true;
    const loc = locations[currentLoc];
    const bg = document.getElementById('campus-bg');
    const titleEl = document.getElementById('loc-title');
    const descEl = document.getElementById('loc-desc');
    const indexEl = document.getElementById('loc-index');

    // 1. ANIMACIÓN DE SALIDA (Exit)
    // El texto se desplaza un poco hacia arriba y se desvanece
    if (!isFirstLoad) {
        bg.style.opacity = '0';
        
        [titleEl, descEl, indexEl].forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(-20px)'; // Se va hacia arriba
        });
    }

    // 2. CARGAR IMAGEN (Promesa para asegurar carga)
    const imgLoader = new Image();
    imgLoader.src = loc.img;

    // Esperamos 400ms mínimo para que se vea la animación de salida, o lo que tarde la imagen
    const minWait = new Promise(resolve => setTimeout(resolve, 400));
    const imgLoad = new Promise(resolve => imgLoader.onload = resolve);

    Promise.all([minWait, imgLoad]).then(() => {
        // 3. ACTUALIZAR CONTENIDO (Mientras está invisible)
        bg.style.backgroundImage = `url('${loc.img}')`;
        titleEl.innerText = loc.title;
        descEl.innerText = loc.desc;
        indexEl.innerText = (currentLoc + 1).toString().padStart(2, '0'); // Formato "01"

        // Preparar posición para entrada (Abajo)
        [titleEl, descEl, indexEl].forEach(el => {
            el.style.transition = 'none'; // Quitamos transición para teletransportar
            el.style.transform = 'translateY(20px)'; // Posición inicial de entrada (abajo)
        });

        // Forzar reflow del navegador
        void titleEl.offsetWidth; 

        // 4. ANIMACIÓN DE ENTRADA (Enter)
        requestAnimationFrame(() => {
            // Restaurar transición suave
            bg.style.transition = 'opacity 0.8s ease';
            bg.style.opacity = '0.6';

            // Animación escalonada del texto
            [titleEl, descEl, indexEl].forEach((el, index) => {
                el.style.transition = `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 100}ms`; // Delay escalonado
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            });
            
            isAnimating = false;
        });
    });
}

// --- 3. NAVEGACIÓN GENERAL ---
function navigateTo(viewId) {
    const sections = [
        'view-home', 'view-faculties', 'view-careers-tech', 
        'view-careers-eco', 'view-careers-human', 'view-careers-health', 'view-login'
    ];

    sections.forEach(id => {
        const el = document.getElementById(id);
        if(el) {
            el.classList.add('hidden');
            el.classList.remove('opacity-100');
            el.classList.add('opacity-0');
        }
    });

    const target = document.getElementById(viewId);
    if(target) {
        target.classList.remove('hidden');
        setTimeout(() => {
            target.classList.remove('opacity-0');
            target.classList.add('opacity-100');
            window.scrollTo(0,0);
        }, 50);
    }
    if(window.lucide) lucide.createIcons();
}

function prepareLogin(pageUrl) {
    targetDestination = 'carreras/' + pageUrl;
    navigateTo('view-login');
}

// --- 4. AUTH LOGIC ---
function switchAuth(tab) {
    const formLogin = document.getElementById('form-login');
    const formRegister = document.getElementById('form-register');
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');

    const activeClasses = ['tab-active'];
    const inactiveClasses = ['tab-inactive'];

    if (tab === 'login') {
        formLogin.classList.remove('hidden'); 
        formRegister.classList.add('hidden');
        tabLogin.classList.add(...activeClasses);
        tabLogin.classList.remove(...inactiveClasses);
        tabRegister.classList.remove(...activeClasses);
        tabRegister.classList.add(...inactiveClasses);
    } else {
        formLogin.classList.add('hidden'); 
        formRegister.classList.remove('hidden');
        tabRegister.classList.add(...activeClasses);
        tabRegister.classList.remove(...inactiveClasses);
        tabLogin.classList.remove(...activeClasses);
        tabLogin.classList.add(...inactiveClasses);
    }
}

document.getElementById('form-login')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (!email.endsWith('@univ.edu.sv')) { showError("Usa tu correo @univ.edu.sv"); return; }

    const users = JSON.parse(localStorage.getItem('unab_users')) || {};
    if (users[email] && users[email].password === password) {
        localStorage.setItem('currentUser', email);
        if (targetDestination) { window.location.href = targetDestination; } else { navigateTo('view-home'); }
    } else { showError("Credenciales incorrectas."); }
});

document.getElementById('form-register')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    
    if (!email.endsWith('@univ.edu.sv')) { showError("Solo correos @univ.edu.sv"); return; }
    
    const users = JSON.parse(localStorage.getItem('unab_users')) || {};
    if (users[email]) { showError("Este usuario ya existe."); } else {
        users[email] = { password: password };
        localStorage.setItem('unab_users', JSON.stringify(users));
        localStorage.setItem('currentUser', email);
        if (targetDestination) { window.location.href = targetDestination; } else { navigateTo('view-home'); }
    }
});

function showError(msg) {
    const errorDiv = document.getElementById('auth-error');
    errorDiv.textContent = msg;
    errorDiv.classList.remove('hidden');
    setTimeout(() => errorDiv.classList.add('hidden'), 3000);
}

// --- 5. ALERTAS ---
window.showRestrictedAlert = function(facultyName) {
    const modal = document.getElementById('modal');
    document.getElementById('modal-title').innerText = "CUPOS COMPLETOS";
    document.getElementById('modal-body').innerHTML = `Lo sentimos, la carrera de <strong>${facultyName}</strong> ya no acepta más estudiantes este ciclo o está en mantenimiento.`;
    document.getElementById('modal-icon-container').innerHTML = '<i data-lucide="lock" class="w-8 h-8 text-gray-400"></i>';
    document.getElementById('modal-cancel-btn').classList.add('hidden');
    const confirmBtn = document.getElementById('modal-confirm-btn');
    confirmBtn.onclick = () => modal.classList.add('hidden');
    modal.classList.remove('hidden');
    if(window.lucide) lucide.createIcons();
}

document.addEventListener('DOMContentLoaded', () => {
    typeEffect(); 
    preloadImages(); 
    if(window.lucide) lucide.createIcons(); 
});