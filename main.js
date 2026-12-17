const boutonToggle = document.getElementById("dark-mode-toggle");
const body = document.body;

if (boutonToggle) {
    boutonToggle.addEventListener("click", function() {
        body.classList.toggle("light-mode");
        if (body.classList.contains("light-mode")) {
            boutonToggle.textContent = "🌙 Mode Sombre";
        } else {
            boutonToggle.textContent = "☀️ Mode Clair";
        }
    });
}

const btnTab1 = document.getElementById("btn-tab1");
const btnTab2 = document.getElementById("btn-tab2");
const btnTab3 = document.getElementById("btn-tab3");
const tab1 = document.getElementById("tab1");
const tab2 = document.getElementById("tab2");
const tab3 = document.getElementById("tab3");

if (btnTab1) {
    btnTab1.addEventListener("click", function() {
        tab1.classList.add("active");
        tab2.classList.remove("active");
        tab3.classList.remove("active");

        btnTab1.classList.add("active");
        btnTab2.classList.remove("active");
        btnTab3.classList.remove("active");
    });

    btnTab2.addEventListener("click", function() {
        tab1.classList.remove("active");
        tab2.classList.add("active");
        tab3.classList.remove("active");

        btnTab1.classList.remove("active");
        btnTab2.classList.add("active");
        btnTab3.classList.remove("active");
    });

    btnTab3.addEventListener("click", function() {
        tab1.classList.remove("active");
        tab2.classList.remove("active");
        tab3.classList.add("active");

        btnTab1.classList.remove("active");
        btnTab2.classList.remove("active");
        btnTab3.classList.add("active");
    });
}

const formPerso = document.getElementById("form-perso");
const resultatPerso = document.getElementById("resultat-perso");

if (formPerso) {
    formPerso.addEventListener("submit", function(e) {
        e.preventDefault();

        let nom = document.getElementById("nom-perso").value;
        let race = document.getElementById("race-perso").value;
        let niveau = document.getElementById("niveau-perso").value;

        resultatPerso.innerHTML = "<p>Personnage créé :</p>" +
            "<p>Nom : " + nom + "</p>" +
            "<p>Race : " + race + "</p>" +
            "<p>Niveau : " + niveau + "</p>";
    });
}
const btnCombat = document.getElementById("btn-combat");
const journalCombat = document.getElementById("journal-combat");
const pvGokuSpan = document.getElementById("pv-goku");
const pvVegetaSpan = document.getElementById("pv-vegeta");

if (btnCombat) {
    btnCombat.addEventListener("click", function() {
        let goku = { nom: "Goku", pv: 100, attaque: 15, precision: 0.7 };
        let vegeta = { nom: "Vegeta", pv: 100, attaque: 12, precision: 0.8 };

        pvGokuSpan.textContent = goku.pv;
        pvVegetaSpan.textContent = vegeta.pv;
        journalCombat.innerHTML = "";

        function attaquer(attaquant, defenseur) {
            let chance = Math.random();
            if (chance < attaquant.precision) {
                defenseur.pv -= attaquant.attaque;
                if (defenseur.pv < 0) defenseur.pv = 0;
                journalCombat.innerHTML += "<p>" + attaquant.nom + " attaque " + defenseur.nom + " et inflige " + attaquant.attaque + " dégâts ! (PV restants : " + defenseur.pv + ")</p>";
            } else {
                journalCombat.innerHTML += "<p>" + attaquant.nom + " attaque " + defenseur.nom + " mais rate son coup !</p>";
            }
        }

        journalCombat.innerHTML += "<p>DÉBUT DU COMBAT</p>";
        let tour = 1;

        while (goku.pv > 0 && vegeta.pv > 0) {
            journalCombat.innerHTML += "<p> Tour " + tour + " </p>";
            attaquer(goku, vegeta);
            if (vegeta.pv <= 0) break;
            attaquer(vegeta, goku);
            tour++;
        }

        pvGokuSpan.textContent = goku.pv;
        pvVegetaSpan.textContent = vegeta.pv;

        if (goku.pv <= 0) {
            journalCombat.innerHTML += "<p>🏆 " + vegeta.nom + " remporte le combat !</p>";
        } else if (vegeta.pv <= 0) {
            journalCombat.innerHTML += "<p>🏆 " + goku.nom + " remporte le combat !</p>";
        } else {
            journalCombat.innerHTML += "<p>Match nul !</p>";
        }
    });
}