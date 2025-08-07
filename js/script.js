function navigateTo(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.add('hidden'));
    const target = document.getElementById(pageId);
    if (target) {
        target.classList.remove('hidden');
        target.style.opacity = 0;
        target.style.transform = "translateX(10px)";
        setTimeout(() => {
            target.style.opacity = 1;
            target.style.transform = "translateX(0)";
        }, 50);
    }
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
}

