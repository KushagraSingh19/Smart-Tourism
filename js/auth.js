// --- Auth Logic using localStorage ---

const initAuth = () => {
    const loginSection = document.getElementById('loginSection');
    const registerSection = document.getElementById('registerSection');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    // Toggle forms
    document.getElementById('toRegister').onclick = () => {
        loginSection.classList.add('hidden');
        registerSection.classList.remove('hidden');
    };

    document.getElementById('toLogin').onclick = () => {
        registerSection.classList.add('hidden');
        loginSection.classList.remove('hidden');
    };

    // --- Register Logic ---
    registerForm.onsubmit = (e) => {
        e.preventDefault();
        const firstName = document.getElementById('regFirstName').value;
        const lastName = document.getElementById('regLastName').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;

        // Simple validation
        if (!firstName || !lastName || !email || !password) {
            alert('Please fill all fields');
            return;
        }

        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        // Check if user exists
        if (users.find(u => u.email === email)) {
            alert('User with this email already exists');
            return;
        }

        const newUser = { firstName, lastName, email, password };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        alert('Registration successful! Please login.');
        registerSection.classList.add('hidden');
        loginSection.classList.remove('hidden');
    };

    // --- Login Logic ---
    loginForm.onsubmit = (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        // --- ADMIN LOGIN HARDCODED ---
        if (email === 'admin@tourism.com' && password === 'admin123') {
            const adminUser = { firstName: 'System', lastName: 'Admin', email: email, role: 'admin' };
            localStorage.setItem('currentUser', JSON.stringify(adminUser));
            window.location.href = 'admin.html';
            return;
        }

        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            user.role = 'user'; // Ensure role is set
            localStorage.setItem('currentUser', JSON.stringify(user));
            window.location.href = 'dashboard.html';
        } else {
            alert('Invalid email or password');
        }
    };

};

initAuth();
