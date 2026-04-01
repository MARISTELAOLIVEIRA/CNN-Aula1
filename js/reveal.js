document.addEventListener("DOMContentLoaded", () => {

    const elements = document.querySelectorAll(".reveal");

    function reveal() {
        elements.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;

            if (elementTop < windowHeight - 100) {
                el.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", reveal);

    // executa uma vez ao carregar
    reveal();
});