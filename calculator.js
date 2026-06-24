document.addEventListener("DOMContentLoaded", () => {

    const calculateBtn =
        document.getElementById("calculateBtn");

    calculateBtn.addEventListener("click", () => {

        const ph =
            parseFloat(document.getElementById("ph").value);

        const tds =
            parseFloat(document.getElementById("tds").value);

        const turbidity =
            parseFloat(document.getElementById("turbidity").value);

        const nitrate =
            parseFloat(document.getElementById("nitrate").value);

        if (
            isNaN(ph) ||
            isNaN(tds) ||
            isNaN(turbidity) ||
            isNaN(nitrate)
        ) {
            alert("Please fill all fields.");
            return;
        }

        let score = 100;

        if (ph < 6.5 || ph > 8.5) score -= 25;

        if (tds > 500) score -= 25;

        if (turbidity > 5) score -= 25;

        if (nitrate > 50) score -= 25;

        document.getElementById("qualityScore")
            .textContent = score + "%";

        let status = "";
        let recommendation = "";

        if (score >= 80) {

            status = "Excellent Quality";

            recommendation =
                "Water is safe for drinking.";

            document.getElementById("qualityClass")
                .className =
                "badge bg-success fs-6";

        }
        else if (score >= 60) {

            status = "Moderate Quality";

            recommendation =
                "Treatment recommended before drinking.";

            document.getElementById("qualityClass")
                .className =
                "badge bg-warning text-dark fs-6";

        }
        else {

            status = "Unsafe Water";

            recommendation =
                "Do not drink without treatment.";

            document.getElementById("qualityClass")
                .className =
                "badge bg-danger fs-6";
        }

        document.getElementById("qualityClass")
            .textContent = status;

        document.getElementById("recommendation")
            .textContent = recommendation;

        // Save calculation

        const calculations =
            JSON.parse(
                localStorage.getItem("calculatorRecords")
            ) || [];

        calculations.push({
            date: new Date().toLocaleDateString(),
            ph,
            tds,
            turbidity,
            nitrate,
            score,
            status
        });

        localStorage.setItem(
            "calculatorRecords",
            JSON.stringify(calculations)
        );
    });
});