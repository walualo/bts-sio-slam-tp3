const champ = document.querySelector("#rechercheAjax");
const zone = document.querySelector("#resultatsAjax");

champ.addEventListener("input", async () => {
    const valeur = champ.value.trim();

    if (valeur === "") {
        zone.innerHTML = "";
        return;
    }

    const reponse = await fetch(
        `recherche_ajax.php?q=${encodeURIComponent(valeur)}`
    );

    
    const etudiants = await reponse.json();

    let html = "";

    if (etudiants.length === 0) {
        html = "<p>Aucun étudiant trouvé.</p>";
    } else {
        for (const etudiant of etudiants) {
            html += `
                <div>
                    <strong>${etudiant.nom} ${etudiant.prenom}</strong><br>
                    Classe : ${etudiant.classe}<br>
                    Statut : ${etudiant.statut_stage}
                    <hr>
                </div>
            `;
        }
    }

    zone.innerHTML = html;
});