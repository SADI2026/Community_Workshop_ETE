
document.addEventListener("DOMContentLoaded", function () {

    const teamGrid = document.getElementById("teamGrid");

    const teamMembers = [
        {
            name: "Nilza Monteiro Taide",
            education: "Licenciada em Meteorologia pela Universidade Eduardo Mondlane (UEM)",
            role: "Graphic Designer & Media Manager",
            image: "Nilza%20Monteiro%20Taide.jpeg"
        },
        {
            name: "Glads Da Yolanda Sitoe",
            education: "Estudante de Meteorologia na Universidade Eduardo Mondlane (UEM)",
            role: "Logistics & Operations Administrator",
            image: "Glads%20Da%20Yolanda%20Sitoe.jpeg"
        },
        {
            name: "Mussa Abdala",
            education: "Estudante de Física na Universidade Eduardo Mondlane (UEM)",
            role: "Software & Platform Developer",
            image: "Mussa%20Abdala.jpeg"
        },
        {
            name: "Ezequias Nelson Miocha",
            education: "Estudante de Física na Universidade Eduardo Mondlane (UEM)",
            role: "Technical Lead (AI & Data Systems)",
            image: "Ezequias%20Nelson%20Miocha.jpeg"
        },
        {
            name: "Amilton Docole",
            education: "Licenciado em Física pela Universidade Eduardo Mondlane (UEM)",
            role: "Project Leader",
            image: "Amilton%20Docole.jpeg"
        },
        {
            name: "Armenia Machava",
            education: "Licenciada em Física pela Universidade Eduardo Mondlane (UEM)",
            role: "Finance Officer",
            image: "Armenia%20Machava.jpeg"
        },
        {
            name: "Gervasio Mate",
            education: "Licenciado em Engenharia de Telecomunicações pela Universidade Pedagógica (UP)",
            role: "Sensors Engineer",
            image: "Gervasio%20Mate.jpeg"
        },
        {
            name: "Agostinho Evaristo Oliveira",
            education: "Estudante de Mestrado na Universidade Eduardo Mondlane (UEM)",
            role: "Remote Sensing & GIS Specialist",
            image: "Agostinho%20Evaristo%20Oliveira.jpeg"
        },
        {
            name: "Irene Timane",
            education: "Estudante de Meteorologia na Universidade Eduardo Mondlane (UEM)",
            role: "Content Developer & Science Communication Officer",
            image: "Irene%20Timane.jpeg"
        }
    ];

    if (!teamGrid) return;

    teamGrid.innerHTML = "";

    teamMembers.forEach(function (member) {

        const card = document.createElement("article");
        card.className = "team-card";

        card.innerHTML = `
            <div class="team-image">
                <img
                    src="assets/images/team/${member.image}"
                    alt="Fotografia de ${member.name}"
                    loading="lazy"
                    onerror="this.alt='Fotografia indisponível';"
                >
            </div>

            <div class="team-info">
                <h3>${member.name}</h3>
                <p class="member-education">${member.education}</p>
                <div class="member-role">
                    <span>RESPONSABILIDADE NO PROJECTO</span>
                    <strong>${member.role}</strong>
                </div>
            </div>
        `;

        teamGrid.appendChild(card);

    });

});
