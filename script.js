
const themeButton = document.querySelector("#theme-toggle");
const root = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem("portfolio-theme") || "dark";

root.setAttribute("data-theme", savedTheme);

// Update theme button
function updateThemeButton(theme) {
    if (theme === "dark") {
        themeButton.textContent = "☀ Light Mode";
        themeButton.setAttribute("aria-pressed", "false");
    } else {
        themeButton.textContent = "☾ Dark Mode";
        themeButton.setAttribute("aria-pressed", "true");
    }
}

// Initialize button
if (themeButton) {
    updateThemeButton(savedTheme);

    themeButton.addEventListener("click", function () {
        const currentTheme = root.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";

        root.setAttribute("data-theme", newTheme);

        localStorage.setItem("portfolio-theme", newTheme);

        updateThemeButton(newTheme);
    });
}

// Respect reduced motion preferences
const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

// ScrollReveal animations
if (
    typeof ScrollReveal !== "undefined" &&
    !prefersReducedMotion
) {
    ScrollReveal().reveal("main > section", {
        distance: "35px",
        duration: 800,
        easing: "ease-in-out",
        origin: "bottom",
        opacity: 0,
        interval: 150,
        reset: false
    });
}
