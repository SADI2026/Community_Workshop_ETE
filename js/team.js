
document.addEventListener("DOMContentLoaded", function () {
    const teamGrid = document.getElementById("teamGrid");
    if (!teamGrid) return;

    const members = [
        {
            name: "Amilton Docole",
            education: "Licenciado em Física pela UEM",
            role: "Project Leader",
            photo: "Amilton Docole.jpeg"
        },
        {
            name: "Ezequias Nelson Miocha",
            education: "Estudante de Física na UEM",
            role: "Technical Lead (AI & Data Systems)",
            photo: "Ezequias Nelson Miocha.jpeg"
        },
        {
            name: "Armenia Machava",
            education: "Licenciada em Física pela UEM",
            role: "Finance Officer",
            photo: "Armenia Machava.jpeg"
        },
        {
            name: "Irene Timane",
            education: "Estudante de Meteorologia na UEM",
            role: "Content Developer & Science Communication Officer",
            photo: "Irene Timane.jpeg"
        },
        {
            name: "Gervasio Mate",
            education: "Licenciado em Engenharia de Telecomunicações pela UP",
            role: "Sensors Engineer",
            photo: "Gervasio Mate.jpeg"
        },
        {
            name: "Nilza Monteiro Taide",
            education: "Licenciada em Meteorologia pela UEM",
            role: "Graphic Designer & Media Manager",
            photo: "Nilza Monteiro Taide.jpeg"
        },
        {
            name: "Glads Da Yolanda Sitoe",
            education: "Estudante de Meteorologia na UEM",
            role: "Logistics & Operations Administrator",
            photo: "Glads Da Yolanda Sitoe.jpeg"
        },
        {
            name: "Agostinho Evaristo Oliveira",
            education: "Estudante de Mestrado na UEM",
            role: "Remote Sensing & GIS Specialist",
            photo: "Agostinho Evaristo Oliveira.jpeg"
        },
        {
            name: "Mussa Abdala",
            education: "Estudante de Física na UEM",
            role: "Software & Platform Developer",
            photo: "Mussa Abdala.jpeg"
        }
    ];

    teamGrid.innerHTML = "";
    teamGrid.classList.add("team-grid");

    members.forEach((member, index) => {
        const card = document.createElement("article");
        card.className = "team-card";

        const photo = document.createElement("div");
        photo.className = "team-photo";

        const img = document.createElement("img");
        img.src = "assets/images/team/" + member.photo;
        img.alt = "Fotografia de " + member.name;
        img.loading = "lazy";

        img.onerror = function () {
            photo.classList.add("photo-error");
            photo.textContent = "Fotografia indisponível";
        };

        photo.appendChild(img);

        const info = document.createElement("div");
        info.className = "team-info";

        info.innerHTML = `
            <span class="team-number">MEMBRO ${String(index + 1).padStart(2, "0")}</span>
            <h3></h3>
            <p class="team-education"></p>
            <div class="team-role"></div>
        `;

        info.querySelector("h3").textContent = member.name;
        info.querySelector(".team-education").textContent = member.education;
        info.querySelector(".team-role").textContent = member.role;

        card.appendChild(photo);
        card.appendChild(info);
        teamGrid.appendChild(card);
    });
});
