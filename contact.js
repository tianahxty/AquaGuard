document.addEventListener("DOMContentLoaded", () => {

    // Initialize EmailJS
    emailjs.init("xlc_GQ-O5C6DGSizX");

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


    const contactForm = document.getElementById("contactForm");

    const successMessage = document.getElementById("successMessage");
    const errorMessage = document.getElementById("errorMessage");
    const submitBtn = document.getElementById("submitBtn");

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        successMessage.classList.add("d-none");
        errorMessage.classList.add("d-none");

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        // Validation
        if (!name || !email || !subject || !message) {
            errorMessage.textContent = "Please fill all fields.";
            errorMessage.classList.remove("d-none");
            return;
        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            errorMessage.textContent =
                "Please enter a valid email address.";
            errorMessage.classList.remove("d-none");
            return;
        }

        submitBtn.disabled = true;
        submitBtn.innerHTML =
            '<span class="spinner-border spinner-border-sm"></span> Sending...';

        const templateParams = {
            from_name: name,
            from_email: email,
            subject: subject,
            message: message
        };

        emailjs.send(
            "service_kiverrr",
            "template_zfj1jl8",
            templateParams
        )
        .then(() => {

            successMessage.textContent =
                "Message sent successfully!";
            successMessage.classList.remove("d-none");

            contactForm.reset();

        })
        .catch((error) => {

            console.error(error);

            errorMessage.textContent =
                "Failed to send message. Please try again.";

            errorMessage.classList.remove("d-none");

        })
        .finally(() => {

            submitBtn.disabled = false;
            submitBtn.innerHTML =
                'Send Message';

        });

    });

});