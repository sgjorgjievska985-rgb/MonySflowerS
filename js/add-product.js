// 1. Провери дали има најавен корисник во localStorage
const currentUser = JSON.parse(localStorage.getItem('user'));

// 2. Ако нема корисник ИЛИ корисникот НЕ Е 'admin', пренасочи го назад на login.html
if (!currentUser || currentUser.role !== 'admin') {
    alert('Немате дозвола за пристап! Мора да бидете најавени како Администратор.');
    window.location.href = 'login.html';
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('addProductForm');
    const alertMessage = document.getElementById('alertMessage');
    const currentUser = JSON.parse(localStorage.getItem('user'));

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const title = document.getElementById('productName').value;
            const category = document.getElementById('productCategory').value;
            const price = Number(document.getElementById('productPrice').value);
            const stock = Number(document.getElementById('productStock').value);
            const imageUrl = document.getElementById('productImage').value;
            const description = document.getElementById('productDescription').value;

            try {
                const response = await fetch('/api/flowers', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title, category, price, stock, imageUrl, description })
                });

                const data = await response.json();
                alertMessage.classList.remove('d-none', 'alert-danger', 'alert-success');

                if (response.ok) {
                    alertMessage.classList.add('alert-success');
                    alertMessage.innerText = 'Производот е успешно зачуван!';
                    form.reset();
                } else {
                    alertMessage.classList.add('alert-danger');
                    alertMessage.innerText = data.error || 'Грешка при зачувување.';
                }
            } catch (err) {
                alertMessage.classList.remove('d-none', 'alert-success');
                alertMessage.classList.add('alert-danger');
                alertMessage.innerText = 'Грешка при поврзување со серверот.';
            }
        });
    }

    if (!currentUser || currentUser.role !== 'admin') {
    alert('Немате дозвола за пристап! Мора да бидете најавени како Администратор.');
    window.location.href = 'login.html';
}
});