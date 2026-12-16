
document.addEventListener("DOMContentLoaded", function () {

    const teamGrid = document.getElementById("teamGrid");

    const teamMembers = [
        "Nilza Monteiro Taide",
        "Glads Da Yolanda Sitoe",
        "Mussa Abdala",
        "Ezequias Nelson Miocha",
        "Amilton Docole",
        "Armenia Machava",
        "Gervasio Mate",
        "Agostinho Evaristo Oliveira",
        "Irene Timane"
    ];

    if (!teamGrid) return;

    teamMembers.forEach(function (name) {

        const photo = encodeURIComponent(name) + ".jpeg";
        const video = encodeURIComponent(name) + ".mp4";

        const card = document.createElement("article");
        card.className = "team-card";

        card.innerHTML = `
            <div class="team-image">
                <img
                    src="assets/images/team/${photo}"
                    alt="${name}"
                    loading="lazy"
                    onerror="this.style.display='none';"
                >
            </div>

            <div class="team-info">
                <h3>${name}</h3>
                <p>Eyes to Earth — Team Member</p>

                <video controls preload="metadata">
                    <source
                        src="assets/videos/team/${video}"
                        type="video/mp4"
                    >
                    Your browser does not support video playback.
                </video>
            </div>
        `;

        teamGrid.appendChild(card);

    });

});
