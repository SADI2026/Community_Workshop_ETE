
document.addEventListener("DOMContentLoaded", function () {

    const teamGrid = document.getElementById("teamGrid");

    if (!teamGrid) {
        return;
    }

    const teamMembers = [
        {
            name: "Amilton Docole",
            education: "Licenciado em Física pela Universidade Eduardo Mondlane (UEM)",
            role: "Project Leader",
            photo: "Amilton Docole.jpeg"
        },
        {
            name: "Ezequias Nelson Miocha",
            education: "Estudante do curso de Física na Universidade Eduardo Mondlane (UEM)",
            role: "Technical Lead (AI & Data Systems)",
            photo: "Ezequias Nelson Miocha.jpeg"
        },
        {
            name: "Armenia Machava",
            education: "Licenciada em Física pela Universidade Eduardo Mondlane (UEM)",
            role: "Finance Officer",
            photo: "Armenia Machava.jpeg"
        },
        {
            name: "Irene Timane",
            education: "Estudante do curso de Meteorologia na Universidade Eduardo Mondlane (UEM)",
            role: "Content Developer & Science Communication Officer",
            photo: "Irene Timane.jpeg"
        },
        {
            name: "Gervasio Mate",
            education: "Licenciado em Engenharia de Telecomunicações pela Universidade Pedagógica (UP)",
            role: "Sensors Engineer",
            photo: "Gervasio Mate.jpeg"
        },
        {
            name: "Nilza Monteiro Taide",
            education: "Licenciada em Meteorologia pela Universidade Eduardo Mondlane (UEM)",
            role: "Graphic Designer & Media Manager",
            photo: "Nilza Monteiro Taide.jpeg"
        },
        {
            name: "Glads Da Yolanda Sitoe",
            education: "Estudante do curso de Meteorologia na Universidade Eduardo Mondlane (UEM)",
            role: "Logistics & Operations Administrator",
            photo: "Glads Da Yolanda Sitoe.jpeg"
        },
        {
            name: "Agostinho Evaristo Oliveira",
            education: "Estudante de Mestrado na Universidade Eduardo Mondlane (UEM)",
            role: "Remote Sensing & GIS Specialist",
            photo: "Agostinho Evaristo Oliveira.jpeg"
        },
        {
            name: "Mussa Abdala",
            education: "Estudante do curso de Física na Universidade Eduardo Mondlane (UEM)",
            role: "Software & Platform Developer",
            photo: "Mussa Abdala.jpeg"
        }
    ];

    teamGrid.innerHTML = "";

    teamMembers.forEach(function (member, index) {

        const card = document.createElement("article");
        card.className = "team-card";

        const imageContainer = document.createElement("div");
        imageContainer.className = "team-image";

        const image = document.createElement("img");
        image.src = "assets/images/team/" + member.photo;
        image.alt = "Fotografia de " + member.name;
        image.loading = "lazy";

        image.onerror = function () {
            imageContainer.classList.add("image-unavailable");
            image.alt = "Fotografia não disponível para " + member.name;
        };

        imageContainer.appendChild(image);

        const info = document.createElement("div");
        info.className = "team-info";

        const number = document.createElement("span");
        number.className = "member-number";
        number.textContent = "MEMBRO " + String(index + 1).padStart(2, "0");

        const name = document.createElement("h3");
        name.textContent = member.name;

        const education = document.createElement("p");
        education.className = "member-education";
        education.textContent = member.education;

        const roleLabel = document.createElement("span");
        roleLabel.className = "member-role-label";
        roleLabel.textContent = "RESPONSABILIDADE NO PROJECTO";

        const role = document.createElement("p");
        role.className = "member-role";
        role.textContent = member.role;

        info.appendChild(number);
        info.appendChild(name);
        info.appendChild(education);
        info.appendChild(roleLabel);
        info.appendChild(role);

        card.appendChild(imageContainer);
        card.appendChild(info);

        teamGrid.appendChild(card);
    });

});

        teamGrid.appendChild(card);

    });

});
