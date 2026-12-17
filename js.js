let size=prompt("اكتب مقاسك بالارقام");

if (size<=10||size===null||size===" ") {
    alert("اكتب مقاسك بالارقام ويكون اكبر من 10 ي خول")
    size=prompt("Enter your size")
    if (size) {
        alert(`${size} واحد ناكك`)
    } else {
        alert("غور يا اجرب")
    }
} else {
    alert(`${size} واحد ناكك`);
}
/* ===== قايمة الموبايل ===== */
const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('nav ul');

if (menuBtn && menu) {
    menuBtn.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', isOpen);
    });

    // يقفل القايمة لما تدوس على لينك
    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('open');
            menuBtn.setAttribute('aria-expanded', 'false');
        });
    });
}

/* ===== فتح صورة المنتج في نافذة كبيرة ===== */
const modal = document.getElementById('imgModal');
const modalImg = document.getElementById('imgModalSrc');

if (modal && modalImg) {
    document.querySelectorAll('.card-buton').forEach(btn => {
        btn.addEventListener('click', () => {
            const img = btn.closest('.card-product').querySelector('img');
            modalImg.src = img.src;
            modalImg.alt = img.alt;
            modal.classList.add('show');
            modal.setAttribute('aria-hidden', 'false');
        });
    });

    const closeModal = () => {
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
    };

    // يقفل لما تدوس على الخلفية أو على زرار X
    modal.addEventListener('click', e => {
        if (e.target === modal || e.target.classList.contains('img-close')) closeModal();
    });

    // يقفل بزرار Escape
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeModal();
    });
}
