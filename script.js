// Inisialisasi ikon dari Lucide library
lucide.createIcons();

let isLoginMode = true;

const DEFAULT_USER = {
    email: "mahasiswa@email.com",
    password: "password123"
};

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    
    const title = document.getElementById('auth-title');
    const subtitle = document.getElementById('auth-subtitle');
    const btnSubmit = document.getElementById('btn-submit');
    const switchText = document.getElementById('switch-text');
    
    if (isLoginMode) {
        title.innerText = "Selamat Datang";
        subtitle.innerText = "Silakan masuk ke akun Anda";
        btnSubmit.innerText = "Masuk";
        switchText.innerHTML = `Belum punya akun? <button type="button" onclick="toggleAuthMode()" class="text-indigo-600 font-semibold hover:underline">Daftar di sini</button>`;
    } else {
        title.innerText = "Buat Akun Baru";
        subtitle.innerText = "Daftarkan email Anda di bawah ini";
        btnSubmit.innerText = "Daftar Sekarang";
        switchText.innerHTML = `Sudah punya akun? <button type="button" onclick="toggleAuthMode()" class="text-indigo-600 font-semibold hover:underline">Login di sini</button>`;
    }
    document.getElementById('auth-form').reset();
}

function handleAuth(event) {
    event.preventDefault();
    
    const emailInput = document.getElementById('email').value;
    const passwordInput = document.getElementById('password').value;

    let registeredUsers = JSON.parse(localStorage.getItem('web_users')) || [];

    if (isLoginMode) {
        const isDefaultUser = (emailInput === DEFAULT_USER.email && passwordInput === DEFAULT_USER.password);
        const isRegisteredUser = registeredUsers.find(u => u.email === emailInput && u.password === passwordInput);

        if (isDefaultUser || isRegisteredUser) {
            alert("Login Berhasil!");
            masukKeDashboard(emailInput);
        } else {
            alert("Email atau Password salah!");
        }
    } else {
        if (emailInput === DEFAULT_USER.email || registeredUsers.some(u => u.email === emailInput)) {
            alert("Email ini sudah terdaftar!");
            return;
        }

        registeredUsers.push({ email: emailInput, password: passwordInput });
        localStorage.setItem('web_users', JSON.stringify(registeredUsers));
        
        alert("Pendaftaran Berhasil! Silakan masuk.");
        toggleAuthMode(); 
    }
}

function masukKeDashboard(email) {
    document.getElementById('auth-card').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
    document.getElementById('user-display').innerText = email;
    document.body.className = "bg-slate-100 min-h-screen py-10 px-4";
}

function logout() {
    document.getElementById('dashboard').classList.add('hidden');
    document.getElementById('auth-card').classList.remove('hidden');
    document.getElementById('auth-form').reset();
    
    document.body.className = "bg-slate-100 min-h-screen flex items-center justify-center p-4";
    
    // Perbaikan agar status dikembalikan mutlak ke mode login utama saat logout
    isLoginMode = true; 
    document.getElementById('auth-title').innerText = "Selamat Datang";
    document.getElementById('auth-subtitle').innerText = "Silakan masuk ke akun Anda";
    document.getElementById('btn-submit').innerText = "Masuk";
    document.getElementById('switch-text').innerHTML = `Belum punya akun? <button type="button" onclick="toggleAuthMode()" class="text-indigo-600 font-semibold hover:underline">Daftar di sini</button>`;
}