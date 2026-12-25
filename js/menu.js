const toggleButton = document.getElementById("toggle-menu");
const mainNav = document.getElementById("nav-main");

if (toggleButton && mainNav) {
    toggleButton.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("active");
        toggleButton.setAttribute("aria-expanded", isOpen);
    });
}
