document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";

        setTimeout(() => {

            card.style.transition = "all 0.6s ease";

            card.style.opacity = "1";

            card.style.transform = "translateY(0)";

        }, index * 200);

    });

    // Mobile sidebar toggle
    const menuBtn = document.getElementById("menuBtn");
    const closeBtn = document.getElementById("closeBtn");
    const sidebar = document.getElementById("sidebar");

    if (menuBtn && sidebar) {
        // Ensure button is clickable even if something overlaps it on mobile.
        menuBtn.style.pointerEvents = "auto";
        menuBtn.style.zIndex = "3000";

        menuBtn.addEventListener("click", () => {
            sidebar.classList.add("active");
        });

        if (closeBtn) {
            closeBtn.style.pointerEvents = "auto";
            closeBtn.addEventListener("click", () => {
                sidebar.classList.remove("active");
            });
        }

        // Close when tapping outside (mobile UX)
        document.addEventListener("click", (ev) => {
            const isInside = sidebar.contains(ev.target) || menuBtn.contains(ev.target);
            if (!isInside) sidebar.classList.remove("active");
        });
    }
});

