document.addEventListener("DOMContentLoaded", () => {

    const records =
        JSON.parse(localStorage.getItem("waterRecords")) || [];

    const alertsContainer =
        document.getElementById("alertsContainer");

    let safe = 0;
    let unsafe = 0;
    let warning = 0;

    alertsContainer.innerHTML = "";

    if(records.length === 0){

        alertsContainer.innerHTML = `
            <div class="alert alert-success">
                No alerts available.
            </div>
        `;

        return;
    }

    records.forEach(record => {

        if(record.score >= 80){

            safe++;

        } else if(record.score >= 60){

            warning++;

            alertsContainer.innerHTML += `
                <div class="alert alert-warning">
                    ⚠ Moderate Risk Detected
                    <br>
                    Score: ${record.score}%
                </div>
            `;

        } else {

            unsafe++;

            alertsContainer.innerHTML += `
                <div class="alert alert-danger">
                    🚨 Unsafe Water Sample Detected
                    <br>
                    Score: ${record.score}%
                </div>
            `;
        }

    });

    document.getElementById("safeCount").textContent = safe;

    document.getElementById("warningCount").textContent = warning;

    document.getElementById("unsafeCount").textContent = unsafe;

});