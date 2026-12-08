document.addEventListener('DOMContentLoaded', () => {
    // 1. Земи ги податоците за најавениот корисник од localStorage
    const user = JSON.parse(localStorage.getItem('user'));
    
    // 2. Најди ја навигациската листа
    const navMenu = document.getElementById('dynamicNavbar');
    if (!navMenu) return;

    // 3. Провери дали корисникот е најавен
    if (user) {
        // Ако е корисник (без разлика дали е admin или user), прикажи ги соодветните линкови
        let adminLink = '';
        if (user.role === 'admin') {
            adminLink = `
                <li class="nav-item">
                    <a class="nav-link" href="add-product.html">Додади производ (Админ)</a>
                </li>
            `;
        }

        // Рендирање на навигацијата за најавен корисник (задржувајќи ја кошничката)
        navMenu.innerHTML = `
            <li class="nav-item">
                <a class="nav-link active fw-semibold" href="index.html">Почетна</a>
            </li>
            ${adminLink}
            <li class="nav-item">
                <span class="nav-link text-warning fw-bold">Здраво, ${user.name || user.email}</span>
            </li>
            <li class="nav-item">
                <a class="nav-link text-danger" href="#" id="logoutBtn"><i class="bi bi-box-arrow-right"></i> Одјави се</a>
            </li>
            <li class="nav-item ms-lg-2">
                <a class="btn btn-outline-light position-relative" href="cart.html">
                  <i class="bi bi-cart3"></i> Кошничка
                <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" id="cart-count">0</span>
                </a>
            </li>
        `;

        // Функционалност за копчето "Одјави се"
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('user'); // Бришење на сесијата од меморијата
                window.location.href = 'login.html'; // Враќање на страницата за најава
            });
        }

    } else {
        // Ако НЕМА најавен корисник, прикажи стандардни опции за гости
        navMenu.innerHTML = `
            <li class="nav-item">
                <a class="nav-link active fw-semibold" href="index.html">Почетна</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="login.html"><i class="bi bi-box-arrow-in-right"></i> Најава</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="register.html">Регистрација</a>
            </li>
            <li class="nav-item ms-lg-2">
                <a class="btn btn-outline-light position-relative" href="cart.html">
                  <i class="bi bi-cart3"></i> Кошничка
                <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" id="cart-count">0</span>
                </a>
            </li>
        `;
    }
});