const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');
const navBar = document.getElementById('nav-bar');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('hidden');
    navLinks.classList.toggle('flex');
    navLinks.classList.toggle('flex-col');
    navLinks.classList.toggle('space-y-4');
    navLinks.classList.toggle('absolute');
    navLinks.classList.toggle('top-full');
    navLinks.classList.toggle('left-0');
    navLinks.classList.toggle('w-full');
    navLinks.classList.toggle('bg-[#021024]');
    navLinks.classList.toggle('p-4');
    navLinks.classList.toggle('z-40');
});