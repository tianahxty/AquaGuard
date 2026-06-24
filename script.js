// navbar Scroll

window.addEventListener("scroll", () => {

    const navbar =
        document.querySelector(".navbar");

    if (!navbar) return;

    navbar.classList.toggle(
        "scrolled",
        window.scrollY > 50
    );

});


// Active page

const currentPage =
    window.location.pathname.split("/").pop();

const navLinks =
    document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    if (link.getAttribute("href")
        === currentPage) {

        link.classList.add("active");

    }

});

//Dark mode

const themeToggle =
    document.getElementById("themeToggle");

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        const icon = themeToggle.querySelector("i");

        const isDark = document.documentElement.getAttribute("data-theme") !== "dark";
        if (isDark) {
            document.documentElement.setAttribute("data-theme", "dark");
            document.body.classList.add("dark-mode"); // backward compat
            localStorage.setItem("theme", "dark");

            icon.classList.remove("bi-moon-stars-fill");
            icon.classList.add("bi-sun-fill");
        } else {
            document.documentElement.setAttribute("data-theme", "light");
            document.body.classList.remove("dark-mode"); // backward compat
            localStorage.setItem("theme", "light");

            icon.classList.remove("bi-sun-fill");
            icon.classList.add("bi-moon-stars-fill");
        }


    });

}


// Load saved theme

window.addEventListener(
    "DOMContentLoaded",
    () => {

        const savedTheme =
            localStorage.getItem("theme");

        if (savedTheme === "dark") {

            document.body.classList.add(
                "dark-mode"
            );

        }

    });

/* 
Countr animation*/

const counters =
    document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target =
            +counter.getAttribute("data-target");

        const count =
            +counter.innerText;

        const increment =
            target / 100;

        if (count < target) {

            counter.innerText =
                Math.ceil(count + increment);

            setTimeout(
                updateCounter,
                20
            );

        } else {

            counter.innerText =
                target + "+";

        }

    }

    updateCounter();

});

//Cardd

const qualityCards =
    document.querySelectorAll(".quality-card");

qualityCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =
            "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "translateY(0)";

    });

});

/*How it works animation */

const timelineItems =
    document.querySelectorAll(".timeline-item");

const timelineObserver =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateX(0)";

            }

        });

    });

timelineItems.forEach(item => {

    item.style.opacity = "0";

    item.style.transform =
        "translateX(50px)";

    item.style.transition =
        ".6s ease";

    timelineObserver.observe(item);

});

/* Testimonial Animation */

const testimonialCards =
    document.querySelectorAll(".testimonial-card");

testimonialCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =
            "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "translateY(0)";

    });

});

/* Partnership scroll animation*/

const partnerCards =
    document.querySelectorAll(".partner-card");

const partnerObserver =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {
        threshold: 0.2
    });

partnerCards.forEach(card => {

    card.classList.add("hidden");

    partnerObserver.observe(card);

});

/*Newsletter */

const newsletterForm =
    document.getElementById(
        "newsletterForm"
    );

if (newsletterForm) {

    newsletterForm.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();

            alert(
                "Thank you for subscribing!"
            );

        });

}

/* Footer */

const currentYear =
    document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}

/* Back to top*/

const backToTop =
    document.getElementById(
        "backToTop"
    );

if (backToTop) {

    window.addEventListener(
        "scroll",
        () => {

            if (window.scrollY > 300) {

                backToTop.style.display =
                    "block";

            } else {

                backToTop.style.display =
                    "none";

            }

        });

    backToTop.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

}

/* Footer Animation*/

const footer =
    document.querySelector(".footer");

const footerObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show-footer"
                    );

                }

            });

        });

if (footer) {

    footerObserver.observe(
        footer
    );

}

/* Login/Register */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const loginForm =
            document.getElementById("loginForm");

        const registerForm =
            document.getElementById("registerForm");

        const showRegister =
            document.getElementById("showRegister");

        const showLogin =
            document.getElementById("showLogin");

        if (showRegister && loginForm && registerForm) {

            showRegister.addEventListener(
                "click",
                function (e) {

                    e.preventDefault();

                    loginForm.style.display = "none";

                    registerForm.style.display = "block";

                });

        }

        if (showLogin && loginForm && registerForm) {

            showLogin.addEventListener(
                "click",
                function (e) {

                    e.preventDefault();

                    registerForm.style.display = "none";

                    loginForm.style.display = "block";

                });

        }

    });

/* Password Toggle */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        function togglePassword(
            inputId,
            toggleId
        ) {

            const input =
                document.getElementById(inputId);

            const toggle =
                document.getElementById(toggleId);

            if (!input || !toggle) return;

            toggle.addEventListener(
                "click",
                function () {

                    if (input.type === "password") {

                        input.type = "text";

                        toggle.classList.remove(
                            "bi-eye-slash"
                        );

                        toggle.classList.add(
                            "bi-eye"
                        );

                    } else {

                        input.type = "password";

                        toggle.classList.remove(
                            "bi-eye"
                        );

                        toggle.classList.add(
                            "bi-eye-slash"
                        );

                    }

                });

        }

        togglePassword(
            "loginPassword",
            "loginToggle"
        );

        togglePassword(
            "registerPassword",
            "registerToggle"
        );

    });

/* Login Validation */
const loginFormElement =
    document.getElementById(
        "loginFormElement"
    );
const loginMessage =
    document.getElementById(
        "loginMessage"
    );
if (loginFormElement) {

    loginFormElement.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();

            if (loginMessage) {

                loginMessage.innerHTML =
                    `
<div class="alert alert-success">

Login Successful!

Redirecting to Dashboard...

</div>
`;

            }

            // Mark session as logged-in (local demo auth)
            localStorage.setItem(
                "aquaGuardLoggedIn",
                "true"
            );

            window.location.href = "dashboard.html";

        });

}

/* Register Validation */
const registerFormElement =
    document.getElementById(
        "registerFormElement"
    );
const registerMessage =
    document.getElementById(
        "registerMessage"
    );
const loginFormElementContainer =
    document.getElementById(
        "loginForm"
    );
const registerFormElementContainer =
    document.getElementById(
        "registerForm"
    );
if (registerFormElement) {

    registerFormElement.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();

            const passwordEl = document.getElementById(
                "registerPassword"
            );
            const confirmPasswordEl = document.getElementById(
                "confirmPassword"
            );

            const password = passwordEl ? passwordEl.value : "";
            const confirmPassword = confirmPasswordEl ? confirmPasswordEl.value : "";

            if (password !== confirmPassword) {
                if (registerMessage) {
                    registerMessage.innerHTML =
                        `
<div class="alert alert-danger">

Passwords do not match

</div>
`;
                }
                return;
            }

            // Mark session as logged-in for first-time users
            localStorage.setItem(
                "aquaGuardRegistered",
                "true"
            );
            localStorage.setItem(
                "aquaGuardLoggedIn",
                "true"
            );

            if (registerMessage) {
                registerMessage.innerHTML =
                    `
<div class="alert alert-success">

Registration Successful!

Redirecting to Dashboard...

</div>`;
            }

            // Keep the UI consistent, then redirect
            if (registerFormElementContainer) {
                registerFormElementContainer.style.display = "none";
            }
            if (loginFormElementContainer) {
                loginFormElementContainer.style.display = "block";
            }

            window.location.href = "dashboard.html";
        });

}

/* Remenber me */
const rememberMe =
    document.getElementById(
        "rememberMe"
    );
if (rememberMe) {

    rememberMe.addEventListener(
        "change",
        () => {

            if (rememberMe.checked) {

                localStorage.setItem(
                    "rememberUser",
                    "true"
                );

            } else {

                localStorage.removeItem(
                    "rememberUser"
                );

            }

        });

}

/* Dashboard sidebar */

const menuBtn =
    document.getElementById("menuBtn");

const sidebarEl =
    document.getElementById("sidebar");

if (menuBtn && sidebarEl) {

    menuBtn.addEventListener(
        "click",
        () => {

            sidebarEl.classList.toggle(
                "show"
            );

        });

}

/* Results page sidebar (mobile hamburger) */

document.addEventListener("DOMContentLoaded", () => {
    const resultsMenuBtn = document.getElementById("resultsMenuBtn");
    const resultsSidebarCol = document.getElementById("resultsSidebarCol");
    const resultsSidebar = document.getElementById("resultsSidebar");
    const resultsSidebarClose = document.getElementById("resultsSidebarClose");

    if (!resultsMenuBtn || !resultsSidebarCol || !resultsSidebar) return;

    const openSidebar = () => {
        resultsSidebarCol.classList.add("active");
        resultsSidebar.classList.add("active");
    };

    const closeSidebar = () => {
        resultsSidebarCol.classList.remove("active");
        resultsSidebar.classList.remove("active");
    };

    resultsMenuBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (resultsSidebar.classList.contains("active")) closeSidebar();
        else openSidebar();
    });

    if (resultsSidebarClose) {
        resultsSidebarClose.addEventListener("click", (e) => {
            e.preventDefault();
            closeSidebar();
        });
    }

    const navLinks = document.querySelectorAll(".results-nav-link");
    navLinks.forEach((link) => {
        link.addEventListener("click", () => closeSidebar());
    });

    document.addEventListener("click", (ev) => {
        const isClickInside = resultsSidebar.contains(ev.target) || resultsMenuBtn.contains(ev.target);
        if (!isClickInside) closeSidebar();
    });

});

/* Line chart */
const lineCanvas = document.getElementById("lineChart");
if (lineCanvas) {
    new Chart(lineCanvas, {
        type: "line",
        data: {
            labels: ["Jan","Feb","Mar","Apr","May","Jun"],
            datasets: [{
                label: "Water Quality Index",
                data: [65,70,72,78,81,88],
                borderColor: "#ffffff",
                backgroundColor: "rgba(255,255,255,0.2)",
                borderWidth: 3,
                pointRadius: 5,
                pointHoverRadius: 8,
                pointBackgroundColor: "#ffffff",
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { labels: { color: "#ffffff", font: { size: 14 } } }
            },
            scales: {
                x: { ticks: { color: "#ffffff" }, grid: { color: "rgba(255,255,255,0.15)" } },
                y: { ticks: { color: "#ffffff" }, grid: { color: "rgba(255,255,255,0.15)" }, beginAtZero: true }
            }
        }
    });
}

/* bar Chart*/
const barCanvas = document.getElementById("barChart");
if (barCanvas) {
    new Chart(barCanvas, {
        type: "bar",
        data: {
            labels: ["Lagos","Abuja","Port Harcourt","Kano","Ibadan"],
            datasets: [{
                label: "Water Quality Score",
                data: [88,82,75,68,80],
                backgroundColor: ["#ffffff","#d1ecff","#9fd6ff","#6cc0ff","#39aaff"],
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: "#ffffff" } } },
            scales: {
                x: { ticks: { color: "#ffffff" }, grid: { color: "rgba(255,255,255,.15)" } },
                y: { ticks: { color: "#ffffff" }, grid: { color: "rgba(255,255,255,.15)" }, beginAtZero: true }
            }
        }
    });
}

/* Pie chart*/
const pieCanvas = document.getElementById("pieChart");
if (pieCanvas) {
    new Chart(pieCanvas, {
        type: "pie",
        data: {
            labels: ["Safe","Warning","Critical"],
            datasets: [{
                data: [980,180,80],
                backgroundColor: ["#198754","#ffc107","#dc3545"],
                borderWidth: 2,
                borderColor: "#ffffff"
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "bottom",
                    labels: { color: "#ffffff", padding: 20 }
                }
            }
        }
    });
}

/* Sample ID generator*/
const sampleId = document.getElementById("sampleId");
const previewId = document.getElementById("previewId");
if (sampleId) {
    const generatedId = "AQ-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
    sampleId.value = generatedId;
    if (previewId) previewId.textContent = generatedId;
}

/* Step navigation */
const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");
const nextStep = document.getElementById("nextStep");
const backToStep1 = document.getElementById("backToStep1");
if (nextStep && step1 && step2) {
    nextStep.addEventListener("click", () => {
        step1.classList.add("d-none");
        step2.classList.remove("d-none");
    });
}
if (backToStep1 && step1 && step2) {
    backToStep1.addEventListener("click", () => {
        step2.classList.add("d-none");
        step1.classList.remove("d-none");
    });
}

/* Image preview */
const uploadBox = document.getElementById("uploadBox");
const imageInput = document.getElementById("waterImage");
const imagePreview = document.getElementById("imagePreview");
if (uploadBox && imageInput) {
    uploadBox.addEventListener("click", () => imageInput.click());
}
if (imageInput && imagePreview) {
    imageInput.addEventListener("change", function () {
        const file = this.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (e) {
            imagePreview.src = e.target.result;
            imagePreview.style.display = "block";
        };
        reader.readAsDataURL(file);
    });
}

/* Submit sample -> Analyze uses sample-steps.js; Results/Records are rendered here */

document.addEventListener("DOMContentLoaded", () => {
    const statusCard = document.getElementById("statusCard");
    const statusTitle = document.getElementById("statusTitle");
    const statusMessage = document.getElementById("statusMessage");
    const qualityScore = document.getElementById("qualityScore");
    const riskLevel = document.getElementById("riskLevel");
    const statusBadge = document.getElementById("statusBadge");

    if (!statusCard || !statusTitle || !statusMessage || !qualityScore || !riskLevel || !statusBadge) return;

    let score = 85;
    let sampleData = null;

    try {
        const savedDataText = localStorage.getItem("latestWaterSample");
        if (savedDataText) {
            sampleData = JSON.parse(savedDataText);
            if (sampleData && sampleData.score !== undefined) score = sampleData.score;
        }
    } catch (e) {}

    // Update summary card values on results page (if they exist)
    if (sampleData && sampleData.sampleId) {
        const allValues = document.querySelectorAll(".summary-card .col-md-3 p.mb-0");
        if (allValues && allValues.length >= 4) {
            allValues[0].textContent = sampleData.sampleId;
            if (sampleData.location) allValues[1].textContent = sampleData.location;
            if (sampleData.source) allValues[2].textContent = sampleData.source;
            if (sampleData.status) allValues[3].textContent = sampleData.status;
        }
    }

    qualityScore.textContent = score + "%";

    if (score >= 80) {
        statusCard.style.cssText = "background-color: #198754 !important; color: #ffffff !important;";
        statusTitle.textContent = "🟢 SAFE TO DRINK";
        statusTitle.style.color = "#0d6efd";
        statusMessage.textContent = "Water meets recommended safety guidelines.";
        statusMessage.style.color = "#0d6efd";
        riskLevel.textContent = "Low Risk";
        riskLevel.style.cssText = "color: #0d6efd !important; font-weight: bold !important;";
        statusBadge.textContent = "Status: Safe";
        statusBadge.className = "badge bg-light text-success mt-3 mb-0 fw-bold";
    } else if (score >= 50) {
        statusCard.style.cssText = "background-color: #ffc107 !important; color: #212529 !important;";
        statusTitle.textContent = "🟡 TREAT BEFORE DRINKING";
        statusTitle.style.color = "#0d6efd";
        statusMessage.textContent = "Water requires purification or boiling before consumption.";
        statusMessage.style.color = "#0d6efd";
        riskLevel.textContent = "Moderate Risk";
        riskLevel.style.cssText = "color: #0d6efd !important; font-weight: bold !important;";
        statusBadge.textContent = "Status: Warning";
        statusBadge.className = "badge bg-dark color: yellow  mt-3 mb-0 fw-bold";
    } else {
        statusCard.style.cssText = "background-color: #dc3545 !important; color: #ffffff !important;";
        statusTitle.textContent = "🔴 UNSAFE - DO NOT DRINK";
        statusTitle.style.color = "#0d6efd";
        statusMessage.textContent = "Water contamination detected. Below standard baseline rules.";
        statusMessage.style.color = "#0d6efd";
        statusMessage.style.paddingLeft = "30px";
        riskLevel.textContent = "High Risk";
        riskLevel.style.cssText = "color: #0d6efd !important; font-weight: bold !important;";
        statusBadge.textContent = "Status: Danger";
        statusBadge.className = "badge bg-light text-danger mt-3 mb-0 fw-bold";
    }

    // Quality badge (if present)
    const qualityClass = document.getElementById("qualityClass");
    if (qualityClass) {
        const numeric = parseInt(String(qualityScore.textContent).replace("%", ""));
        if (numeric >= 80) {
            qualityClass.textContent = "";
            qualityClass.className = "badge bg-success fs-6";
        } else if (numeric >= 50) {
            qualityClass.textContent = "Moderate Quality";
            qualityClass.className = "badge bg-warning text-dark fs-6";
        } else {
            qualityClass.textContent = "Unsafe Water";
            qualityClass.className = "badge bg-danger fs-6";
        }
    }
});

// Records rendering

document.addEventListener("DOMContentLoaded", () => {
    const tableBody = document.getElementById("recordsTableBody");
    const totalRecords = document.getElementById("totalRecords");
    const safeSamples = document.getElementById("safeSamples");
    const unsafeSamples = document.getElementById("unsafeSamples");

    if (!tableBody || !totalRecords || !safeSamples || !unsafeSamples) return;

    let records = JSON.parse(localStorage.getItem("waterRecords")) || [];

    // Prevent duplicate Sample IDs
    const uniqueRecords = [];
    const seenIds = new Set();
    records.forEach(record => {
        if (!record || !record.sampleId) return;
        if (!seenIds.has(record.sampleId)) {
            seenIds.add(record.sampleId);
            uniqueRecords.push(record);
        }
    });

    localStorage.setItem("waterRecords", JSON.stringify(uniqueRecords));
    records = uniqueRecords;

    totalRecords.textContent = records.length;
    safeSamples.textContent = records.filter(r => r.status === "Safe").length;
    unsafeSamples.textContent = records.filter(r => r.status === "Unsafe").length;

    tableBody.innerHTML = "";
    records.forEach((record, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${record.sampleId}</td>
            <td>${record.date}</td>
            <td>${record.source}</td>
            <td>${record.score}%</td>
            <td>
                <span class="badge ${record.status === "Safe" ? "bg-success" : "bg-danger"}">
                    ${record.status}
                </span>
            </td>
            <td>
                <button class="btn btn-primary btn-sm view-btn" data-index="${index}">View</button>
            </td>
        `;
        tableBody.appendChild(row);
    });

    document.addEventListener("click", (e) => {
        if (!e.target || !e.target.classList) return;
        if (e.target.classList.contains("view-btn")) {
            const index = e.target.dataset.index;
            localStorage.setItem("selectedRecord", JSON.stringify(records[index]));
            window.location.href = "results.html";
        }
    });
});

// Calculator (keep existing logic)
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("calculatorForm");
    if (!form) return;

    const phStatus = document.getElementById("phStatus");
    const tdsStatus = document.getElementById("tdsStatus");
    const turbidityStatus = document.getElementById("turbidityStatus");
    const nitrateStatus = document.getElementById("nitrateStatus");

    const scoreResult = document.getElementById("scoreResult");
    const riskBadge = document.getElementById("riskBadge");
    const recommendationResult = document.getElementById("recommendationResult");

    const totalCalculations = document.getElementById("totalCalculations");
    const safeResults = document.getElementById("safeResults");
    const unsafeResults = document.getElementById("unsafeResults");

    const clampScore = (n) => Math.max(0, Math.min(100, n));

    const setParamBadge = (badgeEl, isSafe) => {
        if (!badgeEl) return;
        badgeEl.textContent = isSafe ? "Safe" : "Unsafe";
        badgeEl.className = `badge ${isSafe ? "bg-success" : "bg-danger"}`;
    };

    const setRiskBadge = (score) => {
        if (!riskBadge) return;
        if (score >= 80) {
            riskBadge.textContent = "Status: Safe";
            riskBadge.className = "badge bg-success text-white fs-6";
        } else if (score >= 50) {
            riskBadge.textContent = "Status: Warning";
            riskBadge.className = "badge bg-warning text-dark fs-6";
        } else {
            riskBadge.textContent = "Status: Danger";
            riskBadge.className = "badge bg-danger text-white fs-6";
        }
    };

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const ph = parseFloat(document.getElementById("ph").value);
        const tds = parseFloat(document.getElementById("tds").value);
        const turbidity = parseFloat(document.getElementById("turbidity").value);
        const nitrate = parseFloat(document.getElementById("nitrate").value);

        if ([ph, tds, turbidity, nitrate].some(Number.isNaN)) {
            alert("Please fill all fields");
            return;
        }

        let score = 100;
        const phSafe = ph >= 6.5 && ph <= 8.5;
        const tdsSafe = tds <= 500;
        const turbiditySafe = turbidity <= 5;
        const nitrateSafe = nitrate <= 50;

        if (!phSafe) score -= 25;
        if (!tdsSafe) score -= 25;
        if (!turbiditySafe) score -= 25;
        if (!nitrateSafe) score -= 25;

        score = clampScore(score);

        setParamBadge(phStatus, phSafe);
        setParamBadge(tdsStatus, tdsSafe);
        setParamBadge(turbidityStatus, turbiditySafe);
        setParamBadge(nitrateStatus, nitrateSafe);

        if (scoreResult) scoreResult.textContent = String(score);
        setRiskBadge(score);

        if (recommendationResult) {
            if (score >= 80) recommendationResult.textContent = "Water meets recommended safety guidelines.";
            else if (score >= 50) recommendationResult.textContent = "Water requires purification or boiling before consumption.";
            else recommendationResult.textContent = "Water contamination detected. Do not drink.";
        }

        try {
            localStorage.setItem("latestWaterSample", JSON.stringify({
                score,
                ph,
                tds,
                turbidity,
                nitrate,
                date: new Date().toISOString()
            }));
        } catch (err) {}

        if (totalCalculations && safeResults && unsafeResults) {
            const statsKey = "calculatorStats";
            let stats = { total: 0, safe: 0, unsafe: 0 };
            try { stats = JSON.parse(localStorage.getItem(statsKey)) || stats; } catch (_) {}

            stats.total += 1;
            if (score >= 80) stats.safe += 1;
            else if (score < 50) stats.unsafe += 1;

            try { localStorage.setItem(statsKey, JSON.stringify(stats)); } catch (_) {}

            totalCalculations.textContent = String(stats.total);
            safeResults.textContent = String(stats.safe);
            unsafeResults.textContent = String(stats.unsafe);
        }
    });
});

// Protected pages auth
(function () {
    try {
        const protectedPages = new Set([
            'dashboard.html',
            'results.html',
            'records.html',
            'calculator.html',
            'alerts.html',
            'water-map.html',
            'contact.html'
        ]);

        const current = window.location.pathname.split('/').pop();
        if (!protectedPages.has(current)) return;

        const ok = localStorage.getItem('aquaGuardLoggedIn') === 'true';
        if (!ok) window.location.href = 'login.html';
    } catch (e) {}
})();

