import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
    apiKey:            "AIzaSyB7l1BzUErWLxFAgy2F3aVvyck5FvmlDjs",
    authDomain:        "vivienda-f419c.firebaseapp.com",
    projectId:         "vivienda-f419c",
    storageBucket:     "vivienda-f419c.firebasestorage.app",
    messagingSenderId: "921716482924",
    appId:             "1:921716482924:web:dcaf29bb06fad1e0904949"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Lógica de interfaz compartida (Menú de Usuario)
// Al usar <script type="module">, el DOM ya está listo cuando este código se ejecuta.
const userBtn = document.getElementById('user-menu-btn');
const userDropdown = document.getElementById('user-dropdown');
const dropdownContent = document.getElementById('dropdown-content');

if (userBtn && userDropdown) {
    // Abrir/cerrar dropdown al dar clic en el ícono
    userBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        userDropdown.classList.toggle('hidden');
    });

    // Cerrar dropdown si se da clic fuera
    document.addEventListener('click', (e) => {
        if (!userBtn.contains(e.target) && !userDropdown.contains(e.target)) {
            userDropdown.classList.add('hidden');
        }
    });
}

// Escuchar si el usuario tiene sesión activa o no
onAuthStateChanged(auth, (user) => {
    if (user) {
        // Usuario con sesión iniciada
        const displayName = user.displayName || user.email.split('@')[0];
        if (dropdownContent) {
            dropdownContent.innerHTML = `
                <li class="dropdown-header">Hola, ${displayName}</li>
                <li><a href="#" id="logout-btn">Cerrar sesión</a></li>
            `;
            
            document.getElementById('logout-btn').addEventListener('click', async (e) => {
                e.preventDefault();
                await signOut(auth);
                window.location.reload(); // Recargar tras cerrar sesión
            });
        }
    } else {
        // Usuario sin sesión iniciada
        if (dropdownContent) {
            dropdownContent.innerHTML = `
                <li><a href="auth.html#login">Iniciar sesión</a></li>
                <li><a href="auth.html#registro">Registrarse</a></li>
            `;
        }
    }
});
