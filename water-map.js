document.addEventListener("DOMContentLoaded", () => {

    const map = L.map('map').setView(
        [9.0820, 8.6753],
        6
    );

    L.tileLayer(
        'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        {
            maxZoom: 19
        }
    ).addTo(map);

    /*
    Sample Water Sources
    */

    const waterSources = [

        {
            name: "Lagos Borehole",
            type: "Groundwater",
            status: "Safe",
            score: 85,
            lat: 6.5244,
            lng: 3.3792
        },

        {
            name: "Abuja River",
            type: "River",
            status: "Unsafe",
            score: 45,
            lat: 9.0765,
            lng: 7.3986
        },

        {
            name: "Jos Spring",
            type: "Spring",
            status: "Safe",
            score: 90,
            lat: 9.8965,
            lng: 8.8583
        },

        {
            name: "Kaduna Well",
            type: "Well",
            status: "Unsafe",
            score: 35,
            lat: 10.5105,
            lng: 7.4165
        }

    ];

    let safeCount = 0;
    let unsafeCount = 0;
    let springCount = 0;

    waterSources.forEach(source => {

        if (source.status === "Safe") {

            safeCount++;

            L.marker([source.lat, source.lng])

                .addTo(map)

                .bindPopup(`
<b>${source.name}</b><br>
Type: ${source.type}<br>
Status: ${source.status}<br>
Score: ${source.score}%
`);

        }

        else {

            unsafeCount++;

            L.marker([source.lat, source.lng])

                .addTo(map)

                .bindPopup(`
<b>${source.name}</b><br>
Type: ${source.type}<br>
Status: ${source.status}<br>
Score: ${source.score}%
`);
        }

        if (source.type === "Spring") {
            springCount++;
        }

    });

    document.getElementById("totalSources")
        .textContent = waterSources.length;

    document.getElementById("safeSources")
        .textContent = safeCount;

    document.getElementById("unsafeSources")
        .textContent = unsafeCount;

    document.getElementById("springSources")
        .textContent = springCount;

});