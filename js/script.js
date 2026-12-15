
// =====================================
// EYES TO EARTH - LANGUAGE SYSTEM
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const languageSelector = document.getElementById("languageSelector");

    function changeLanguage(language) {

        // Actualizar o idioma do documento
        document.documentElement.lang = language;

        // Traduzir todos os elementos com data-pt, data-en ou data-fr
        const elements = document.querySelectorAll("[data-pt]");

        elements.forEach(function (element) {

            const translation = element.getAttribute("data-" + language);

            if (translation !== null) {
                element.textContent = translation;
            }

        });

        // Guardar a preferência do visitante
        try {
            localStorage.setItem("ete-language", language);
        } catch (error) {
            console.log("Preferência de idioma não guardada.");
        }
    }

    // Alterar idioma através do menu
    if (languageSelector) {

        let savedLanguage = "pt";

        try {
            savedLanguage = localStorage.getItem("ete-language") || "pt";
        } catch (error) {
            savedLanguage = "pt";
        }

        languageSelector.value = savedLanguage;
        changeLanguage(savedLanguage);

        languageSelector.addEventListener("change", function () {
            changeLanguage(this.value);
        });
    }

});
