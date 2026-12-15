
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

const teamGrid = document.getElementById("teamGrid");

if (teamGrid) {
    teamMembers.forEach((name) => {
        const photo = encodeURIComponent(name) + ".jpg";
        const video = encodeURIComponent(name) + ".mp4";

        const card = document.createElement("article");
        card.className = "team-card";

        card.innerHTML = `
            <img
                src="assets/images/team/${photo}"
                alt="Fotografia de ${name}"
                loading="lazy"
                onerror="this.style.display='none';"
            >

            <div class="team-info">
                <h3>${name}</h3>
                <p>Eyes to Earth — Team Member</p>

                <video controls preload="none">
                    <source src="assets/videos/team/${video}" type="video/mp4">
                    O teu navegador não suporta vídeos.
                </video>
            </div>
        `;

        teamGrid.appendChild(card);
    });
}
