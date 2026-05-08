# OrangeHRM Automation Testing - Cypress POM

Proyek automation testing untuk website OrangeHRM Demo menggunakan **Cypress** dengan pola **Page Object Model (POM)** dan fitur **Intercept**.

---

## 📁 Struktur Folder

```
orangehrm-automation/
├── cypress/
│   ├── e2e/
│   │   ├── login.cy.js                 # 15 test cases Login
│   │   ├── forgot-password.cy.js       # 12 test cases Forgot Password
│   │   └── dashboard-directory.cy.js   # 20 test cases Dashboard & Directory
│   ├── pages/
│   │   ├── LoginPage.js                # POM - Halaman Login
│   │   ├── ForgotPasswordPage.js       # POM - Halaman Forgot Password
│   │   └── DashboardPage.js            # POM - Dashboard & Directory
│   └── support/
│       ├── commands.js                 # Custom Cypress commands
│       └── e2e.js                      # Global support file
├── cypress.config.js
├── package.json
└── README.md
```

---

## 🧪 Total Test Cases: 47

| Fitur | File | Jumlah TC |
|-------|------|-----------|
| Login | login.cy.js | 15 |
| Forgot Password | forgot-password.cy.js | 12 |
| Dashboard & Directory | dashboard-directory.cy.js | 20 |
| **TOTAL** | | **47** |

---

## 🚀 Cara Menjalankan

### 1. Install dependencies
```bash
npm install
```

### 2. Jalankan semua test (headless)
```bash
npm test
```

### 3. Buka Cypress Test Runner (GUI)
```bash
npm run test:open
```

---

## 🎯 Fitur yang Ditest

### Login
- Tampilan halaman login
- Login berhasil dengan kredensial benar
- Login gagal: password salah, username salah, field kosong
- Validasi field required
- Intercept & mock API response

### Forgot Password
- Tampilan halaman forgot password
- Submit dengan username valid & tidak valid
- Validasi field kosong
- Tombol Cancel kembali ke login
- Intercept spy & mock response

### Dashboard & Directory
- Tampilan dashboard setelah login
- Sidebar menu & navigasi
- Widget dashboard
- Navigasi ke menu Directory
- Search karyawan di Directory
- Reset filter
- Mock data karyawan
- Logout

---

## 🔧 Teknologi

- **Cypress** v15+
- **Page Object Model (POM)** - Pemisahan elemen & logika halaman
- **cy.intercept()** - Spy, stub, dan mock HTTP request
- **Website**: https://opensource-demo.orangehrmlive.com

---

## 📝 Kredensial Demo

- **Username**: Admin
- **Password**: admin123
