import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
    // 1. IMPORTACIONES ACTUALIZADAS (Añadido GoogleAuthProvider y signInWithPopup)
    import { 
        getAuth, 
        onAuthStateChanged, 
        signOut, 
        signInWithEmailAndPassword, 
        createUserWithEmailAndPassword, 
        updateProfile,
        GoogleAuthProvider,
        signInWithPopup 
    } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

    const firebaseConfig = {
        apiKey:            "AIzaSyB7l1BzUErWLxFAgy2F3aVvyck5FvmlDjs",
        authDomain:        "vivienda-f419c.firebaseapp.com",
        projectId:         "vivienda-f419c",
        storageBucket:     "vivienda-f419c.firebasestorage.app",
        messagingSenderId: "921716482924",
        appId:             "1:921716482924:web:dcaf29bb06fad1e0904949"
    };
    
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const googleProvider = new GoogleAuthProvider(); // Proveedor de Google

    /* --- Lógica del Menú de Usuario (Igual que antes) --- */
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mainNav = document.getElementById('main-nav');
    if (hamburgerBtn && mainNav) {
        hamburgerBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            hamburgerBtn.classList.toggle('active');
            mainNav.classList.toggle('open');
        });
    }

    const userBtn = document.getElementById('user-menu-btn');
    const userDropdown = document.getElementById('user-dropdown');
    const dropdownContent = document.getElementById('dropdown-content');

    if (userBtn && userDropdown) {
        userBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            userDropdown.classList.toggle('hidden');
        });
    }

    if (dropdownContent) {
        dropdownContent.innerHTML = `<li><a href="index.html">Volver al inicio</a></li>`;
    }

    onAuthStateChanged(auth, (user) => {
        if (user) {
            window.location.href = "index.html";
        }
    });

    /* --- Lógica de Formularios (Email/Password) --- */
    function showError(elementId, message) {
        const el = document.getElementById(elementId);
        if (el) { el.textContent = message; el.style.display = 'block'; }
    }
    function hideError(elementId) {
        const el = document.getElementById(elementId);
        if (el) { el.style.display = 'none'; }
    }

    const formLogin = document.getElementById('form-login');
    if (formLogin) {
        formLogin.addEventListener('submit', async (e) => {
            e.preventDefault();
            hideError('login-error');
            const email = document.getElementById('login-email').value.trim();
            const pass  = document.getElementById('login-password').value;
            try {
                await signInWithEmailAndPassword(auth, email, pass);
                window.location.href = "index.html";
            } catch (error) {
                showError('login-error', 'Error: ' + error.message);
            }
        });
    }

    // --- NUEVA LÓGICA DE GOOGLE ---
    const btnGoogle = document.getElementById('google-login');
    if (btnGoogle) {
        btnGoogle.addEventListener('click', async () => {
            try {
                await signInWithPopup(auth, googleProvider);
                // El onAuthStateChanged de arriba se encargará de redirigir
            } catch (error) {
                if (error.code !== 'auth/cancelled-popup-request') {
                    alert("Error con Google: " + error.message);
                }
            }
        });
    }

    /* --- Registro Manual --- */
    const formRegister = document.getElementById('form-registro');
    if (formRegister) {
        formRegister.addEventListener('submit', async (e) => {
            e.preventDefault();
            hideError('reg-error');
            const firstName = document.getElementById('reg-firstname').value.trim();
            const lastName  = document.getElementById('reg-lastname').value.trim();
            const email = document.getElementById('reg-email').value.trim();
            const pass  = document.getElementById('reg-password').value;
            const fullName = `${firstName} ${lastName}`.trim();

            try {
                const userCred = await createUserWithEmailAndPassword(auth, email, pass);
                await updateProfile(userCred.user, { displayName: fullName });
                window.location.href = "index.html";
            } catch (error) {
                showError('reg-error', 'Error: ' + error.message);
            }
        });
    }